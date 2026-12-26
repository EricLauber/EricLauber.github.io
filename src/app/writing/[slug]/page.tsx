import type { ComponentProps } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getAllSlugs, getPostBySlug } from '@/lib/posts'
import { pageMetadata } from '@/lib/metadata'
import { postPreviewImage } from '@/lib/postImage'
import { formatPostDate } from '@/lib/dates'
import { postJsonLd } from '@/lib/structuredData'
import { JsonLd } from '@/components/JsonLd'
import { Tag } from '@/components/Tag'
import { Figure } from '@/components/mdx/Figure'
import { Preface } from '@/components/mdx/Preface'
import { SectionHeading } from '@/components/SectionHeading'

// Only the posts that exist at build time get pages. Any other slug is a
// 404, which a static export requires.
export const dynamicParams = false

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

const mdxComponents = {
  Figure,
  Preface,
  h2: (props: ComponentProps<'h2'>) => <SectionHeading className="mt-10 clear-both" {...props} />,
  h3: (props: ComponentProps<'h3'>) => (
    <h3 className="font-semibold text-text-primary mt-6 mb-2" {...props} />
  ),
  p: (props: ComponentProps<'p'>) => (
    <p
      className="text-base font-normal font-[family-name:var(--font-body)] text-text-primary mb-4"
      {...props}
    />
  ),
  ul: (props: ComponentProps<'ul'>) => (
    <ul className="flow-root list-disc pl-5 mb-4 marker:text-accent space-y-1" {...props} />
  ),
  li: (props: ComponentProps<'li'>) => (
    <li
      className="text-base font-normal font-[family-name:var(--font-body)] text-text-primary"
      {...props}
    />
  ),
  strong: (props: ComponentProps<'strong'>) => (
    <strong className="font-bold text-text-primary" {...props} />
  ),
  a: (props: ComponentProps<'a'>) => (
    <a className="text-accent underline underline-offset-2" {...props} />
  ),
}

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/writing/${slug}`,
    type: 'article',
    image: postPreviewImage(post) ?? undefined,
  })
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <article>
        <JsonLd data={postJsonLd(post, postPreviewImage(post)?.url)} />
        <h1 className="heading-display text-3xl font-[family-name:var(--font-heading)] mb-2">
          {post.title}
        </h1>
        <div className="flex gap-2 items-center flex-wrap text-sm text-text-muted mb-8">
          <span>By Eric Lauber</span>
          {post.originallyPublishedIn ? (
            <>
              <span aria-hidden="true">·</span>
              <span>Originally published in {post.originallyPublishedIn}</span>
            </>
          ) : (
            post.attribution && (
              <>
                <span aria-hidden="true">·</span>
                <span>Originally published by {post.attribution.name}</span>
              </>
            )
          )}
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <div className="flex gap-1.5">
            {post.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>

        <div className="flow-root">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>
      </article>
    </main>
  )
}