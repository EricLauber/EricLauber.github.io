import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { postPreviewImage } from '@/lib/postImage'
import { postJsonLd } from '@/lib/structuredData'
import type { PostMeta } from '@/lib/posts'

const post: PostMeta = { slug: 'desk', title: 'My desk', date: '2027-01-02', tags: [], excerpt: 'A desk.' }
let publicDir = ''

beforeAll(() => {
  publicDir = fs.mkdtempSync(path.join(os.tmpdir(), 'post-image-'))
  const bytes = Buffer.alloc(24)
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(bytes)
  bytes.writeUInt32BE(13, 8)
  bytes.write('IHDR', 12, 'ascii')
  bytes.writeUInt32BE(1200, 16)
  bytes.writeUInt32BE(630, 20)
  fs.mkdirSync(path.join(publicDir, 'images'), { recursive: true })
  fs.writeFileSync(path.join(publicDir, 'images', 'preview.png'), bytes)
})

afterAll(() => {
  fs.rmSync(publicDir, { recursive: true, force: true })
})

describe('postPreviewImage', () => {
  it('returns null for a post without its own image', () => {
    expect(postPreviewImage(post, publicDir)).toBeNull()
  })

  it("reads the image's real size and uses the title as alt text", () => {
    expect(postPreviewImage({ ...post, image: '/images/preview.png' }, publicDir)).toEqual({
      url: '/images/preview.png',
      width: 1200,
      height: 630,
      alt: 'My desk',
    })
  })

  it('fails the build when the image file is missing', () => {
    expect(() => postPreviewImage({ ...post, image: '/images/missing.png' }, publicDir)).toThrow(
      "names a preview image that doesn't exist"
    )
  })

  it("puts the post's image in its structured data", () => {
    expect(postJsonLd(post, '/images/preview.png').image).toBe('https://www.ericlauber.com/images/preview.png')
    expect(postJsonLd(post).image).toBe('https://www.ericlauber.com/images/eric.png')
  })
})
