import type { Metadata } from 'next'
import Link from 'next/link'
import { POSTS } from '@/content/blog'
import { formatPostDate } from './format'

const BASE = 'https://www.cohousy.com'

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: 'Renting in Pune: Guides for Tenants and Owners | Cohousy Blog',
  description:
    'Plain guides to renting in Pune for tenants and flat owners: tenant checks, police verification and NRI rules. Written by the Cohousy team in Kharadi.',
  alternates: { canonical: `${BASE}/blog` },
  openGraph: {
    type: 'website',
    url: `${BASE}/blog`,
    title: 'Renting in Pune: Guides for Tenants and Owners | Cohousy Blog',
    description:
      'Plain guides to renting in Pune for tenants and flat owners, from the Cohousy team in Kharadi.',
    images: ['/opengraph-image'],
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
  ],
}

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="mx-auto max-w-3xl px-6">
          <p className="mb-6 text-[11px] tracking-[0.32em] uppercase text-gray-500">Blog</p>
          <h1 className="text-4xl md:text-5xl font-light leading-[1.1] tracking-[-0.02em] text-gray-900">
            Renting in Pune, explained
          </h1>
          <p className="mt-5 text-base md:text-lg text-gray-600 leading-relaxed">
            Plain answers for people renting a home in Pune and for owners renting one out, from the
            team that runs Cohousy homes in Kharadi.
          </p>

          <ul className="mt-14 divide-y divide-gray-100 border-t border-gray-100">
            {POSTS.map(post => (
              <li key={post.slug} className="py-8">
                <Link href={`/blog/${post.slug}`} className="group block">
                  <p className="text-xs tracking-[0.2em] uppercase text-gray-400">
                    {post.category} · {formatPostDate(post.datePublished)} · {post.readMinutes} min read
                  </p>
                  <h2 className="mt-3 text-xl md:text-2xl font-medium tracking-[-0.01em] text-gray-900 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-[15px] md:text-base text-gray-600 leading-relaxed">{post.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </main>
  )
}
