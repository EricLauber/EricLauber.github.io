import fs from 'fs'
import path from 'path'
import { readImageSize } from '@/lib/imageSize'
import type { PreviewImage } from '@/lib/metadata'
import type { PostMeta } from '@/lib/posts'

// A post's own preview image, from its `image` front matter, with the real
// width and height read from the file. Returns null when the post has none,
// so it falls back to the site's profile photo. A missing file fails the
// build instead of shipping a broken preview.
export function postPreviewImage(
  post: PostMeta,
  publicDir: string = path.join(process.cwd(), 'public')
): PreviewImage | null {
  if (!post.image) return null
  const file = path.join(publicDir, post.image)
  if (!fs.existsSync(file)) {
    throw new Error(`Post "${post.slug}" names a preview image that doesn't exist: ${post.image}`)
  }
  const { width, height } = readImageSize(fs.readFileSync(file))
  return { url: post.image, width, height, alt: post.imageAlt ?? post.title }
}
