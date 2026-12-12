import { parseFrontmatter } from './frontmatter'

export interface Post {
  slug: string
  title: string
  date: string // YYYY-MM-DD
  summary: string
  content: string
}

const files = import.meta.glob('/src/content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').pop()!.replace(/\.md$/, '')
    const { data, content } = parseFrontmatter(raw)
    return {
      slug,
      title: data.title || slug,
      date: data.date || '1970-01-01',
      summary: data.summary || '',
      draft: data.draft === 'true',
      content,
    }
  })
  // Drafts are visible in `npm run dev` but hidden in production builds.
  .filter((p) => import.meta.env.DEV || !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(({ draft: _draft, ...p }) => p) as Post[]

export const getPosts = () => posts
export const getPost = (slug: string) => posts.find((p) => p.slug === slug)

export function formatDate(date: string): string {
  const d = new Date(`${date}T00:00:00`)
  if (Number.isNaN(d.getTime())) return date
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
