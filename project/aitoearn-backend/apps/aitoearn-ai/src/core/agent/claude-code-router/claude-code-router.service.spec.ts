import { spawn } from 'node:child_process'
import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CLAUDE_CODE_ROUTER_PROVIDER_NAME } from '../agent.constants'
import { ClaudeCodeRouterService } from './claude-code-router.service'

vi.mock('node:child_process', async importOriginal => ({
  ...await importOriginal<typeof import('node:child_process')>(),
  spawn: vi.fn(),
}))

interface TestableClaudeCodeRouterService {
  startChildProcess: (cliPath: string) => void
  buildConfigFile: (routerConfig: unknown) => {
    PROXY_URL?: string
    Providers?: Array<{
      name: string
      api_base_url: string
      api_key: string
      models: string[]
      transformer?: unknown
    }>
    Router?: {
      default: string
      background?: string
      think?: string
    }
  }
}

describe('claudeCodeRouterService', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('hides Windows terminals, backs off after crashes and cancels restarts at shutdown', async () => {
    vi.useFakeTimers()
    const child = new EventEmitter()
    vi.mocked(spawn).mockReturnValue(child as ReturnType<typeof spawn>)
    const service = new ClaudeCodeRouterService()
    const router = service as unknown as TestableClaudeCodeRouterService
    router.startChildProcess('router.js')
    expect(spawn).toHaveBeenCalledWith(process.execPath, ['router.js', 'start'], expect.objectContaining({
      windowsHide: true,
    }))
    child.emit('close', 1, null)
    vi.advanceTimersByTime(999)
    expect(spawn).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(1)
    expect(spawn).toHaveBeenCalledTimes(2)
    child.emit('close', 1, null)
    vi.advanceTimersByTime(1500)
    expect(spawn).toHaveBeenCalledTimes(2)
    await service.onModuleDestroy()
    vi.runAllTimers()
    expect(spawn).toHaveBeenCalledTimes(2)
  })

  it('builds router config from agent model config without changing transformer settings', () => {
    const service = new ClaudeCodeRouterService() as unknown as TestableClaudeCodeRouterService
    const routerConfig = service.buildConfigFile({
      baseUrl: 'https://agent.example.com/v1/messages',
      proxyUrl: 'http://127.0.0.1:7890',
      apiKey: 'agent-key',
      models: ['deepseek-anthropic-chat', 'deepseek-anthropic-lite'],
      defaultModel: 'deepseek-anthropic-chat',
      backgroundModel: 'deepseek-anthropic-lite',
      thinkModel: 'deepseek-anthropic-chat',
    })

    expect(routerConfig.PROXY_URL).toBe('http://127.0.0.1:7890')
    expect(routerConfig.Providers?.[0]).toEqual({
      name: CLAUDE_CODE_ROUTER_PROVIDER_NAME,
      api_base_url: 'https://agent.example.com/v1/messages',
      api_key: 'agent-key',
      models: ['deepseek-anthropic-chat', 'deepseek-anthropic-lite'],
      transformer: {
        use: ['Anthropic'],
      },
    })
    expect(routerConfig.Router).toEqual({
      default: `${CLAUDE_CODE_ROUTER_PROVIDER_NAME},deepseek-anthropic-chat`,
      background: `${CLAUDE_CODE_ROUTER_PROVIDER_NAME},deepseek-anthropic-lite`,
      think: `${CLAUDE_CODE_ROUTER_PROVIDER_NAME},deepseek-anthropic-chat`,
    })
  })
})
