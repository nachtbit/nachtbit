import Seo from '../components/Seo'
import { stack } from '../data/profile'

export default function Stack() {
  return (
    <>
      <Seo title="Stack" path="/stack" description="Technologies and skills I work with." />
      <h1>Stack</h1>
      <p className="muted gap">What I work with.</p>
      {stack.map((g) => (
        <section className="group" key={g.title}>
          <h2>{g.title}</h2>
          <ul className="chips">
            {g.items.map((i) => <li key={i} className="chip">{i}</li>)}
          </ul>
        </section>
      ))}
    </>
  )
}
