import Seo from '../components/Seo'
import PostList from '../components/PostList'
import { getPosts } from '../lib/posts'

export default function Posts() {
  return (
    <>
      <Seo title="Posts" path="/posts" description="Talks, slides and notes." />
      <h1>Posts</h1>
      <p className="muted">Talks, slides and notes.</p>
      <div className="gap"><PostList posts={getPosts()} /></div>
    </>
  )
}
