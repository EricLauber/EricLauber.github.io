'use client'

import { useMemo, useState } from 'react'
import { PostCard } from '@/components/PostCard'
import type { PostMeta } from '@/lib/posts'

interface WritingListProps {
  posts: PostMeta[]
  tags: string[]
}

export function WritingList({ posts, tags }: WritingListProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const filteredPosts = useMemo(() => {
    if (!activeTag) return posts
    return posts.filter((post) => post.tags.includes(activeTag))
  }, [posts, activeTag])

  return (
    <div>
      {tags.length > 0 && (
        <div role="group" aria-label="Filter by tag" className="flex gap-2 flex-wrap mb-6">
          <button
            onClick={() => setActiveTag(null)}
            aria-pressed={activeTag === null}
            data-umami-event="Tag filter"
            data-umami-event-tag="all"
            className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
              activeTag === null
                ? 'bg-accent-solid border-accent-solid text-white'
                : 'bg-accent-muted border-border text-text-secondary hover:border-accent'
            }`}
          >
            All
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              aria-pressed={activeTag === tag}
              data-umami-event="Tag filter"
              data-umami-event-tag={tag}
              className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                activeTag === tag
                  ? 'bg-accent-solid border-accent-solid text-white'
                  : 'bg-accent-muted border-border text-text-secondary hover:border-accent'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-2">
        {filteredPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="text-sm text-text-muted">No posts with this tag yet.</p>
      )}
    </div>
  )
}