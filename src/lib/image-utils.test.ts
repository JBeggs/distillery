import { describe, expect, it } from 'vitest'
import {
  getLogoCardUrl,
  resolveCardImageUrl,
  getArticleCardImageUrl,
  getProductCardImages,
  getProductBundleImages,
  getProductGalleryThumbImages,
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

  it('getProductGalleryThumbImages aligns thumbs with full images', () => {
    const product = {
      image: 'https://example.com/main.jpg',
      images: ['https://example.com/extra.jpg'],
      image_thumbnails: [
        'https://example.com/main-thumb.jpg',
        'https://example.com/extra-thumb.jpg',
      ],
    }
    const full = getProductBundleImages(product)
    const thumbs = getProductGalleryThumbImages(full, product)
    expect(full).toHaveLength(2)
    expect(thumbs).toEqual([
      'https://example.com/main-thumb.jpg',
      'https://example.com/extra-thumb.jpg',
    ])
  })

  it('getProductGalleryThumbImages derives -thumb when API thumbs missing', () => {
    const product = { image: 'https://example.com/photo.jpg' }
    const full = getProductBundleImages(product)
    const thumbs = getProductGalleryThumbImages(full, product)
    expect(thumbs[0]).toBe('https://example.com/photo-thumb.jpg')
  })

  it('getCartItemImages returns thumbnails for line items', async () => {
    const { getCartItemImages } = await import('./cart-utils')
    const urls = getCartItemImages({
      id: '1',
      product_id: 'p1',
      product_image: 'https://example.com/full.jpg',
      quantity: 1,
      price: 10,
      subtotal: 10,
      created_at: '',
      product: {
        image: 'https://example.com/full.jpg',
        image_thumbnail: 'https://example.com/thumb.jpg',
      },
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
