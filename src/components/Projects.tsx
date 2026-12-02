import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolio'
import SectionLabel from './ui/SectionLabel'
import WordsPullUpMultiStyle from './ui/WordsPullUpMultiStyle'

const SLIDE_MS = 3500
const N = projects.length
const ease = [0.16, 1, 0.3, 1] as const

// Shortest signed distance from the active card, so the deck wraps around.
const offsetOf = (i: number, active: number) => {
  let d = (i - active + N) % N
  if (d > N / 2) d -= N
  return d
}

// 3D "app switcher" pose for a card `d` steps away from the centre.
const pose = (d: number) => ({
  x: `${d * 72}%`,
  scale: d === 0 ? 1 : 0.8,
  rotateY: Math.max(-35, Math.min(35, -d * 22)),
  opacity: Math.abs(d) > 1 ? 0.35 : d === 0 ? 1 : 0.6,
})

export default function Projects() {
  const [active, setActive] = useState(0)
  const [slide, setSlide] = useState(0)
  const [hover, setHover] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const inView = useInView(stageRef, { amount: 0.5 })
  const reduceMotion = useReducedMotion()
  const playing = inView && !hover && !reduceMotion

  const project = projects[active]
  const chipsRef = useRef<HTMLDivElement>(null)

  // Keep the active chip visible in the horizontally scrolling index
  // (scrolls only that row, never the page).
  useEffect(() => {
    const row = chipsRef.current
    const chip = row?.children[active] as HTMLElement | undefined
    if (row && chip) {
      row.scrollTo({
        left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2,
        behavior: 'smooth',
      })
    }
  }, [active])

  const goTo = (i: number) => {
    setActive((i + N) % N)
    setSlide(0)
  }

  // Story bar finished: next screenshot, or next project after the last one.
  const nextSlide = () => {
    if (slide < project.images.length - 1) setSlide(slide + 1)
    else goTo(active + 1)
  }

  return (
    <section id="projects" className="relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel>Featured Projects</SectionLabel>

        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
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
      </div>

      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* stage */}
        <motion.div
          ref={stageRef}
          onPanEnd={(_, info) => {
            if (info.offset.x < -60) goTo(active + 1)
            else if (info.offset.x > 60) goTo(active - 1)
          }}
          style={{ touchAction: 'pan-y', perspective: 1800 }}
          className="relative mx-auto aspect-[16/10] w-[min(760px,84vw)] cursor-grab select-none active:cursor-grabbing"
        >
          <AnimatePresence initial={false}>
            {projects.map((p, i) => {
              const d = offsetOf(i, active)
              if (Math.abs(d) > 2) return null
              const isActive = d === 0
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  aria-label={isActive ? p.title : `Show ${p.title}`}
                  tabIndex={isActive ? -1 : 0}
                  onClick={() => !isActive && goTo(i)}
                  initial={{ ...pose(d), opacity: 0 }}
                  animate={pose(d)}
                  exit={{ ...pose(d), opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 30 }}
                  style={{ zIndex: 10 - Math.abs(d) }}
                  className={`absolute inset-0 overflow-hidden rounded-3xl border border-black/10 bg-card-2 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)] ${
                    isActive ? 'cursor-[inherit]' : 'cursor-pointer'
                  }`}
                >
                  {(isActive ? p.images : p.images.slice(0, 1)).map((src, s) => (
                    <motion.img
                      key={src}
                      src={src}
                      alt={`${p.title} screenshot ${s + 1}`}
                      draggable={false}
                      initial={false}
                      animate={{ opacity: !isActive || slide === s ? 1 : 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  ))}
                </motion.button>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* story progress for the active project's screenshots */}
        <div className="mx-auto mt-5 flex w-[min(760px,84vw)] gap-1.5">
          {project.images.map((src, s) => (
            <button
              key={`${project.id}-${src}`}
              type="button"
              aria-label={`Screenshot ${s + 1}`}
              onClick={() => setSlide(s)}
              className="h-1 flex-1 overflow-hidden rounded-full bg-black/10"
            >
              {s < slide && <span className="block h-full w-full bg-primary" />}
              {s === slide && (
                <span
                  key={`${active}-${slide}`}
                  onAnimationEnd={nextSlide}
                  className="story-fill block h-full w-full bg-primary"
                  style={{
                    animationDuration: `${SLIDE_MS}ms`,
                    animationPlayState: playing ? 'running' : 'paused',
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* active project info */}
      <div className="mx-auto mt-8 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease }}
              className="grid gap-4 lg:grid-cols-[1fr_1.3fr] lg:gap-12"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-serif-italic text-4xl text-gray-300">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-black/10 bg-card px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-cream">
                    {project.category}
                  </span>
                </div>
                <h3 className="mt-2 text-3xl font-bold tracking-tight text-cream sm:text-4xl">
                  {project.title}
                </h3>
              </div>

              <div>
                <p className="text-base leading-relaxed text-gray-500">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-black/10 bg-card px-3 py-1 text-xs font-medium text-gray-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-3 lg:flex-col lg:items-end">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-transform duration-300 hover:scale-105"
              >
                Play Store
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </a>
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Previous project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 transition-colors hover:bg-primary hover:text-white"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Next project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 transition-colors hover:bg-primary hover:text-white"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* project index — shows how many are left to see */}
        <div
          ref={chipsRef}
          className="relative mt-8 flex gap-2 overflow-x-auto border-t border-black/10 pb-1 pt-5 [scrollbar-width:none]">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(i)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors duration-300 ${
                i === active
                  ? 'border-primary bg-primary text-white'
                  : 'border-black/10 text-gray-500 hover:border-primary/40 hover:text-cream'
              }`}
            >
              <span className="mr-1.5 font-serif-italic font-normal opacity-60">
                {p.number}
              </span>
              {p.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
