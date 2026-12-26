import { getAllPosts, getAllTags } from '@/lib/posts'
import { pageMetadata } from '@/lib/metadata'
import { WritingList } from '@/components/writing/WritingList'

export const metadata = pageMetadata({
  title: 'Writing',
  description:
    'Posts by Eric Lauber on engineering, leading people, and his personal projects.',
  path: '/writing',
})

export default function WritingPage() {
  const posts = getAllPosts()
  const tags = getAllTags()

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="heading-display text-4xl font-[family-name:var(--font-heading)] mb-2">
        Writing
      </h1>
      <p className="text-accent font-semibold mb-6">
        Engineering, leading people, and personal projects.
      </p>

      <WritingList posts={posts} tags={tags} />
    </main>
  )
}