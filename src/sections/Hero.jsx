import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import SocialLinks from '../components/SocialLinks'
import { me } from '../data/portfolio'

export default function Hero() {
  return (
    <div
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-white via-mist to-lav/50 px-6 pb-20 pt-32 md:pt-40"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.4fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-bold leading-tight md:text-7xl">{me.name}</h1>
          <p className="mt-4 font-display text-lg text-blue">{me.title.join(' | ')}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            I have 3 years of development experience building responsive, user-friendly
            web applications with React.js, Next.js and JavaScript, from reusable
            interfaces to the APIs behind them.
          </p>
          <div className="my-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn primary">
              View My Work
            </a>
            <a href={me.resume} download className="btn ghost">
              <Download size={18} />
              Download Resume
            </a>
          </div>
          <SocialLinks />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto w-full max-w-sm rounded-[2.5rem] border border-white bg-white/50 p-4 shadow-2xl shadow-navy/10 backdrop-blur-xl"
        >
          <div
            role="img"
            aria-label="Tanushri Mishra monogram"
            className="grid aspect-square place-items-center rounded-[2rem] bg-gradient-to-br from-navy via-blue to-lav font-display text-8xl font-semibold text-white"
          >
            TM
          </div>
          <p className="p-4 text-center text-navy">
            <b>React Js Developer</b>
            <br />
            Techera Business Solutions, Indore
          </p>
        </motion.div>
      </div>
    </div>
  )
}
