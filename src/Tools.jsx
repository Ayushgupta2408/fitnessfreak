import { useState } from 'react'
import { Section } from './Pages.jsx'

const num = (label, name, min, max) => ({ label, name, min, max })
const age = num('Age (18+)', 'age', 18, 90)
const weight = num('Weight (kg)', 'weight', 30, 250)
const height = num('Height (cm)', 'height', 120, 230)

const tools = [
  {
    title: 'BMI (adults)', fields: [age, weight, height],
    limit: 'Does not distinguish muscle from fat. Not for children or pregnancy.',
    calc: v => {
      const bmi = v.weight / (v.height / 100) ** 2
      // WHO international cut-offs; some Asian guidelines use lower ones
      const band = bmi < 18.5 ? 'below' : bmi < 25 ? 'within' : 'above'
      return `BMI ${bmi.toFixed(1)}: ${band} the WHO reference range`
    }
  },
  {
    title: 'Calorie estimate', fields: [age, weight, height], select: true,
    limit: 'Mifflin-St Jeor estimate of maintenance energy. Real needs can differ noticeably.',
    calc: v => {
      const bmr = 10 * v.weight + 6.25 * v.height - 5 * v.age + (v.sex === 'male' ? 5 : -161)
      return `About ${Math.round(bmr * v.activity / 50) * 50} kcal/day to maintain`
    }
  },
  {
    title: 'Water intake', fields: [age, weight],
    limit: 'Rule of thumb (35 ml/kg). Heat and activity change needs. Follow medical fluid limits.',
    calc: v => `About ${(v.weight * 0.035).toFixed(1)} litres of fluid a day`
  },
  {
    title: 'Heart rate zones', fields: [age],
    limit: 'Based on 220 minus age, which can be far off for individuals.',
    calc: v => {
      const max = 220 - v.age, r = (a, b) => `${Math.round(max * a)}-${Math.round(max * b)}`
      return `Moderate ${r(0.5, 0.7)} bpm, vigorous ${r(0.7, 0.85)} bpm`
    }
  }
]

function Calculator({ tool }) {
  const [result, setResult] = useState('')

  function submit(e) {
    e.preventDefault()
    const raw = Object.fromEntries(new FormData(e.currentTarget))
    const values = Object.fromEntries(Object.entries(raw).map(([k, x]) => [k, k === 'sex' ? x : Number(x)]))
    setResult(tool.calc(values))
  }

  return (
    <form className="card form" onSubmit={submit} onChange={() => setResult('')}>
      <h3>{tool.title}</h3>
      {tool.fields.map(f => (
        <label key={f.name}>{f.label}<input type="number" step="any" required name={f.name} min={f.min} max={f.max} /></label>
      ))}
      {tool.select && <>
        <label>Sex used by formula<select name="sex"><option value="female">Female</option><option value="male">Male</option></select></label>
        <label>Activity<select name="activity">
          <option value="1.2">Mostly sitting</option><option value="1.375">Light</option>
          <option value="1.55">Moderate</option><option value="1.725">Very active</option>
        </select></label>
      </>}
      <button className="btn">Calculate</button>
      <output>{result}</output>
      <small className="muted">{tool.limit}</small>
    </form>
  )
}

export default function Tools() {
  return (
    <Section title="Fitness Tools" note="Educational estimates for adults. Not medical advice. Nothing you enter is saved.">
      <div className="grid">{tools.map(t => <Calculator key={t.title} tool={t} />)}</div>
    </Section>
  )
}
