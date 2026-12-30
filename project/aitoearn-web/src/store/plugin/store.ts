/**
 * 浏览器插件状态管理 Store
 */

import type {
  PlatAccountInfo,
  PlatformPublishTask,
  PluginPlatformType,
  ProgressCallback,
  ProgressEvent,
  PublishParams,
  PublishResult,
  PublishTask,
  PublishTaskListConfig,
  WxSphLinkAnchor,
} from './types/baseTypes'
import type { CreateChannelAccountParams, SocialAccount } from '@/api/accounts/account.types'
import type { ChannelCreatePublishFlowParams } from '@/api/channels/channel.types'
import type { IPubParams } from '@/components/PublishDialog/publishDialog.type'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import lodash from 'lodash'
import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { createChannelAccountApi } from '@/api/accounts/account.api'
import { createChannelPublishFlowApi } from '@/api/channels/channel.api'
import { PlatType } from '@/app/config/platConfig'
import { directTrans } from '@/app/i18n/client'
import { buildChannelPublishFlowParams, getPublishRecordIdFromFlow, isPublishTitleSupported } from '@/components/PublishDialog/PublishDialog.util'
import { PluginVersionLast } from '@/constant'
import { useAccountStore } from '@/store/account'
import { isPlatformEnabledSync } from '@/store/platformMetadata'
import { useUserStore } from '@/store/user'
import { parseTopicString } from '@/utils/common'
import { getOssUrl } from '@/utils/oss'
import { toast } from '@/utils/ui/toast'
import { isPluginPlatformAccountReady, mergePluginAccountStatus } from './account.utils'
import { DEFAULT_POLLING_INTERVAL } from './constants'
import {
  buildPluginPlatformConfig,
  calculateOverallStatus,
  createInitialPlatformAccounts,
  generateId,
} from './plugin.utils'
import {
  PlatformTaskStatus,
  PLUGIN_SUPPORTED_PLATFORMS,
  PluginStatus as Status,
  WX_SPH_LOGIN_EXPIRED_CODE,
} from './types/baseTypes'

// 启用 dayjs utc 插件
dayjs.extend(utc)

/**
 * 插件发布项接口
 * 描述单个平台的发布内容
 */
export interface PluginPublishItem {
  /** 账号信息 */
  account: SocialAccount
  /** 发布参数 */
  params: IPubParams
}

/**
 * 单个平台发布进度事件（扩展 ProgressEvent，附带账号信息）
 */
export interface PlatformProgressEvent extends ProgressEvent {
  /** 账号ID */
  accountId: string
  /** 平台类型 */
  platform: PluginPlatformType
  /** 请求ID */
  requestId: string
}

/**
 * 发布进度回调类型
 */
export type ExecuteProgressCallback = (event: PlatformProgressEvent) => void

/**
 * 执行插件发布的参数
 */
export interface ExecutePluginPublishParams {
  /** 需要发布的项目列表 */
  items: PluginPublishItem[]
  /** 账号ID 到 requestId 的映射（用于进度匹配） */
  platformTaskIdMap: Map<string, string>
  /** 发布时间（ISO 格式字符串，可选，不传则立即发布） */
  publishTime?: string
  /** 发布进度回调（可选，每个平台发布时都会触发） */
  onProgress?: ExecuteProgressCallback
  /** 发布完成后的回调（可选，传入发布记录ID） */
  onComplete?: (publishRecordId?: string) => void
  /** 关联的用户任务ID（如果是从任务流程发布） */
  userTaskId?: string
  /** 关联的素材组 ID（如果是从任务流程发布） */
  materialGroupId?: string
  /** 关联的草稿素材 ID（如果是从任务流程发布且存在推荐草稿） */
  materialId?: string
  /** 是否跳过添加发布任务到 store（用于 PluginPublishCard 内联发布，避免触发弹框） */
  skipAddTask?: boolean
}

/** 平台账号信息映射 */
export type PlatformAccountsMap = Record<PluginPlatformType, PlatAccountInfo | null>

interface RefreshPlatformAccountsOptions {
  syncAccountStore?: boolean
}

interface AccountStatusSnapshotOptions {
  waitForPluginApi?: boolean
}

/** 错误消息 */
const ERROR_MESSAGES = {
  PLUGIN_NOT_INSTALLED: '请先安装 Aitoearn 浏览器插件',
  PLUGIN_NOT_READY: '插件未就绪，请先授权插件权限',
  PUBLISHING_IN_PROGRESS: '当前正在发布中，请稍后再试',
  PLATFORM_REGION_RESTRICTED: '该平台在当前区域不可用',
} as const

const PLUGIN_API_INJECTION_WAIT_TIMEOUT_MS = 1500
const PLUGIN_API_INJECTION_WAIT_INTERVAL_MS = 50

function hasPluginApi() {
  return typeof window !== 'undefined' && !!window.AIToEarnPlugin
}

function wait(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms))
}

