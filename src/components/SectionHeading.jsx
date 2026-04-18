import { motion } from 'framer-motion'
import { FadeUp } from '../AppRouter'

export default function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="mb-10">
      <FadeUp>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">{label}</p>
      </FadeUp>
      <FadeUp delay={0.1}>
        <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">{title}</h2>
      </FadeUp>
      <FadeUp delay={0.15}>
        <motion.div
          className="mt-4 h-[3px] w-[88px] rounded-full bg-[var(--accent)]"
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </FadeUp>
      <FadeUp delay={0.2}>
        <p className="section-subtitle mt-5 text-base">{subtitle}</p>
      </FadeUp>
    </div>
  )
}
