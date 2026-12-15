import { Link } from 'react-router-dom'
import { steps, features, leaders, rewards } from './data.js'
import { Section, Cards, Faq } from './Pages.jsx'
import { books, videos, stories } from './data.js'

const More = ({ to, children }) => <Link className="more" to={to}>{children} →</Link>

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="tag">Train. Level up. Repeat.</p>
          <h1>Turn your fitness journey into a <em>game you can stick with</em></h1>
          <p>A personal plan, daily missions, XP and streaks that help you stay consistent.</p>
          <div className="actions">
            <Link to="/signup" className="btn">Start Your Journey</Link>
            <Link to="/#how" className="btn ghost">How It Works</Link>
          </div>
        </div>
      </section>

      <Section id="how" title="How It Works">
        <ol className="grid steps">
          {steps.map(([t, d], i) => <li className="card" key={t}><span className="num">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </Section>

      <Section title="Features">
        <div className="grid">
          {features.map(([icon, t, d]) => <article className="card" key={t}><div className="icon">{icon}</div><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </Section>

      <Section title="Free Tools" note="Educational estimates only, not a diagnosis.">
        <Cards items={[['BMI', 'A rough height-to-weight screen for adults.'], ['Calorie estimate', 'Approximate daily maintenance energy.'],
          ['Water intake', 'A general hydration starting point.'], ['Heart rate zones', 'Age-based training ranges.']]} />
        <More to="/tools">Open all tools</More>
      </Section>

      <Section title="Transformation Stories" note="Sample placeholders. Real stories appear only with consent. Results vary and are never guaranteed.">
        <Cards items={stories} />
        <More to="/transformation">See transformations</More>
      </Section>

      <Section title="Learn">
        <h3>Books</h3><Cards items={books} /><More to="/books">All books</More>
        <h3>Videos</h3><Cards items={videos} /><More to="/videos">All videos</More>
      </Section>

      <Section title="Leaderboard" note="DEMO DATA: these are not real users.">
        <div className="scroll">
          <table>
            <thead><tr><th>Rank</th><th>Name</th><th>XP</th><th>Streak</th></tr></thead>
            <tbody>{leaders.map(([n, xp, s], i) => <tr key={n}><td>{i + 1}</td><td>{n}</td><td>{xp}</td><td>{s} days</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section title="Rewards" note="A preview of planned reward types."><Cards items={rewards} /></Section>

      <Section title="About and Support">
        <p>We want fitness to feel achievable: clear steps, honest information and steady progress.</p>
        <Faq />
        <div className="actions">
          <Link to="/about" className="btn ghost">About us</Link>
          <Link to="/contact" className="btn">Customer Support</Link>
        </div>
      </Section>
    </>
  )
}
