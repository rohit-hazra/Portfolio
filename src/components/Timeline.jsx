import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

function TimelineItem({ item, index }) {
  const itemRef = useRef(null)
  const isInView = useInView(itemRef, { amount: 0.38 })
  const shouldReduceMotion = useReducedMotion()
  const Icon = item.icon
  const isActive = shouldReduceMotion || isInView

  return (
    <motion.article
      ref={itemRef}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.42, y: 14 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.42, delay: isActive ? index * 0.04 : 0, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid min-w-0 grid-cols-[2.75rem_minmax(0,1fr)] gap-4 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:gap-5"
    >
      <div className="relative z-10 flex justify-center pt-5">
        <motion.div
          animate={{ scale: isActive ? 1 : 0.86 }}
          transition={{ type: 'spring', stiffness: 330, damping: 24, mass: 0.7 }}
          className={`grid h-10 w-10 place-items-center rounded-full border transition-[background-color,border-color,color,box-shadow] duration-300 ${isActive
            ? 'border-[color:color-mix(in_srgb,var(--accent)_58%,var(--border))] bg-[color:color-mix(in_srgb,var(--accent)_18%,var(--glass))] text-[var(--accent-hover)] shadow-[0_0_0_5px_color-mix(in_srgb,var(--accent)_8%,transparent),0_0_22px_color-mix(in_srgb,var(--accent)_26%,transparent)]'
            : 'border-[var(--border)] bg-[var(--background-secondary)] text-[var(--text-muted)]'
          }`}
        >
          <Icon size={18} strokeWidth={2} aria-hidden="true" />
        </motion.div>
      </div>

      <div className={`min-w-0 rounded-2xl border p-5 backdrop-blur-xl transition-[border-color,box-shadow,background-color] duration-300 sm:p-6 ${isActive
        ? 'border-[color:color-mix(in_srgb,var(--accent)_26%,var(--border))] bg-[color:color-mix(in_srgb,var(--background-secondary)_76%,var(--glass))] shadow-[0_16px_42px_var(--shadow)]'
        : 'border-[var(--border)] bg-[var(--glass)]'
      }`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--accent)]">{item.meta}</p>
            <h3 className="mt-1 text-xl font-semibold leading-snug text-[var(--text-primary)] sm:text-2xl">{item.title}</h3>
          </div>
          <span className="w-fit shrink-0 rounded-full border border-[var(--border)] bg-[var(--glass)] px-3 py-1 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] [font-family:var(--font-mono)]">
            {item.period}
          </span>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-[var(--text-secondary)] sm:text-[0.95rem]">{item.copy}</p>
        {item.responsibilities && (
          <ul className="mt-5 grid gap-2 text-sm leading-6 text-[var(--text-secondary)]">
            {item.responsibilities.map((responsibility) => (
              <li key={responsibility} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-hover)]" />
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  )
}

function Timeline({ items, variant = 'work' }) {
  const timelineRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 40%'] })
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={timelineRef} className="relative mt-10 space-y-5" data-variant={variant}>
      <div className="absolute bottom-5 left-[1.35rem] top-5 w-px bg-[var(--border)] sm:left-[1.6rem]" aria-hidden="true" />
      <motion.div
        className="absolute bottom-5 left-[1.35rem] top-5 w-px origin-top bg-[var(--accent)] shadow-[0_0_10px_color-mix(in_srgb,var(--accent)_68%,transparent)] sm:left-[1.6rem]"
        style={{ scaleY: shouldReduceMotion ? 1 : progress }}
        aria-hidden="true"
      />
      {items.map((item, index) => <TimelineItem key={`${item.title}-${item.period}`} item={item} index={index} />)}
    </div>
  )
}

export default Timeline
