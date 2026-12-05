import { motion } from 'framer-motion'

function GlassCard({ children, className = '' }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-gradient)] text-[var(--text-primary)] shadow-[0_24px_70px_var(--shadow)] backdrop-blur-xl before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--accent)_70%,white),transparent)] ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default GlassCard
