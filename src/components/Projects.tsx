import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../data/portfolio'
import SectionLabel from './ui/SectionLabel'
import WordsPullUpMultiStyle from './ui/WordsPullUpMultiStyle'

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reversed = index % 2 === 1
  const reduceMotion = useReducedMotion()
  const count = project.images.length

  // Auto-advance; keyed on `active` so a manual pick restarts the timer.
  useEffect(() => {
    if (paused || reduceMotion || count < 2) return
    const t = setTimeout(() => setActive((a) => (a + 1) % count), 4500)
    return () => clearTimeout(t)
  }, [active, paused, count, reduceMotion])

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      {/* Visual */}
      <div
        className={reversed ? 'lg:order-2' : ''}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Tilts up flat as it scrolls in, like a phone being picked up. */}
        <motion.div
          initial={{ opacity: 0, rotateX: 22, scale: 0.92, y: 40 }}
          whileInView={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -6 }}
          style={{ transformPerspective: 1200 }}
          className="overflow-hidden rounded-3xl border border-black/10 bg-card-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)]"
        >
          {/* All images share one grid cell, so the frame grows to the tallest
              image and nothing is cropped. */}
          <div className="grid items-center">
            {project.images.map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                loading="lazy"
                animate={{ opacity: active === i ? 1 : 0 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="h-auto w-full [grid-area:1/1]"
              />
            ))}
          </div>

          {/* thumbnail strip */}
          <div className="flex gap-2.5 border-t border-black/5 p-4">
            {project.images.map((src, i) => (
              <button
                key={src}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-label={`View screenshot ${i + 1}`}
                className={`h-11 w-16 overflow-hidden rounded-lg border transition-all duration-300 ${
                  active === i
                    ? 'border-primary opacity-100'
                    : 'border-black/20 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Info */}
      <div className={reversed ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-4">
          <span className="font-serif-italic text-6xl text-gray-300 lg:text-7xl">
            {project.number}
          </span>
          <span className="rounded-full border border-black/10 bg-card px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cream">
            {project.category}
          </span>
        </div>
        <h3 className="mt-4 text-3xl font-bold tracking-tight text-cream sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-400">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap gap-2.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-black/10 bg-card px-4 py-1.5 text-xs font-medium text-gray-600"
            >
              {t}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary"
          >
            View on Play Store
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 transition-all duration-300 group-hover:bg-primary group-hover:text-white">
              <ArrowUpRight size={16} />
            </span>
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Featured Projects</SectionLabel>

        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <WordsPullUpMultiStyle
            className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tightest text-cream sm:text-6xl"
            words={[
              { text: 'Selected' },
              {
                text: 'work',
                className: 'font-serif-italic font-normal text-primary',
              },
              { text: 'shipped' },
              { text: 'to' },
              { text: 'production' },
            ]}
          />
          <p className="max-w-sm text-gray-400">
            Real apps used by thousands across fintech, banking, health, and
            lifestyle.
          </p>
        </div>

        <div className="flex flex-col gap-16 lg:gap-20">
          {projects.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
