import { motion } from 'framer-motion'
import { achievements } from '../data/portfolio'
import SectionLabel from './ui/SectionLabel'

export default function Recognition() {
  return (
    <section id="recognition" className="relative px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Recognition & Certifications</SectionLabel>

        <div className="grid gap-4 sm:grid-cols-3">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 32, rotateX: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              style={{ transformPerspective: 1000 }}
              className="rounded-3xl border border-black/5 bg-card p-6 transition-colors duration-500 hover:border-primary/30"
            >
              <h4 className="text-base font-bold leading-snug text-cream">
                {a.title}
              </h4>
              <p className="mt-2 text-xs font-medium uppercase tracking-wide text-primary">
                {a.org}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                {a.description}
              </p>
              {a.link && (
                <a
                  href={a.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block text-sm font-bold text-primary transition-opacity hover:opacity-70"
                >
                  View Credential →
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
