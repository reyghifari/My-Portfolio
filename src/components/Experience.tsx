import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { experiences } from '../data/portfolio'
import SectionLabel from './ui/SectionLabel'
import WordsPullUpMultiStyle from './ui/WordsPullUpMultiStyle'

const ease = [0.16, 1, 0.3, 1] as const

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  // The timeline line fills in as you scroll through it.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.75', 'end 0.6'],
  })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="relative px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionLabel>Experience</SectionLabel>

        <WordsPullUpMultiStyle
          className="mb-12 text-4xl font-bold leading-[1.05] tracking-tightest text-cream sm:text-6xl"
          words={[
            { text: 'A' },
            { text: 'track' },
            {
              text: 'record',
              className: 'font-serif-italic font-normal text-primary',
            },
            { text: 'of' },
            { text: 'delivery' },
          ]}
        />

        <div ref={ref} className="relative">
          {/* track + animated fill */}
          <div className="absolute left-[7px] top-0 h-full w-px bg-black/10 md:left-[calc(50%-0.5px)]" />
          <motion.div
            style={{ scaleY: fill }}
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-primary md:left-[calc(50%-0.5px)]"
          />

          <div className="flex flex-col gap-6 md:gap-0">
            {experiences.map((exp, i) => {
              const left = i % 2 === 0
              const current = i === 0
              return (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className={`relative md:grid md:grid-cols-2 md:gap-16 ${i > 0 ? 'md:-mt-16' : ''}`}
                >
                  {/* dot */}
                  <span className="absolute left-0 top-7 z-10 md:left-[calc(50%-7.5px)]">
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: '-15% 0px' }}
                      transition={{ duration: 0.4, delay: 0.15, ease }}
                      className={`relative flex h-[15px] w-[15px] rounded-full border-2 border-primary ${
                        current ? 'bg-primary' : 'bg-ink'
                      }`}
                    >
                      {current && (
                        <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-40" />
                      )}
                    </motion.span>
                  </span>

                  <motion.div
                    initial={{ opacity: 0, x: left ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-15% 0px' }}
                    transition={{ duration: 0.7, ease }}
                    whileHover={{ y: -4 }}
                    className={`group ml-8 rounded-2xl border p-5 transition-colors duration-500 md:ml-0 sm:p-6 ${
                      left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
                    } ${
                      current
                        ? 'border-primary/30 bg-card-2'
                        : 'border-black/5 bg-card hover:border-primary/30'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 ${left ? 'md:justify-end' : ''}`}
                    >
                      {current && (
                        <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                          Current
                        </span>
                      )}
                      <span className="font-serif-italic text-base text-gray-500">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-cream">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-base font-medium text-gray-600">
                      {exp.company}
                    </p>
                    <div
                      className={`mt-4 flex flex-wrap gap-2 ${left ? 'md:justify-end' : ''}`}
                    >
                      {exp.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-black/10 bg-ink px-3 py-1 text-xs text-gray-500 transition-colors duration-300 group-hover:border-primary/30"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
