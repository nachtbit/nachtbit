import { profile } from '../data/profile'

export default function Connect() {
  return (
    <>
      <h2 className="label">Connect</h2>
      <div className="links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </>
  )
}
