import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import { Camera, Flashlight, Lock, LockOpen } from 'lucide-react'

/**
 * Opening lock screen: the phone wakes up and the visitor must swipe up to
 * unlock it, then we zoom through the screen into the site. Enter/Space is
 * kept only so keyboard users aren't locked out.
 */
type Phase = 'locked' | 'unlocking' | 'zoom'

const ease = [0.16, 1, 0.3, 1] as const
const W = 210
const H = 440

export default function Intro({
  onReveal,
  onDone,
}: {
  onReveal: () => void
  onDone: () => void
}) {
  const [phase, setPhase] = useState<Phase>('locked')
  const [screenOn, setScreenOn] = useState(false)
  const [now] = useState(() => new Date())
  const time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  const date = now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })

  const lockScreen = useAnimationControls()
  const [nudged, setNudged] = useState(0)

  const locked = useRef(true)

  const unlock = useCallback(() => {
    locked.current = false
    setPhase((p) => (p === 'locked' ? 'unlocking' : p))
  }, [])

  // A tap or scroll doesn't unlock — it bounces the lock screen to hint "swipe up".
  const nudge = useCallback(() => {
    if (!locked.current) return
    setNudged((n) => n + 1)
    lockScreen.start({ y: [0, -36, 0], transition: { duration: 0.55, ease: 'easeOut' } })
  }, [lockScreen])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const wake = setTimeout(() => setScreenOn(true), 650)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        unlock()
      }
    }
    let lastWheel = 0
    const onWheel = () => {
      if (Date.now() - lastWheel > 800) nudge()
      lastWheel = Date.now()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: true })
    return () => {
      clearTimeout(wake)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
      document.body.style.overflow = ''
    }
  }, [unlock, nudge])

  useEffect(() => {
    if (phase === 'unlocking') {
      lockScreen.start({
        y: '-105%',
        transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] },
      })
      const t = setTimeout(() => setPhase('zoom'), 650)
      return () => clearTimeout(t)
    }
    if (phase === 'zoom') {
      document.body.style.overflow = ''
      onReveal()
    }
  }, [phase])

  const unlocked = phase !== 'locked'
  const zooming = phase === 'zoom'
  // Enough scale for the screen to cover the viewport.
  const zoomScale = Math.max(window.innerWidth / W, window.innerHeight / H) * 1.5

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      animate={{ opacity: zooming ? 0 : 1 }}
      transition={{ duration: 0.45, delay: zooming ? 0.4 : 0 }}
      onAnimationComplete={() => zooming && onDone()}
      role="dialog"
      aria-label="Swipe up on the phone to unlock the portfolio, or press Enter"
    >
      {/* floor shadow */}
      <motion.div
        className="absolute h-6 rounded-[50%] bg-black/15 blur-xl"
        style={{ width: W * 0.9, top: `calc(50% + ${H / 2 + 24}px)` }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: zooming ? 0 : 1, scale: 1 }}
        transition={{ duration: 0.7, ease }}
      />

      <motion.div
        style={{ width: W, height: H }}
        className="relative rounded-[2.6rem] bg-[#111] p-[7px] shadow-2xl"
        initial={{ y: 80, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: zooming ? zoomScale : 1 }}
        transition={
          zooming
            ? { duration: 0.85, ease: [0.7, 0, 0.84, 0] }
            : { duration: 0.7, ease }
        }
      >
        <div className="relative h-full w-full overflow-hidden rounded-[2.15rem] bg-ink">
          {/* home screen behind the lock screen */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className="text-5xl font-bold tracking-tightest text-cream"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={unlocked ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.15, ease }}
            >
              Raihan
              <span className="align-top font-serif-italic text-2xl">*</span>
            </motion.span>
          </div>

          {/* lock screen — drag it up to unlock */}
          <motion.div
            drag={unlocked ? false : 'y'}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.9, bottom: 0.05 }}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              // A real swipe: far enough, or a fast flick that still travels a bit.
              const dy = info.offset.y
              if (dy < -90 || (dy < -40 && info.velocity.y < -500)) unlock()
            }}
            onTap={nudge}
            animate={lockScreen}
            className="absolute inset-0 flex cursor-grab touch-none flex-col bg-gradient-to-b from-[#2b2b2b] via-[#1b1b1b] to-[#0d0d0d] text-white active:cursor-grabbing"
          >
            {/* status bar + dynamic island */}
            <div className="flex items-center justify-between px-6 pt-3 text-[10px] font-bold">
              <span>{time}</span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-3 rounded-sm bg-white" />
                <span className="h-2 w-4 rounded-sm border border-white" />
              </span>
            </div>
            <span className="absolute left-1/2 top-2 h-6 w-20 -translate-x-1/2 rounded-full bg-black" />

            <motion.div
              className="flex flex-1 flex-col items-center"
              initial={{ opacity: 0, y: 10 }}
              animate={screenOn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease }}
            >
              <motion.span
                className="mt-5"
                animate={unlocked ? { scale: [1, 1.25, 1] } : {}}
                transition={{ duration: 0.4 }}
              >
                {unlocked ? <LockOpen size={16} /> : <Lock size={16} />}
              </motion.span>
              <span className="mt-2 text-[11px] font-medium text-white/70">{date}</span>
              <span className="text-[56px] font-bold leading-none tracking-tight">{time}</span>

              {/* notification */}
              <motion.div
                className="mx-3 mt-6 w-[calc(100%-1.5rem)] rounded-2xl bg-white/10 p-3 backdrop-blur-md"
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={screenOn ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.5, ease }}
              >
                <div className="flex items-center gap-2 text-[9px] uppercase tracking-wider text-white/60">
                  <span className="flex h-4 w-4 items-center justify-center rounded-md bg-white font-serif-italic text-[9px] normal-case text-black">
                    R
                  </span>
                  Portfolio
                  <span className="ml-auto normal-case tracking-normal">now</span>
                </div>
                <p className="mt-1.5 text-[11px] font-bold leading-snug">Raihan Ghifari</p>
                <p className="text-[10px] leading-snug text-white/70">
                  Mobile Engineer · Android & iOS. Unlock to see my work.
                </p>
              </motion.div>

              {/* bottom: shortcuts + hint + home indicator */}
              <div className="mt-auto w-full px-5 pb-2">
                <div className="flex justify-between">
                  {[Flashlight, Camera].map((Icon, i) => (
                    <span
                      key={i}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md"
                    >
                      <Icon size={14} />
                    </span>
                  ))}
                </div>
                <motion.p
                  className="mt-3 text-center text-[10px] font-medium text-white/70"
                  animate={unlocked ? {} : { y: [0, -4, 0], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  Swipe up to unlock
                </motion.p>
                <span className="mx-auto mt-2 block h-1 w-24 rounded-full bg-white/80" />
              </div>
            </motion.div>
          </motion.div>

          {/* screen off → wakes up */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-black"
            animate={{ opacity: screenOn ? 0 : 1 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>

      <motion.span
        className="absolute bottom-8 px-6 text-center text-xs uppercase tracking-[0.3em] text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: unlocked ? 0 : 1 }}
        transition={{ delay: unlocked ? 0 : 1.2 }}
      >
        {nudged > 0 ? 'Drag the screen up ↑' : 'Swipe up to unlock'}
      </motion.span>
    </motion.div>
  )
}