async function waitForPluginApiInjection() {
  if (hasPluginApi() || typeof window === 'undefined')
    return

  const startedAt = Date.now()
  while (Date.now() - startedAt < PLUGIN_API_INJECTION_WAIT_TIMEOUT_MS) {
    const remainingMs = PLUGIN_API_INJECTION_WAIT_TIMEOUT_MS - (Date.now() - startedAt)
    await wait(Math.min(PLUGIN_API_INJECTION_WAIT_INTERVAL_MS, remainingMs))

    if (hasPluginApi())
      return
  }
}

/**
 * 生成发布标识key（用于区分不同账号的发布）
 * @param platform 平台类型
 * @param accountId 账号ID（可选）
 */
function getPublishKey(platform: PluginPlatformType, accountId?: string): string {
  return accountId ? `${platform}-${accountId}` : platform
}

function getPluginErrorCode(error: unknown) {
  if (!error || typeof error !== 'object') {
    return undefined
  }

  return (error as { code?: string, errorCode?: string }).code
    || (error as { code?: string, errorCode?: string }).errorCode
}
function isFinalProgressEvent(progress: ProgressEvent) {
  return progress.stage === 'complete' || progress.stage === 'error'
}

function getWxSphLinkAnchor(result: { workId?: string, platformData?: unknown }) {
  const platformData = result.platformData as WxSphLinkAnchor | undefined
  const mediaMd5sum = platformData?.mediaMd5sum || (result.workId && /^[\da-f]{32}$/i.test(result.workId) ? result.workId : undefined)

  if (!mediaMd5sum) {
    return null
  }

  return {
    mediaMd5sum,
    videoClipTaskId: platformData?.videoClipTaskId,
    scheduledTime: platformData?.scheduledTime,
  }
}

async function createPluginPublishRecord(params: {
  item: PluginPublishItem
  result: PublishResult
  publishTime?: string
  userTaskId?: string
  materialGroupId?: string
  materialId?: string
}) {
  const flowParams = buildChannelPublishFlowParams([params.item], {
    publishAt: params.publishTime || dayjs(Date.now()).utc().format(),
    userTaskId: params.userTaskId,
    materialGroupId: params.materialGroupId,
    materialId: params.materialId,
    source: 'web',
  })

  if (!flowParams)
    return undefined

  applyPluginPublishResultToFlow(
    flowParams,
    params.item.account.type as PluginPlatformType,
    params.result,
  )

  const recordRes = await createChannelPublishFlowApi(flowParams)
  if (recordRes?.code !== 0)
    return undefined

  return getPublishRecordIdFromFlow(recordRes.data, params.item.account.id)
}

function applyPluginPublishResultToFlow(
  flowParams: ChannelCreatePublishFlowParams,
  platform: PluginPlatformType,
  result: PublishResult,
) {
  const flowItem = flowParams.items[0]
  if (!flowItem)
    return

  if (platform === PlatType.Xhs && result.shareLink) {
    flowItem.option = {
      ...(flowItem.option || {}),
      workLink: result.shareLink,
    }
    return
  }

  if (platform === PlatType.WxSph) {
    const wxSphAnchor = getWxSphLinkAnchor(result)
    flowItem.option = {
      ...(flowItem.option || {}),
      workId: result.workId || wxSphAnchor?.mediaMd5sum,
      workLink: result.shareLink,
      linkStatus: wxSphAnchor && !result.shareLink ? 'pending' : 'ready',
      linkMeta: wxSphAnchor ? { ...wxSphAnchor, pluginWorkId: result.workId } : undefined,
    }
  }
}

function getPluginApiBaseUrl() {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL
  if (!apiBaseUrl)
    return undefined

  if (apiBaseUrl.startsWith('http://') || apiBaseUrl.startsWith('https://'))
    return apiBaseUrl

  if (typeof window === 'undefined')
    return apiBaseUrl

  return new URL(apiBaseUrl, window.location.origin).toString()
}

async function notifyWxSphLoginRequired() {
  await usePluginStore.getState().refreshAllPlatformAccounts()
  toast.warning(directTrans('publish', 'messages.wxSphLinkPollingLoginRequired'), {
    id: 'wx-sph-link-polling-login-required',
    duration: 6,
  })
}

async function startWxSphLinkPolling(params: {
  recordId: string
  accountId: string
  result: { workId?: string, platformData?: unknown }
}) {
  const anchor = getWxSphLinkAnchor(params.result)
  if (!anchor || !window.AIToEarnPlugin?.wxSphStartLinkPolling)
    return

  const token = useUserStore.getState().token
  const apiBaseUrl = getPluginApiBaseUrl()
  try {
    const response = await window.AIToEarnPlugin.wxSphStartLinkPolling({
      recordId: params.recordId,
      mediaMd5sum: anchor.mediaMd5sum,
      videoClipTaskId: anchor.videoClipTaskId,
      scheduledTime: anchor.scheduledTime,
      accountId: params.accountId,
      apiBaseUrl,
      authToken: token,
    })

    if (response?.code === WX_SPH_LOGIN_EXPIRED_CODE) {
      await notifyWxSphLoginRequired()
    }
  }
  catch (error) {
    const errorCode = getPluginErrorCode(error)
    if (errorCode === WX_SPH_LOGIN_EXPIRED_CODE) {
      await notifyWxSphLoginRequired()
    }
    console.error('Failed to start WxSph link polling:', error)
  }
}

