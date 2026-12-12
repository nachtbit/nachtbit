import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import NotFound from './NotFound'
import { formatDate, getPost } from '../lib/posts'

// The markdown renderer is the heaviest dependency; load it only on post pages.
const Markdown = lazy(() => import('../components/Markdown'))

export default function Post() {
  const { slug = '' } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />

  return (
    <>
      <Seo title={post.title} path={`/posts/${post.slug}`} description={post.summary || undefined} />
      <Link className="back" to="/posts">← Posts</Link>
      <article className="md">
        <h1>{post.title}</h1>
        <p className="meta"><time dateTime={post.date}>{formatDate(post.date)}</time></p>
        <Suspense fallback={<p className="muted">Loading…</p>}>
          <Markdown>{post.content}</Markdown>
        </Suspense>
      </article>
    </>
  )
}
