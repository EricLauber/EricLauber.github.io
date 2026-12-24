import { getAllPosts, getAllTags } from '@/lib/posts'
import { WritingList } from '@/components/writing/WritingList'

export default function WritingPage() {
  const posts = getAllPosts()
  const tags = getAllTags()

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="heading-display text-3xl font-[family-name:var(--font-heading)] mb-2">
        Writing
      </h1>
      <p className="text-accent font-medium mb-6">
        Engineering discipline, leading people, AI-augmented work, and things I&apos;m still learning.
      </p>

      <WritingList posts={posts} tags={tags} />
    </main>
  )
}