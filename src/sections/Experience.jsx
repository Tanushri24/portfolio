import Section from '../components/Section'
import Chips from '../components/Chips'
import { jobs } from '../data/portfolio'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="border-l-2 border-lav">
        {jobs.map((j) => (
          <li key={j.at} className="relative pb-12 pl-8 last:pb-0">
            <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-blue bg-white" />
            <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="text-xl font-semibold">{j.role}</h3>
                <p className="font-bold text-blue">{j.at}</p>
                <p>{j.when}</p>
              </div>
              <div>
                <ul className="mb-4 list-disc space-y-2 pl-5">
                  {j.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <Chips list={j.tech} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
