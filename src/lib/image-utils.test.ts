import { describe, expect, it } from 'vitest'
import {
  getLogoCardUrl,
  resolveCardImageUrl,
  getArticleCardImageUrl,
  getProductCardImages,
  getAvatarCardUrl,
  ARTICLE_IMAGE_PLACEHOLDER,
} from './image-utils'

describe('card image helpers', () => {
  it('resolveCardImageUrl prefers thumbnail', () => {
    expect(
      resolveCardImageUrl('https://example.com/full.jpg', 'https://example.com/thumb.jpg'),
    ).toBe('https://example.com/thumb.jpg')
  })

  it('getProductCardImages prefers image_thumbnails', () => {
    const urls = getProductCardImages({
      image: 'https://example.com/full.jpg',
      image_thumbnails: ['https://example.com/thumb.jpg'],
    })
    expect(urls[0]).toBe('https://example.com/thumb.jpg')
  })

  it('getArticleCardImageUrl prefers featured_media thumbnail', () => {
    expect(
      getArticleCardImageUrl({
        featured_media: {
          file_url: 'https://example.com/full.jpg',
          thumbnail_url: 'https://example.com/thumb.jpg',
        },
      }),
    ).toBe('https://example.com/thumb.jpg')
  })

  it('getLogoCardUrl prefers nested thumbnail', () => {
    expect(
      getLogoCardUrl({
        file_url: 'https://example.com/logo.png',
        thumbnail_url: 'https://example.com/logo-thumb.png',
      }),
    ).toBe('https://example.com/logo-thumb.png')
  })

  it('getAvatarCardUrl prefers avatar_thumbnail_url', () => {
    expect(
      getAvatarCardUrl({
        avatar_url: 'https://example.com/avatar.jpg',
        avatar_thumbnail_url: 'https://example.com/avatar-thumb.jpg',
      }),
    ).toBe('https://example.com/avatar-thumb.jpg')
  })

  it('getAvatarCardUrl returns empty when missing', () => {
    expect(getAvatarCardUrl(undefined)).toBe('')
    expect(getAvatarCardUrl({})).toBe('')
  })

  it('resolveCardImageUrl falls back to placeholder', () => {
    expect(resolveCardImageUrl(null, null)).toBe(ARTICLE_IMAGE_PLACEHOLDER)
  })
})
