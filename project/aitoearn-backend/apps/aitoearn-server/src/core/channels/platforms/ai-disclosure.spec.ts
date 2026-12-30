import { describe, expect, it } from 'vitest'
import { BilibiliOptionSchema } from './bilibili/bilibili.schema'
import { FacebookContentCategory, FacebookOptionSchema } from './facebook/facebook.schema'
import { InstagramMediaType, InstagramOptionSchema } from './instagram/instagram.schema'
import { KwaiOptionSchema } from './kwai/kwai.schema'

describe('native AI disclosure', () => {
  it('preserves a declaration for Reels and rejects incompatible modes', () => {
    const flag = { is_ai_generated: true }
    expect(FacebookOptionSchema.parse({ content_category: FacebookContentCategory.Reel, ...flag })).toMatchObject(flag)
    expect(InstagramOptionSchema.parse({ media_type: InstagramMediaType.Reels, ...flag })).toMatchObject(flag)
    expect(FacebookOptionSchema.safeParse({ content_category: FacebookContentCategory.Post, ...flag }).success).toBe(false)
    expect(InstagramOptionSchema.safeParse({ media_type: InstagramMediaType.Stories, ...flag }).success).toBe(false)
    expect(KwaiOptionSchema.safeParse(flag).success).toBe(false)
    expect(BilibiliOptionSchema.safeParse({ tid: 1, copyright: 1, ...flag }).success).toBe(false)
  })
})
