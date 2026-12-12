import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <title>Not found — Elvin Suleymanov</title>
      <meta name="robots" content="noindex" />
      <h1>Not found</h1>
      <p className="muted">That page does not exist.</p>
      <Link className="more" to="/">← Home</Link>
    </>
  )
}
