import { Link } from 'react-router-dom'
import { formatDate, type Post } from '../lib/posts'

export default function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return <p className="muted">Nothing yet.</p>
  return (
    <ul className="list">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link to={`/posts/${p.slug}`}>
            <span>
              <span className="t">{p.title}</span>
              {p.summary && <span className="s">{p.summary}</span>}
            </span>
            <time dateTime={p.date}>{formatDate(p.date)}</time>
          </Link>
        </li>
      ))}
    </ul>
  )
}
