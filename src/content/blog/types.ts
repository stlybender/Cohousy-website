export interface BlogPost {
  slug: string
  /** Shown as the H1 */
  title: string
  /** <title> tag, 50-60 characters */
  metaTitle: string
  /** Meta description, 150-160 characters */
  metaDescription: string
  /** One or two sentences for the blog list */
  excerpt: string
  category: string
  /** Who the post is for. Picks the call to action and the related posts. Missing = tenant. */
  audience?: 'tenant' | 'owner'
  author: string
  /** YYYY-MM-DD */
  datePublished: string
  /** YYYY-MM-DD */
  dateModified: string
  readMinutes: number
  /** Body without the H1. Starts with the intro paragraph. */
  bodyHtml: string
}
