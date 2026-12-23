import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import Chips from './Chips'
import ProjectPreview from './ProjectPreview'

const ext = { target: '_blank', rel: 'noreferrer' }

export default function ProjectCard({ project: p }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="card group flex flex-col overflow-hidden !p-0"
    >
      <ProjectPreview image={p.image} name={p.name} />
      <div className="flex flex-1 flex-col gap-4 p-7">
        <h3 className="text-xl font-semibold">{p.name}</h3>
        <p>{p.text}</p>
        <ul className="space-y-1">
          {p.features.map((f) => (
            <li key={f} className="flex gap-2">
              <Check size={18} className="mt-1 text-blue" />
              {f}
            </li>
          ))}
        </ul>
        <Chips list={p.tech} />
        {p.url && (
          <a href={p.url} {...ext} className="btn primary mt-auto self-start">
            Visit live site
            <ArrowUpRight size={18} />
          </a>
        )}
      </div>
    </motion.article>
  )
}
