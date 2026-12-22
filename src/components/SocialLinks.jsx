import { Github, Linkedin, Mail } from 'lucide-react'
import { me } from '../data/portfolio'

const ext = { target: '_blank', rel: 'noreferrer' }

export default function SocialLinks() {
  return (
    <div className="flex gap-3">
      {[
        [Linkedin, me.linkedin, 'LinkedIn'],
        [Github, me.github, 'GitHub'],
        [Mail, 'mailto:' + me.email, 'Email'],
      ].map(([I, h, l]) => (
        <a
          key={l}
          href={h}
          aria-label={l}
          {...ext}
          className="rounded-full border border-navy/15 bg-white p-3 text-navy transition hover:bg-navy hover:text-white"
        >
          <I size={20} />
        </a>
      ))}
    </div>
  )
}
