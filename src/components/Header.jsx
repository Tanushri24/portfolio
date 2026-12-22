import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { me } from '../data/portfolio'

const nav = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']

export default function Header() {
  const [open, set] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-navy/5 bg-white/75 backdrop-blur-lg">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6 py-4"
      >
        <a href="#top" className="font-display font-bold text-navy">
          {me.name}
        </a>
        <button
          className="text-navy md:hidden"
          onClick={() => set(!open)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <ul
          className={
            (open ? 'flex' : 'hidden') +
            ' w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:gap-7 md:pt-0'
          }
        >
          {nav.map((n) => (
            <li key={n}>
              <a
                onClick={() => set(false)}
                className="text-sm font-medium hover:text-blue"
                href={'#' + n.toLowerCase()}
              >
                {n}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
