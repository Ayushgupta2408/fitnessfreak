import { useState } from 'react'
import { Link } from 'react-router-dom'
import { books, videos, stories, faqs } from './data.js'
import { post } from './api.js'

export const Section = ({ id, title, note, children }) => (
  <section id={id} className="section">
    <div className="wrap">
      <h2>{title}</h2>
      {note && <p className="note">{note}</p>}
      {children}
    </div>
  </section>
)

export const Cards = ({ items }) => (
  <div className="grid">
    {items.map(([title, a, b]) => (
      <article className="card" key={title}><h3>{title}</h3><p>{a}</p>{b && <p className="muted">{b}</p>}</article>
    ))}
  </div>
)

export const Faq = () => (
  <div>{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
)

export const Transformation = () => (
  <Section title="Transformation" note="Sample placeholders, not real members. Results vary and are never guaranteed.">
    <Cards items={stories} />
  </Section>
)

export const Books = () => (
  <Section title="Books" note="Curated topics. Titles are placeholders until the library is added."><Cards items={books} /></Section>
)

export const Videos = () => (
  <Section title="Videos" note="Previews only. Videos will be added soon."><Cards items={videos} /></Section>
)

export const About = () => (
  <Section title="About Us">
    <p>Fitness Freak combines personal plans with game mechanics so that consistency feels rewarding. We favour sustainable habits over quick fixes.</p>
    <h3>FAQ</h3><Faq />
    <p><Link to="/contact">Need help? Contact Customer Support →</Link></p>
  </Section>
)

export function Contact() {
  const [status, setStatus] = useState({ text: '', busy: false })

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus({ text: '', busy: true })
    try {
      await post('/contact', Object.fromEntries(new FormData(form)))
      form.reset()
      setStatus({ text: 'Message sent. Thank you!', busy: false })
    } catch (err) {
      setStatus({ text: err.message, busy: false })
    }
  }

  return (
    <Section title="Contact and Support" note="Please do not include sensitive medical information.">
      <form className="form" onSubmit={submit}>
        <label>Name<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Topic<select name="topic"><option>General</option><option>Customer support</option><option>Feedback</option></select></label>
        <label>Message<textarea name="message" rows="5" required /></label>
        <button className="btn" disabled={status.busy}>{status.busy ? 'Sending…' : 'Send message'}</button>
        <p role="status">{status.text}</p>
      </form>
    </Section>
  )
}

export const Policy = ({ title }) => (
  <Section title={title}>
    <p>This policy is being drafted and must be reviewed before launch.</p>
    {title === 'Health Disclaimer' && <p>Content and calculators are educational and do not replace professional medical advice.</p>}
  </Section>
)

export const NotFound = () => (
  <Section title="Page not found"><Link to="/" className="btn">Go home</Link></Section>
)
