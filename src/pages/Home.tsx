import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PostList from '../components/PostList'
import Connect from '../components/Connect'
import { education, languages, profile, work } from '../data/profile'
import { getPosts } from '../lib/posts'

export default function Home() {
  const latest = getPosts().slice(0, 3)
  return (
    <>
      <Seo
        path="/"
        description="Software engineer in Baku building backend systems, APIs and AI-powered solutions. Talks and notes."
      />
      <h1>{profile.name}</h1>
      <p className="muted">{profile.role} in {profile.location}.</p>
      {profile.intro.map((t) => <p key={t}>{t}</p>)}
      <p className="muted">{profile.speaking}</p>

      <h2 className="label">Posts</h2>
      <PostList posts={latest} />
      <Link className="more" to="/posts">All posts →</Link>

      <h2 className="label">Work</h2>
      {work.map((w) => (
        <div key={w.org}>
          <div className="item"><span>{w.role}, {w.org}</span><span className="d">{w.period}</span></div>
          <p className="muted small">{w.summary}</p>
        </div>
      ))}

      <h2 className="label">Education</h2>
      {education.map((e) => (
        <div className="item" key={e.title}><span>{e.title}</span><span className="d">{e.period}</span></div>
      ))}

      <h2 className="label">Languages</h2>
      <p className="muted">{languages}</p>

      <Connect />
    </>
  )
}
