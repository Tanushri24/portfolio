import Section from '../components/Section'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-5 md:grid-cols-3">
        {education.map(([d, s, y]) => (
          <div key={d} className="card">
            <h3 className="font-semibold">{d}</h3>
            <p className="my-3">{s}</p>
            <p className="font-bold text-blue">{y}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
