import { me } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="bg-navy px-6 pb-8 text-center text-sm text-white/60">
      {me.name}, {new Date().getFullYear()}
    </footer>
  )
}
