import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { personal } from '../data/portfolio'
import AnimatedCounter from './ui/AnimatedCounter'

const ease = [0.16, 1, 0.3, 1] as const

const lineUp = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 1, delay: 0.2, ease } },
}

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.5 + i * 0.12, ease },
  }),
}

const statement: { text: string; italic?: boolean }[] = [
  { text: 'A mobile engineer', italic: true },
  { text: 'building Android & iOS apps that blend performance, user experience, and intelligent automation.' },
]

const words = statement.flatMap((s) =>
  s.text.split(' ').map((w) => ({ text: w, italic: s.italic })),
)

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-center px-5 pb-10 pt-24 sm:px-8 sm:pt-28"
    >
      {/* availability */}
      <motion.div
        variants={fade}
        custom={0}
        initial="hidden"
        animate="show"
        className="mb-4 flex items-center gap-2.5 text-sm text-gray-500 sm:mb-6"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        Available for freelance
      </motion.div>

      {/* giant type */}
      <h1 className="font-bold leading-[0.82] tracking-tightest text-cream">
        <span className="block overflow-hidden pb-[0.04em]">
          <motion.span
            variants={lineUp}
            initial="hidden"
            animate="show"
            className="block text-[22vw] sm:text-[16vw] lg:text-[min(15rem,26vh)]"
          >
            Raihan
            <span className="align-top font-serif-italic text-[7vw] text-primary sm:text-[4vw] lg:text-[min(6rem,10vh)]">
              *
            </span>
          </motion.span>
        </span>
      </h1>

      {/* about row */}
      <div className="mt-8 grid gap-8 border-t border-black/10 pt-8 lg:mt-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16 lg:pt-10">
        <div>
          <motion.p
            variants={fade}
            custom={1}
            initial="hidden"
            animate="show"
            className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500"
          >
            {personal.name}
          </motion.p>

          {/* statement — words rise in one by one */}
          <motion.p
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.03, delayChildren: 0.7 }}
            className="mt-3 max-w-2xl text-balance text-2xl font-bold leading-[1.2] tracking-tight text-cream sm:text-3xl"
          >
            {words.map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-top">
                <motion.span
                  variants={{
                    hidden: { y: '110%' },
                    show: { y: 0, transition: { duration: 0.7, ease } },
                  }}
                  className={`inline-block ${w.italic ? 'font-serif-italic font-normal text-primary' : ''}`}
                >
                  {w.text}
                </motion.span>
              </span>
            ))}
          </motion.p>

          <motion.div
            variants={fade}
            custom={4}
            initial="hidden"
            animate="show"
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white transition-transform duration-300 hover:scale-105"
            >
              View Projects
              <ArrowDownRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 text-sm font-bold text-cream transition-colors duration-300 hover:border-primary"
            >
              Contact Me
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        {/* stats */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 lg:grid-cols-2">
          {personal.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.9 + i * 0.1, ease }}
              className="lg:rounded-2xl lg:border lg:border-black/5 lg:bg-card lg:p-5"
            >
              <div className="font-serif-italic text-3xl text-primary sm:text-4xl lg:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-[11px] leading-tight text-gray-500 sm:text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
