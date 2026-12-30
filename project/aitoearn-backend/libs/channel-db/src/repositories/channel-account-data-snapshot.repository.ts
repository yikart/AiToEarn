import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { AccountType } from '@yikart/common'
import { Model } from 'mongoose'
import { DB_CONNECTION_NAME } from '../common'
import { ChannelAccountDataSnapshot } from '../schemas'
import { BaseRepository } from './base.repository'

@Injectable()
export class ChannelAccountDataSnapshotRepository extends BaseRepository<ChannelAccountDataSnapshot> {
  constructor(
    @InjectModel(ChannelAccountDataSnapshot.name, DB_CONNECTION_NAME)
    private readonly channelAccountDataSnapshotModel: Model<ChannelAccountDataSnapshot>,
  ) {
    super(channelAccountDataSnapshotModel)
  }

  async getLatestByChannel(userId: string, accountId: string, platform: AccountType, platformUid: string, since: Date) {
    return this.channelAccountDataSnapshotModel.findOne({
      userId,
      accountId,
      platform,
      platformUid,
      fetchedAt: { $gte: since, $lte: new Date() },
    }).sort({ fetchedAt: -1 }).select('-rawResponse').lean({ virtuals: true }).exec()
  }
}
