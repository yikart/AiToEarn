import { z } from 'zod'

export const WeChatChannelsLinkMetaSchema = z.object({
  pluginWorkId: z.string().optional().describe('插件原始作品 ID，不是发布记录 ID'),
  mediaMd5sum: z.string().optional().describe('视频号媒体 MD5'),
  videoClipTaskId: z.string().optional().describe('视频号剪辑任务 ID'),
  scheduledTime: z.number().optional().describe('视频号定时发布时间戳'),
})

export const WeChatChannelsOptionSchema = z.object({
  workId: z.string().optional().describe('插件返回的作品锚点 ID'),
  workLink: z.string().optional().describe('插件返回的作品链接'),
  linkStatus: z.enum(['pending', 'ready', 'failed']).optional().describe('作品链接状态'),
  linkMeta: WeChatChannelsLinkMetaSchema.optional().describe('作品链接扩展信息'),
})

export type WeChatChannelsOption = z.infer<typeof WeChatChannelsOptionSchema>
