import Section from '../components/Section'
import { reasons } from '../data/portfolio'

export default function WhyHireMe() {
  return (
    <Section id="why" title="Why hire me?" tint>
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map(([t, d]) => (
          <div key={t} className="border-t-2 border-lav pt-4">
            <h3 className="mb-2 font-semibold">{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
