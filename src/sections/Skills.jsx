import { Code2, Palette, Server, Layers, Wrench, Sparkles } from 'lucide-react'
import Section from '../components/Section'
import Chips from '../components/Chips'
import { skills } from '../data/portfolio'

const icons = { Code2, Palette, Server, Layers, Wrench, Sparkles }

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" tint>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(([i, t, l]) => {
          const I = icons[i]
          return (
            <div key={t} className="card">
              <I className="mb-4 text-blue" />
              <h3 className="mb-4 font-semibold">{t}</h3>
              <Chips list={l} />
            </div>
          )
        })}
      </div>
    </Section>
  )
}
