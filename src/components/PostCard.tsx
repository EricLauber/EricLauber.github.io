import Link from 'next/link'
import { Tag } from './Tag'
import { LogoBadge } from './LogoBadge'
import type { PostMeta } from '@/lib/posts'
import { formatPostDate } from '@/lib/dates'

interface PostCardProps {
  post: PostMeta
}

export function PostCard({ post }: PostCardProps) {
  const href = post.external ? post.external.url : `/writing/${post.slug}`
  const isExternal = Boolean(post.external)

  // Posts written here (not attributed to another org, not syndicated
  // elsewhere) carry the site's own EL mark and my name.
  const isOwnPost = !post.attribution && !post.external

  const badgeSrc = post.attribution?.logo ?? (isOwnPost ? '/images/el-mark.svg' : undefined)
  const badgeInitials = post.attribution
    ? post.attribution.name.slice(0, 2).toUpperCase()
    : post.external
      ? post.external.sourceName.slice(0, 2).toUpperCase()
      : 'EL'
  const badgeAlt = post.attribution?.name ?? (post.external ? post.external.sourceName : 'Eric Lauber')

  const subtitle = post.attribution?.name ?? (post.external ? post.external.sourceName : 'Eric Lauber')

  return (
    <Link
      href={href}
      data-umami-event="Post card"
      data-umami-event-post={post.slug}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="flex gap-3 items-start p-3 rounded-xl bg-surface hover:bg-surface/80 transition-colors"
    >
      <LogoBadge src={badgeSrc} initials={badgeInitials} alt={badgeAlt} size="sm" />

      <div className="flex-1 min-w-0">
        <h2 className="text-base font-semibold text-text-primary flex items-center gap-1">
          {post.title}
          {isExternal && <span className="text-accent text-xs">↗</span>}
        </h2>
        <p className="text-xs text-text-muted mt-0.5">{subtitle}</p>
        {post.excerpt && (
          <p className="text-sm font-[family-name:var(--font-body)] text-text-primary mt-1">
            {post.excerpt}
          </p>
        )}
        <div className="flex gap-1.5 mt-2 flex-wrap">
          {post.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      </div>

      <time dateTime={post.date} className="text-xs text-text-muted shrink-0 whitespace-nowrap">
        {formatPostDate(post.date, 'short')}
      </time>
    </Link>
  )
}