/** 平台发布进度映射，key 为 platform 或 platform-accountId */
export type PlatformProgressMap = Map<string, ProgressEvent>
export type PluginVersionLoadStatus = 'idle' | 'loading' | 'ready' | 'unavailable'
const FALLBACK_PLUGIN_VERSION = '3.0.0'

function comparePluginVersions(currentVersion: string, latestVersion: string) {
  const currentParts = currentVersion.split('.').map(part => Number.parseInt(part, 10) || 0)
  const latestParts = latestVersion.split('.').map(part => Number.parseInt(part, 10) || 0)
  const maxLength = Math.max(currentParts.length, latestParts.length)

  for (let index = 0; index < maxLength; index += 1) {
    const current = currentParts[index] ?? 0
    const latest = latestParts[index] ?? 0

    if (current > latest)
      return 1
    if (current < latest)
      return -1
  }

  return 0
}

/** 插件 Store 状态接口（只定义属性） */
export interface IPluginStore {
  status: Status
  /** 插件是否已授予站点访问权限 */
  hostAccessGranted: boolean | null
  pollingTimer: NodeJS.Timeout | null
  /** 插件是否正在初始化（检测插件、权限、账号登录状态） */
  isInitializing: boolean
  /** 是否正在发布（任意平台） */
  isPublishing: boolean
  /** 正在发布的集合，key 为 platform 或 platform-accountId，支持同一平台多账号同时发布 */
  publishingPlatforms: Set<string>
  /** 当前发布进度（最新一个） */
  publishProgress: ProgressEvent | null
  /** 各平台发布进度，key 为 platform 或 platform-accountId */
  platformProgress: PlatformProgressMap
  publishTasks: PublishTask[]
  taskListConfig: PublishTaskListConfig
  platformAccounts: PlatformAccountsMap
  /** 插件弹框是否可见 */
  pluginModalVisible: boolean
  /** 当前打开中的发布详情弹框数量，用于全局悬浮入口避让 */
  publishDetailModalOpenCount: number
  /** 是否正在创建发布记录 */
  isCreatingRecord: boolean
  /** 当前插件版本 */
  pluginVersion: string | null
  /** 插件版本获取状态 */
  pluginVersionStatus: PluginVersionLoadStatus
  /** 插件是否可更新 */
  pluginNeedsUpdate: boolean
}

const store: IPluginStore = {
  status: Status.UNKNOWN,
  hostAccessGranted: null,
  pollingTimer: null,
  isInitializing: true, // 初始状态为正在初始化
  isPublishing: false,
  publishingPlatforms: new Set(),
  publishProgress: null,
  platformProgress: new Map(),
  publishTasks: [],
  taskListConfig: {
    maxTasks: 100,
    autoCleanCompleted: false,
    cleanAfter: 24 * 60 * 60 * 1000,
  },
  platformAccounts: createInitialPlatformAccounts(),
  pluginModalVisible: false,
  publishDetailModalOpenCount: 0,
  isCreatingRecord: false,
  pluginVersion: null,
  pluginVersionStatus: 'idle',
  pluginNeedsUpdate: false,
}

function getStore() {
  return lodash.cloneDeep(store)
}

