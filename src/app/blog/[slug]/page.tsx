import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { POSTS, getPost } from '@/content/blog'
import { formatPostDate } from '../format'

const BASE = 'https://www.cohousy.com'
const WHATSAPP = 'https://wa.me/918908903900'

// Only slugs listed in src/content/blog are valid; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return POSTS.map(p => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const url = `${BASE}/blog/${post.slug}`
  return {
    metadataBase: new URL(BASE),
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: url },
    authors: [{ name: post.author }],
    openGraph: {
      type: 'article',
      url,
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: ['/opengraph-image'],
    },
    twitter: { card: 'summary_large_image', title: post.metaTitle, description: post.metaDescription },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const url = `${BASE}/blog/${post.slug}`
  const isOwner = post.audience === 'owner'
  // Never mix audiences: owner posts suggest owner posts, tenant posts suggest tenant posts.
  const others = POSTS.filter(
    p => p.slug !== post.slug && (p.audience === 'owner') === isOwner,
  ).slice(0, 3)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    inLanguage: 'en-IN',
    mainEntityOfPage: url,
    image: `${BASE}/opengraph-image`,
    author: { '@type': 'Organization', name: post.author, '@id': `${BASE}/#organization`, url: BASE },
    publisher: { '@id': `${BASE}/#organization` },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  }

  return (
    <main className="min-h-screen bg-white">
      <article className="pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-gray-400">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-accent transition-colors">Blog</Link>
          </nav>

          <p className="mb-5 text-[11px] tracking-[0.32em] uppercase text-gray-500">{post.category}</p>
          <h1 className="text-[2rem] md:text-5xl font-light leading-[1.15] tracking-[-0.02em] text-gray-900">
            {post.title}
          </h1>
          <p className="mt-5 text-sm text-gray-500">
            By {post.author} · <time dateTime={post.datePublished}>{formatPostDate(post.datePublished)}</time>
            {post.dateModified !== post.datePublished && (
              <> · Updated <time dateTime={post.dateModified}>{formatPostDate(post.dateModified)}</time></>
            )}
            {' '}· {post.readMinutes} min read
          </p>

          <div className="blog-prose mt-10" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />

          {isOwner ? (
          <aside className="mt-14 rounded-2xl border border-gray-100 bg-gray-50 p-6 md:p-8">
            <p className="text-lg md:text-xl font-medium text-gray-900">Own a flat in Pune?</p>
            <p className="mt-2 text-[15px] text-gray-600 leading-relaxed">
              We find and check the tenant, handle the paperwork, collect the rent and look after the
              flat. One number to call, whether you live in Pune or abroad.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Link
                href="/property-management-pune"
                className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-black transition-colors"
              >
                See our property management in Pune
              </Link>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center rounded-lg border-2 border-gray-900 px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
              >
                Message us on WhatsApp
              </a>
            </div>
          </aside>
          ) : (
          <aside className="mt-14 rounded-2xl border border-gray-100 bg-gray-50 p-6 md:p-8">
            <p className="text-lg md:text-xl font-medium text-gray-900">Looking for a room in Kharadi?</p>
            <p className="mt-2 text-[15px] text-gray-600 leading-relaxed">
              See every room type and its all-inclusive price, with no brokerage. Or message us to book a visit.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Link
                href="/pg-kharadi"
                className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-black transition-colors"
              >
                See PG rooms and prices
              </Link>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center rounded-lg border-2 border-gray-900 px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
              >
                Message us on WhatsApp
              </a>
            </div>
          </aside>
          )}

          {others.length > 0 && (
            <section className="mt-14 border-t border-gray-100 pt-10">
              <h2 className="text-[11px] tracking-[0.32em] uppercase text-gray-500">More from the blog</h2>
              <ul className="mt-5 space-y-5">
                {others.map(p => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="group block">
                      <span className="text-lg font-medium text-gray-900 group-hover:text-accent transition-colors">
                        {p.title}
                      </span>
                      <span className="mt-1 block text-sm text-gray-500">{p.excerpt}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </main>
  )
}
