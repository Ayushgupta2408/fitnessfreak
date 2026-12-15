import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { post } from './api.js'
import { Section } from './Pages.jsx'

export default function Auth({ mode }) {
  const signup = mode === 'signup'
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    const body = Object.fromEntries(new FormData(e.currentTarget))
    setError(''); setBusy(true)
    try {
      await post(`/auth/${mode}`, body)
      navigate('/') // change to /dashboard when it exists
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Section title={signup ? 'Start Your Journey' : 'Welcome back'}>
      <form className="form" onSubmit={submit}>
        {signup && <label>Name<input name="name" autoComplete="name" required /></label>}
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" required minLength={signup ? 8 : undefined}
          autoComplete={signup ? 'new-password' : 'current-password'} /></label>
        {signup && <label className="check"><input type="checkbox" name="consent" required />
          <span>I accept the <Link to="/terms">Terms</Link> and <Link to="/privacy">Privacy Policy</Link></span></label>}
        <button className="btn" disabled={busy}>{busy ? 'Please wait…' : signup ? 'Sign Up' : 'Login'}</button>
        <p role="alert" className="error">{error}</p>
        <p>{signup ? <>Have an account? <Link to="/login">Login</Link></> : <>New here? <Link to="/signup">Sign up</Link></>}</p>
      </form>
    </Section>
  )
}
