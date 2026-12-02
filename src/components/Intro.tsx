import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Opening sequence: a cased phone rises in, the case slides off, the phone
 * flips to its screen, boots, then zooms through the screen into the site.
 */
const order = ['case', 'uncase', 'flip', 'boot', 'zoom'] as const
type Phase = (typeof order)[number]

const schedule: [Phase, number][] = [
  ['uncase', 750],
  ['flip', 1250],
  ['boot', 1950],
  ['zoom', 2900],
]

const ease = [0.16, 1, 0.3, 1] as const
const W = 210
const H = 440

function CameraModule() {
  return (
    <div className="absolute left-4 top-4 grid h-[76px] w-[76px] grid-cols-2 gap-1.5 rounded-[1.4rem] bg-[#262626] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="rounded-full bg-[#0b0b0b] shadow-[inset_0_0_0_3px_#333,inset_0_0_0_6px_#111]"
        />
      ))}
      <span className="m-auto h-2.5 w-2.5 rounded-full bg-[#f5e9c8]/80" />
    </div>
  )
}

export default function Intro({
  onReveal,
  onDone,
}: {
  onReveal: () => void
  onDone: () => void
}) {
  const [phase, setPhase] = useState<Phase>('case')
  const at = (p: Phase) => order.indexOf(phase) >= order.indexOf(p)
  const advance = (p: Phase) =>
    setPhase((cur) => (order.indexOf(p) > order.indexOf(cur) ? p : cur))

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const timers = schedule.map(([p, t]) => setTimeout(() => advance(p), t))
    return () => {
      timers.forEach(clearTimeout)
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (phase !== 'zoom') return
    document.body.style.overflow = ''
    onReveal()
  }, [phase])

  // Enough scale for the screen to cover the viewport.
  const zoomScale = Math.max(window.innerWidth / W, window.innerHeight / H) * 1.5

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-ink"
      animate={{ opacity: at('zoom') ? 0 : 1 }}
      transition={{ duration: 0.45, delay: at('zoom') ? 0.4 : 0 }}
      onAnimationComplete={() => at('zoom') && onDone()}
      onClick={() => advance('zoom')}
      role="presentation"
    >
      {/* floor shadow */}
      <motion.div
        className="absolute h-6 rounded-[50%] bg-black/15 blur-xl"
        style={{ width: W * 0.9, top: `calc(50% + ${H / 2 + 24}px)` }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: at('zoom') ? 0 : 1, scale: 1 }}
        transition={{ duration: 0.7, ease }}
      />

      <motion.div
        style={{ width: W, height: H, perspective: 1400 }}
        className="relative"
        initial={{ y: 80, opacity: 0, scale: 0.9 }}
        animate={
          at('zoom')
            ? { y: 0, opacity: 1, scale: zoomScale }
            : { y: 0, opacity: 1, scale: 1 }
        }
        transition={
          at('zoom')
            ? { duration: 0.85, ease: [0.7, 0, 0.84, 0] }
            : { duration: 0.7, ease }
        }
      >
        {/* flipper */}
        <motion.div
          className="relative h-full w-full [transform-style:preserve-3d]"
          animate={{ rotateY: at('flip') ? 180 : 0 }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        >
          {/* back */}
          <div className="absolute inset-0 rounded-[2.6rem] bg-gradient-to-br from-[#2a2a2a] via-[#1a1a1a] to-[#0f0f0f] shadow-2xl [backface-visibility:hidden]">
            <CameraModule />
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-serif-italic text-3xl text-white/40">
              KMRG.
            </span>
          </div>

          {/* front */}
          <div className="absolute inset-0 rounded-[2.6rem] bg-[#111] p-[7px] shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="relative h-full w-full overflow-hidden rounded-[2.15rem] bg-ink">
              <div className="flex items-center justify-between px-6 pt-3 text-[10px] font-bold text-cream">
                <span>9:41</span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-3 rounded-sm bg-cream" />
                  <span className="h-2 w-4 rounded-sm border border-cream" />
                </span>
              </div>
              <span className="absolute left-1/2 top-2 h-6 w-20 -translate-x-1/2 rounded-full bg-[#111]" />

              {/* boot content */}
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={at('boot') ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, ease }}
              >
                <span className="text-5xl font-bold tracking-tightest text-cream">
                  Raihan
                  <span className="align-top font-serif-italic text-2xl">*</span>
                </span>
                <span className="mt-2 text-[11px] uppercase tracking-[0.25em] text-gray-500">
                  Mobile Engineer
                </span>
              </motion.div>

              <div className="absolute bottom-10 left-1/2 h-1 w-24 -translate-x-1/2 overflow-hidden rounded-full bg-black/10">
                <motion.div
                  className="h-full origin-left bg-cream"
                  initial={{ scaleX: 0 }}
                  animate={at('boot') ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.85, ease: 'easeInOut' }}
                />
              </div>

              {/* screen off → on */}
              <motion.div
                className="pointer-events-none absolute inset-0 bg-[#0b0b0b]"
                animate={{ opacity: at('boot') ? 0 : 1 }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        </motion.div>

        {/* case */}
        <motion.div
          className="absolute -inset-[9px] z-10 rounded-[3.1rem] bg-gradient-to-br from-[#efede6] to-[#cdc9bd] shadow-[inset_0_2px_6px_rgba(255,255,255,0.7),0_20px_40px_rgba(0,0,0,0.15)]"
          animate={
            at('uncase')
              ? { y: '120%', opacity: 0, rotate: 6 }
              : { y: 0, opacity: 1, rotate: 0 }
          }
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="absolute left-[9px] top-[9px] h-[92px] w-[92px] rounded-[1.6rem] bg-[#1a1a1a]">
            <CameraModule />
          </div>
          <span className="absolute inset-x-0 bottom-12 text-center text-[10px] font-bold uppercase tracking-[0.35em] text-black/30">
            Raihan
          </span>
        </motion.div>
      </motion.div>

      <motion.span
        className="absolute bottom-8 text-xs uppercase tracking-[0.3em] text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: at('zoom') ? 0 : 1 }}
        transition={{ delay: 0.6 }}
      >
        Tap to skip
      </motion.span>
    </motion.div>
  )
}
