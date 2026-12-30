import { VersioningType } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import { AccountType, ZodValidationPipe } from '@yikart/common'
import { PublishStatus, PublishType } from '@yikart/mongodb'
import { expect, it, vi } from 'vitest'
import { PublishRecordReadService } from './publish-record-read.service'
import { PublishRecordController } from './publish-record.controller'
import { PublishRecordListQueryDto } from './publish-record.dto'

vi.mock('@yikart/mongodb', () => ({
  PublishStatus: { Published: 1 },
  PublishType: { VIDEO: 'video' },
  PublishRecordLinkStatus: { READY: 'ready', PENDING: 'pending', FAILED: 'failed' },
  PublishRecordSource: { Web: 'web' },
  AccountRepository: class {},
  PublishRecordRepository: class {},
}))
vi.mock('@yikart/aitoearn-auth', async () => {
  const { createParamDecorator } = await import('@nestjs/common')
  return {
    GetToken: createParamDecorator(() => ({ id: 'owner' })),
    Public: () => () => undefined,
    TokenInfo: class TokenInfo {},
  }
})
vi.mock('../../works/work.service', () => ({ WorkService: class {} }))
vi.mock('../../relay/relay-client.service', () => ({ RelayClientService: class {} }))

it('reads registered plugin receipts over HTTP using only the signed-in user and validated filters', async () => {
  const listByFilter = vi.fn().mockResolvedValue([{
    id: 'record-1',
    accountType: AccountType.WeChatChannels,
    accountId: 'account-1',
    platformWorkId: 'work-1',
    publishTime: new Date('2026-12-30T12:00:00Z'),
    type: PublishType.VIDEO,
    status: PublishStatus.Published,
    linkMeta: { mediaMd5sum: 'digest' },
  }])
  const service = new PublishRecordReadService({ listByFilter } as never, {} as never, {} as never)
  // Vitest does not emit Nest's design-time decorator metadata.
  Reflect.defineMetadata('design:paramtypes', [PublishRecordReadService], PublishRecordController)
  Reflect.defineMetadata('design:paramtypes', [Object, PublishRecordListQueryDto], PublishRecordController.prototype, 'listRecords')
  const module = await Test.createTestingModule({
    controllers: [PublishRecordController],
    providers: [{ provide: PublishRecordReadService, useValue: service }],
  }).compile()
  const app = module.createNestApplication()
  app.enableVersioning({ type: VersioningType.URI })
  app.useGlobalPipes(new ZodValidationPipe())
  try {
    await app.listen(0, '127.0.0.1')
    const url = `${await app.getUrl()}/v2/channels/publish/records`
    const response = await fetch(`${url}?accountType=wxSph&accountId=account-1&workId=work-1&mediaMd5sum=digest&userId=other`)
    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject([{ id: 'record-1', platformWorkId: 'work-1', linkMeta: { mediaMd5sum: 'digest' } }])
    expect(listByFilter).toHaveBeenCalledWith(expect.objectContaining({
      userId: 'owner',
      accountId: 'account-1',
      accountType: 'wxSph',
      workId: 'work-1',
      mediaMd5sum: 'digest',
    }))
  }
  finally {
    await app.close()
  }
})
