import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('home')
    if (!hero) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting)
      },
      {
        threshold: 0.08,
        rootMargin: '-72px 0px 0px 0px',
      },
    )

    observer.observe(hero)

    return () => observer.disconnect()
  }, [])

  const goHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="fixed bottom-8 right-8 z-[75] grid h-14 w-14 place-items-center overflow-hidden rounded-full border border-[color:color-mix(in_srgb,var(--text-primary)_14%,transparent)] bg-[#06b6d4] text-[#0f172a] shadow-[0_16px_38px_rgba(6,182,212,0.28),0_0_28px_rgba(6,182,212,0.22)] outline-none hover:bg-[#22d3ee] hover:shadow-[0_20px_48px_rgba(6,182,212,0.34),0_0_38px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-[var(--accent-hover)] focus-visible:outline-offset-4 max-md:bottom-5 max-md:right-5 max-md:h-12 max-md:w-12 md:max-lg:bottom-6 md:max-lg:right-6"
          onClick={goHome}
          aria-label="Back to Home"
          initial={{ opacity: 0, scale: 0.72, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.72, y: 18 }}
          whileHover={{ y: -4, scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="absolute inset-0 scale-0 rounded-full bg-[radial-gradient(circle,rgba(248,250,252,0.45),transparent_62%)] opacity-0 active:animate-[ripple_420ms_ease-out]" aria-hidden="true" />
          <ArrowUp className="relative z-10" size={22} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default BackToTopButton
