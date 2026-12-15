import { Routes, Route } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './Home.jsx'
import Tools from './Tools.jsx'
import Auth from './Auth.jsx'
import { Transformation, Books, Videos, About, Contact, Policy, NotFound } from './Pages.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tools" element={<Tools />} />
        <Route path="transformation" element={<Transformation />} />
        <Route path="books" element={<Books />} />
        <Route path="videos" element={<Videos />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Auth key="login" mode="login" />} />
        <Route path="signup" element={<Auth key="signup" mode="signup" />} />
        <Route path="privacy" element={<Policy title="Privacy Policy" />} />
        <Route path="terms" element={<Policy title="Terms of Use" />} />
        <Route path="disclaimer" element={<Policy title="Health Disclaimer" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