/** 创建插件管理 Store */
export const usePluginStore = create(
  combine({ ...getStore() }, (set, get) => {
    const methods = {
      clear() {
        set({ ...getStore() })
      },

      /** 打开插件弹框 */
      openPluginModal() {
        set({ pluginModalVisible: true })
      },

      /** 关闭插件弹框 */
      closePluginModal() {
        set({ pluginModalVisible: false })
      },

      /** 标记发布详情弹框已打开 */
      registerPublishDetailModalOpen() {
        set(state => ({
          publishDetailModalOpenCount: state.publishDetailModalOpenCount + 1,
        }))
      },

      /** 标记发布详情弹框已关闭 */
      unregisterPublishDetailModalOpen() {
        set(state => ({
          publishDetailModalOpenCount: Math.max(0, state.publishDetailModalOpenCount - 1),
        }))
      },

      /** 清空插件版本信息 */
      clearPluginVersion() {
        set({
          pluginVersion: null,
          pluginVersionStatus: 'idle',
          pluginNeedsUpdate: false,
        })
      },

      /** 获取插件版本信息 */
      async fetchPluginVersion(force = false) {
        const plugin = typeof window !== 'undefined' ? window.AIToEarnPlugin : undefined
        const isInstalled = !!plugin
        const { pluginVersion, pluginVersionStatus, status } = get()

        if (!isInstalled || status !== Status.READY) {
          methods.clearPluginVersion()
          return null
        }

        if (!force && pluginVersionStatus === 'loading')
          return pluginVersion

        if (!force && pluginVersionStatus === 'ready' && pluginVersion)
          return pluginVersion

        set({ pluginVersionStatus: 'loading' })

        try {
          const version = (await plugin?.getVersion?.())?.version?.trim() || FALLBACK_PLUGIN_VERSION

          set({
            pluginVersion: version,
            pluginVersionStatus: 'ready',
            pluginNeedsUpdate: comparePluginVersions(version, PluginVersionLast) < 0,
          })

          return version
        }
        catch (error) {
          console.error('获取插件版本失败:', error)
          set({
            pluginVersion: FALLBACK_PLUGIN_VERSION,
            pluginVersionStatus: 'ready',
            pluginNeedsUpdate: comparePluginVersions(FALLBACK_PLUGIN_VERSION, PluginVersionLast) < 0,
          })
          return FALLBACK_PLUGIN_VERSION
        }
      },

      /** 检查插件是否安装 */
      checkPlugin() {
        const isAvailable = typeof window !== 'undefined' && !!window.AIToEarnPlugin

        if (!isAvailable) {
          methods.clearPluginVersion()
          set({ status: Status.NOT_INSTALLED, hostAccessGranted: null })
          return false
        }
        const currentStatus = get().status
        if (currentStatus === Status.UNKNOWN || currentStatus === Status.NOT_INSTALLED) {
          set({ status: Status.CHECKING, hostAccessGranted: null })
        }
        return true
      },

      /** 检查插件权限 */
      async checkPermission() {
        const isInstalled = typeof window !== 'undefined' && !!window.AIToEarnPlugin
        if (!isInstalled) {
          methods.clearPluginVersion()
          set({ status: Status.NOT_INSTALLED, hostAccessGranted: null })
          return false
        }
        try {
          const result = await window.AIToEarnPlugin!.checkPermission()
          const hostAccessGranted = typeof result.hostAccess === 'boolean' ? result.hostAccess : null
          if (result.granted && result.hostAccess !== false) {
            set({ status: Status.READY, hostAccessGranted: true })
            void methods.fetchPluginVersion(true)
            return true
          }
          else {
            methods.clearPluginVersion()
            set({ status: Status.INSTALLED_NO_PERMISSION, hostAccessGranted })
            return false
          }
        }
        catch (error) {
          console.error('权限检查失败:', error)
          methods.clearPluginVersion()
          set({ status: Status.INSTALLED_NO_PERMISSION, hostAccessGranted: null })
          return false
        }
      },

      /** 开始轮询插件状态 */
      startPolling(interval = DEFAULT_POLLING_INTERVAL) {
        const { pollingTimer } = get()
        if (pollingTimer)
          methods.stopPolling()

        set({ status: Status.CHECKING })

        const poll = async () => {
          const isInstalled = methods.checkPlugin()
          if (!isInstalled)
            return

          const hasPermission = await methods.checkPermission()
          // 已安装且已授权，停止轮询并刷新账号信息
          if (hasPermission) {
            methods.stopPolling()
            await methods.refreshAllPlatformAccounts()
          }
        }

        poll()
        const timer = setInterval(poll, interval)
        set({ pollingTimer: timer })
      },

      /** 停止轮询插件状态 */
      stopPolling() {
        const { pollingTimer } = get()
        if (pollingTimer) {
          clearInterval(pollingTimer)
          set({ pollingTimer: null })
        }
      },

      /**
       * 初始化方法
       * 1. 先将所有抖音和小红书账号设为离线
       * 2. 检查插件状态，未安装或未授权则轮询，已就绪则刷新账号
       */
      async init() {
        // 设置初始化状态
        set({ isInitializing: true })

        // 先将所有插件支持的平台账号设为离线
        methods.setAllPluginAccountsOffline()

        const isInstalled = methods.checkPlugin()
        if (!isInstalled) {
          // 未安装，开始轮询，初始化完成
          set({ isInitializing: false })
          methods.startPolling()
          return
        }

        const hasPermission = await methods.checkPermission()
        if (!hasPermission) {
          // 未授权，开始轮询，初始化完成
          set({ isInitializing: false })
          methods.startPolling()
          return
        }

        // 已就绪，刷新账号信息
        await methods.refreshAllPlatformAccounts()
        // 初始化完成
        set({ isInitializing: false })
      },

      /** 将所有插件支持的平台账号设为离线 */
      setAllPluginAccountsOffline() {
        const { accountList } = useAccountStore.getState()
        const mergedAccountState = mergePluginAccountStatus(accountList, createInitialPlatformAccounts())
        const hasChange = mergedAccountState.accountList.some((account, index) => account !== accountList[index])

        if (hasChange)
          useAccountStore.setState(mergedAccountState)
      },

      /**
       * 同步账号状态（仅当插件已就绪时执行）
       * 用于刷新账号列表后，不重新授权，只同步在线/离线状态
       */
      async syncAccountStatus() {
        methods.setAllPluginAccountsOffline()
        const { status } = get()
        if (status === Status.READY) {
          await methods.refreshAllPlatformAccounts()
        }
      },

      /** 获取插件平台账号状态快照，不直接回写 accountList */
      async getAccountStatusSnapshot(isBackground = false, options?: AccountStatusSnapshotOptions) {
        if (isBackground) {
          set({ isInitializing: true })
        }

        const finish = (accounts: PlatformAccountsMap) => {
          if (isBackground) {
            set({ isInitializing: false })
          }
          return accounts
        }

        const offlineAccounts = createInitialPlatformAccounts()
        if (options?.waitForPluginApi) {
          await waitForPluginApiInjection()
        }

        const isInstalled = methods.checkPlugin()
        if (!isInstalled) {
          if (isBackground) {
            methods.startPolling()
          }
          return finish(offlineAccounts)
        }

        const hasPermission = await methods.checkPermission()
        if (!hasPermission) {
          if (isBackground) {
            methods.startPolling()
          }
          return finish(offlineAccounts)
        }

        const accounts = await methods.refreshAllPlatformAccounts({ syncAccountStore: false })
        return finish(accounts)
      },

      /** 刷新所有平台账号信息，并同步更新 accountList 中的在线/离线状态 */
      async refreshAllPlatformAccounts(options?: RefreshPlatformAccountsOptions) {
        const syncAccountStore = options?.syncAccountStore ?? true
        const { status } = get()
        if (status !== Status.READY)
          return createInitialPlatformAccounts()

        const accounts: PlatformAccountsMap = createInitialPlatformAccounts()

        await Promise.all(
          PLUGIN_SUPPORTED_PLATFORMS.map(async (platform) => {
            try {
              accounts[platform] = await window.AIToEarnPlugin!.login(platform)
            }
            catch {
              accounts[platform] = null
            }
          }),
        )

        set({ platformAccounts: accounts as PlatformAccountsMap })

        if (syncAccountStore) {
          const { accountList } = useAccountStore.getState()
          const mergedAccountState = mergePluginAccountStatus(accountList, accounts)
          const hasChange = mergedAccountState.accountList.some((account, index) => account !== accountList[index])

          if (hasChange) {
            useAccountStore.setState(mergedAccountState)
          }
        }

        return accounts
      },

      /** 同步插件账号到数据库 */
      async syncAccountToDatabase(platform: PluginPlatformType, groupId?: string) {
        if (!isPlatformEnabledSync(platform)) {
          console.warn('同步账号失败：该平台在当前区域不可用', platform)
          return null
        }

        const { platformAccounts } = get()
        const account = platformAccounts[platform]

        if (!account || !isPluginPlatformAccountReady(account)) {
          console.warn('同步账号失败：该平台未完成登录', platform)
          return null
        }

        try {
          const accountData: CreateChannelAccountParams = {
            type: platform,
            uid: account.uid,
            nickname: account.nickname,
            loginCookie: account.loginCookie,
          }

          if (account.avatar)
            accountData.avatar = account.avatar

          if (groupId)
            accountData.groupId = groupId

          const result = await createChannelAccountApi(accountData)

          if (result?.code === 0) {
            await useAccountStore.getState().getAccountList()
            return result.data || null
          }
          else {
            console.error('同步账号失败:', result?.message)
            return null
          }
        }
        catch (error) {
          console.error('同步账号到数据库失败:', error)
          return null
        }
      },

      /** 登录到指定平台 */
      async login(platform: PluginPlatformType) {
        const { status, platformAccounts } = get()

        if (status === Status.NOT_INSTALLED)
          throw new Error(ERROR_MESSAGES.PLUGIN_NOT_INSTALLED)

        if (status !== Status.READY)
          throw new Error(ERROR_MESSAGES.PLUGIN_NOT_READY)

        try {
          const result = await window.AIToEarnPlugin!.login(platform)
          set({
            platformAccounts: { ...platformAccounts, [platform]: result },
          })
          await methods.syncAccountToDatabase(platform)
          return result
        }
        catch (error) {
          console.error('登录失败:', error)
          throw error
        }
      },

      /** 发布内容到指定平台 */
      async publish(params: PublishParams, onProgress?: ProgressCallback) {
        const { status, publishingPlatforms, platformProgress } = get()
        const platform = params.platform

        if (!isPlatformEnabledSync(platform))
          throw new Error(ERROR_MESSAGES.PLATFORM_REGION_RESTRICTED)

        // 解析话题
        const { topics, cleanedString } = parseTopicString(params.desc || '')
        params.topics = [...new Set(params.topics?.concat(topics))]
        params.desc = cleanedString

        const accountId = params.accountId
        // 使用 platform + accountId 作为唯一标识，支持同一平台多账号同时发布
        const publishKey = getPublishKey(platform, accountId)

        if (status === Status.NOT_INSTALLED)
          throw new Error(ERROR_MESSAGES.PLUGIN_NOT_INSTALLED)

        if (status !== Status.READY)
          throw new Error(ERROR_MESSAGES.PLUGIN_NOT_READY)

        // 检查该账号是否正在发布（同一平台不同账号可以同时发布）
        if (publishingPlatforms.has(publishKey))
          throw new Error(`${platform} ${ERROR_MESSAGES.PUBLISHING_IN_PROGRESS}`)

        // 标记该账号正在发布，并初始化进度
        const newPublishingPlatforms = new Set(publishingPlatforms)
        newPublishingPlatforms.add(publishKey)
        const newPlatformProgress = new Map(platformProgress)
        const initialProgress: ProgressEvent = {
          stage: 'download',
          progress: 0,
          message: '准备发布...',
          timestamp: Date.now(),
        }
        newPlatformProgress.set(publishKey, initialProgress)

        set({
          isPublishing: newPublishingPlatforms.size > 0,
          publishingPlatforms: newPublishingPlatforms,
          publishProgress: initialProgress,
          platformProgress: newPlatformProgress,
        })

        try {
          const result = await window.AIToEarnPlugin!.publish(params, (progress) => {
            // 更新该账号的进度
            const updatedProgress = new Map(get().platformProgress)
            updatedProgress.set(publishKey, progress)
            set({
              publishProgress: progress,
              platformProgress: updatedProgress,
            })
            onProgress?.(progress)
          })

          // 发布完成，移除该账号的发布状态，更新进度为完成
          const updatedPlatforms = new Set(get().publishingPlatforms)
          updatedPlatforms.delete(publishKey)
          const completedProgress: ProgressEvent = {
            stage: 'complete',
            progress: 100,
            message: '发布成功',
            timestamp: Date.now(),
          }
          const updatedPlatformProgress = new Map(get().platformProgress)
          updatedPlatformProgress.set(publishKey, completedProgress)

          set({
            isPublishing: updatedPlatforms.size > 0,
            publishingPlatforms: updatedPlatforms,
            publishProgress: completedProgress,
            platformProgress: updatedPlatformProgress,
          })

          return result
        }
        catch (error) {
          // 发布失败，移除该账号的发布状态，更新进度为错误
          const errorCode = getPluginErrorCode(error)
          if (platform === PlatType.WxSph && errorCode === WX_SPH_LOGIN_EXPIRED_CODE) {
            await methods.refreshAllPlatformAccounts()
          }

          const updatedPlatforms = new Set(get().publishingPlatforms)
          updatedPlatforms.delete(publishKey)
          const errorProgress: ProgressEvent = {
            stage: 'error',
            progress: 0,
            message: error instanceof Error ? error.message : '发布失败',
            timestamp: Date.now(),
            data: {
              code: errorCode,
              error: error instanceof Error ? error : new Error('发布失败'),
            },
          }
          const updatedPlatformProgress = new Map(get().platformProgress)
          updatedPlatformProgress.set(publishKey, errorProgress)

          set({
            isPublishing: updatedPlatforms.size > 0,
            publishingPlatforms: updatedPlatforms,
            publishProgress: errorProgress,
            platformProgress: updatedPlatformProgress,
          })
          console.error('发布失败:', error)
          throw error
        }
      },

      /** 重置发布状态 */
      resetPublishState() {
        set({
          isPublishing: false,
          publishingPlatforms: new Set(),
          publishProgress: null,
          platformProgress: new Map(),
        })
      },

      /** 获取指定平台/账号的发布进度 */
      getPlatformProgress(platform: PluginPlatformType, accountId?: string) {
        const publishKey = getPublishKey(platform, accountId)
        return get().platformProgress.get(publishKey) || null
      },

      /** 清除指定平台/账号的发布进度 */
      clearPlatformProgress(platform: PluginPlatformType, accountId?: string) {
        const publishKey = getPublishKey(platform, accountId)
        const updatedProgress = new Map(get().platformProgress)
        updatedProgress.delete(publishKey)
        set({ platformProgress: updatedProgress })
      },

      /** 添加发布任务 */
      addPublishTask(task: Omit<PublishTask, 'id' | 'createdAt' | 'updatedAt' | 'overallStatus'>) {
        const id = generateId()
        const now = Date.now()

        const newTask: PublishTask = {
          ...task,
          id,
          createdAt: now,
          updatedAt: now,
          overallStatus: calculateOverallStatus(task.platformTasks),
        }

        set((state) => {
          const tasks = [newTask, ...state.publishTasks]
          if (state.taskListConfig.maxTasks && tasks.length > state.taskListConfig.maxTasks) {
            tasks.splice(state.taskListConfig.maxTasks)
          }
          return { publishTasks: tasks }
        })

        return id
      },

      /**
       * 更新平台任务（使用平台任务ID精确匹配）
       * @param taskId 发布任务ID
       * @param platformTaskId 平台任务ID（精确匹配）
       * @param updates 更新内容
       */
      updatePlatformTask(
        taskId: string,
        platformTaskId: string,
        updates: Partial<PlatformPublishTask>,
      ) {
        set((state) => {
          const tasks = state.publishTasks.map((task) => {
            if (task.id !== taskId)
              return task

            const platformTasks = task.platformTasks.map((pt: PlatformPublishTask) => {
              // 使用平台任务ID精确匹配
              if (pt.id !== platformTaskId)
                return pt
              return { ...pt, ...updates }
            })

            return {
              ...task,
              platformTasks,
              updatedAt: Date.now(),
              overallStatus: calculateOverallStatus(platformTasks),
            }
          })
          return { publishTasks: tasks }
        })
      },

      /**
       * 通过 requestId 更新平台任务进度（插件回调使用）
       * @param requestId 插件返回的请求ID
       * @param updates 更新内容
       */
      updatePlatformTaskByRequestId(requestId: string, updates: Partial<PlatformPublishTask>) {
        set((state) => {
          const tasks = state.publishTasks.map((task) => {
            // 在该任务的所有平台任务中查找匹配的 requestId
            const hasMatch = task.platformTasks.some(pt => pt.requestId === requestId)

            if (!hasMatch)
              return task

            const platformTasks = task.platformTasks.map((pt: PlatformPublishTask) => {
              // 使用 requestId 精确匹配
              if (pt.requestId !== requestId)
                return pt
              return { ...pt, ...updates }
            })

            return {
              ...task,
              platformTasks,
              updatedAt: Date.now(),
              overallStatus: calculateOverallStatus(platformTasks),
            }
          })
          return { publishTasks: tasks }
        })
      },

      /** 删除发布任务 */
      deletePublishTask(taskId: string) {
        set(state => ({
          publishTasks: state.publishTasks.filter(task => task.id !== taskId),
        }))
      },

      /** 清空所有任务 */
      clearPublishTasks() {
        set({ publishTasks: [] })
      },

      /** 获取任务详情 */
      getPublishTask(taskId: string) {
        return get().publishTasks.find(task => task.id === taskId)
      },

      /** 更新任务列表配置 */
      updateTaskListConfig(config: Partial<PublishTaskListConfig>) {
        set(state => ({
          taskListConfig: { ...state.taskListConfig, ...config },
        }))
      },

      /**
       * 执行插件发布（封装完整的发布流程）
       * 支持并行发布多个平台，支持定时发布
       * @param params 发布参数
       * @returns Promise<void>
       */
      async executePluginPublish(params: ExecutePluginPublishParams): Promise<void> {
        const { items, platformTaskIdMap, publishTime, onProgress, onComplete, userTaskId, materialGroupId, materialId } = params
        let firstPublishRecordId: string | undefined

        // 创建发布任务
        const platformTasks: PlatformPublishTask[] = items.map((item) => {
          const platform = item.account.type as PluginPlatformType
          const accountId = item.account.id
          const requestId = platformTaskIdMap.get(accountId) || ''

          // 构造 PublishParams
          const publishParams: PublishParams = {
            platform,
            accountId,
            requestId,
            type: item.params.video ? 'video' : 'image',
            desc: item.params.des || '',
            topics: item.params.topics || [],
            platformConfig: buildPluginPlatformConfig(platform, item.params),
          }

          if (isPublishTitleSupported(item.account.type))
            publishParams.title = item.params.title || ''

          // 添加视频或图片参数
          if (item.params.video) {
            publishParams.video = item.params.video.ossUrl
            if (item.params.video.cover?.ossUrl) {
              publishParams.cover = item.params.video.cover.ossUrl
            }
          }
          else if (item.params.images && item.params.images.length > 0) {
            publishParams.images = item.params.images
              .map(img => img.ossUrl)
              .filter((url): url is string => typeof url === 'string' && url.length > 0)
          }

          return {
            id: generateId(),
            platform,
            accountId,
            requestId,
            params: publishParams,
            status: PlatformTaskStatus.PENDING,
            progress: null,
            result: null,
            startTime: Date.now(),
            endTime: null,
            error: null,
          }
        })

        // Avoid adding a duplicate task when the same requestId was already registered.
        const existingRequestIds = new Set(
          platformTasks
            .map(platformTask => platformTask.requestId)
            .filter((requestId): requestId is string => !!requestId),
        )
        const hasExistingPublishTask = existingRequestIds.size > 0 && get().publishTasks.some(task =>
          task.platformTasks.some(platformTask => (
            !!platformTask.requestId && existingRequestIds.has(platformTask.requestId)
          )),
        )

        let taskId: string | undefined
        if (!params.skipAddTask && !hasExistingPublishTask) {
          taskId = methods.addPublishTask({
            title: items[0]?.params.title || '插件发布任务',
            description: `发布到 ${items.length} 个平台`,
            platformTasks,
          })
        }

        // 并行执行插件发布（不等待，同时发布多个平台）
        const publishPromises = items.map(async (item) => {
          const platform = item.account.type as PluginPlatformType
          const accountId = item.account.id
          // 获取该账号对应的 requestId（用于进度匹配）
          const requestId = platformTaskIdMap.get(accountId)

          if (!requestId) {
            console.error('未找到账号对应的 requestId:', accountId)
            return
          }

          // 更新任务状态为发布中
          methods.updatePlatformTaskByRequestId(requestId, {
            status: PlatformTaskStatus.PUBLISHING,
            startTime: Date.now(),
          })

          try {
            // 构建插件发布参数
            // 优先传递 File 对象，避免插件需要重新下载
            const publishParams: PublishParams = {
              platform,
              accountId, // 传入账号ID，用于区分同一平台的多个账号
              requestId, // 传入 requestId，插件回调时带回用于匹配
              type: item.params.video ? 'video' : 'image',
              desc: item.params.des || '',
              topics: item.params.topics || [],
              platformConfig: buildPluginPlatformConfig(platform, item.params),
            }

            if (isPublishTitleSupported(item.account.type))
              publishParams.title = item.params.title || ''

            // 如果有定时发布时间，则传入
            if (publishTime) {
              publishParams.scheduledTime = dayjs(publishTime).valueOf()
            }

            // 视频发布 - 优先传 ossUrl，没有 ossUrl 才传 file（避免空占位 Blob 产生 blob URL）
            if (item.params.video) {
              // 视频：优先传 ossUrl，file 仅在无 ossUrl 且 file 有内容时使用
              if (item.params.video.ossUrl) {
                publishParams.video = getOssUrl(item.params.video.ossUrl)
              }
              else if (item.params.video.file && item.params.video.file.size > 0) {
                const videoFile = new File(
                  [item.params.video.file],
                  item.params.video.filename || 'video.mp4',
                  { type: item.params.video.file.type },
                )
                publishParams.video = videoFile
              }

              // 封面：优先传 ossUrl，file 仅在无 ossUrl 且 file 有内容时使用
              if (item.params.video.cover?.ossUrl) {
                publishParams.cover = getOssUrl(item.params.video.cover.ossUrl)
              }
              else if (item.params.video.cover?.file && item.params.video.cover.file.size > 0) {
                publishParams.cover = item.params.video.cover.file
              }
            }
            // 图文发布 - 优先传 ossUrl，没有 ossUrl 才传 file
            else if (item.params.images && item.params.images.length > 0) {
              publishParams.images = item.params.images
                .map((img) => {
                  if (img.ossUrl)
                    return getOssUrl(img.ossUrl)
                  if (img.file && img.file.size > 0)
                    return img.file
                  return ''
                })
                .filter(v => v !== '')
            }

            // 执行发布，通过 requestId 匹配进度
            const result = await methods.publish(publishParams, (progress) => {
              // 使用 requestId 精确更新进度
              methods.updatePlatformTaskByRequestId(requestId, {
                progress,
              })

              // 触发外部进度回调（最终态由后续统一回调，避免重复通知）
              if (!isFinalProgressEvent(progress)) {
                onProgress?.({
                  ...progress,
                  accountId,
                  platform,
                  requestId,
                })
              }
            })

            // 发布成功，更新任务状态
            methods.updatePlatformTaskByRequestId(requestId, {
              status: PlatformTaskStatus.COMPLETED,
              result: {
                success: true,
                workId: result.workId,
                shareLink: result.shareLink,
                platformData: result.platformData,
              },
              endTime: Date.now(),
            })

            // 触发成功进度回调
            onProgress?.({
              stage: 'complete',
              progress: 100,
              message: '发布成功',
              timestamp: Date.now(),
              accountId,
              platform,
              requestId,
              data: {
                workId: result.workId,
                shareLink: result.shareLink,
                platformData: result.platformData,
              },
            })

            // 发布成功后，创建发布记录
            set({ isCreatingRecord: true })
            try {
              const publishRecordId = await createPluginPublishRecord({
                item,
                result,
                publishTime,
                userTaskId,
                materialGroupId,
                materialId,
              })
              // 发布记录创建成功，记录首个 publishRecordId
              if (publishRecordId) {
                if (!firstPublishRecordId) {
                  firstPublishRecordId = publishRecordId
                }
                if (platform === PlatType.WxSph) {
                  startWxSphLinkPolling({
                    recordId: publishRecordId,
                    accountId,
                    result,
                  })
                }
              }
            }
            catch (recordError) {
              console.error('创建发布记录失败:', recordError)
            }
            finally {
              set({ isCreatingRecord: false })
            }
          }
          catch (error) {
            // 发布失败
            const errorMessage = error instanceof Error ? error.message : '发布失败'
            const errorCode = getPluginErrorCode(error)

            methods.updatePlatformTaskByRequestId(requestId, {
              status: PlatformTaskStatus.ERROR,
              error: errorMessage,
              result: {
                success: false,
                failReason: errorMessage,
                errorCode,
              },
              endTime: Date.now(),
            })

            // 触发失败进度回调
            onProgress?.({
              stage: 'error',
              progress: 0,
              message: errorMessage,
              timestamp: Date.now(),
              accountId,
              platform,
              requestId,
              data: {
                code: errorCode,
                error: error instanceof Error ? error : new Error(errorMessage),
              },
            })
          }
        })

        // 并行执行所有发布任务
        await Promise.all(publishPromises)

        // 发布完成后的回调，传入发布记录ID
        onComplete?.(firstPublishRecordId)
      },
    }

    return methods
  }),
)
