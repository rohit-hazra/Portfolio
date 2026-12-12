import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/useTheme'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Work', 'projects'],
  ['Contact', 'contact'],
]

function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const current = links
        .map(([, id]) => document.getElementById(id))
        .filter(Boolean)
        .findLast((section) => section.getBoundingClientRect().top < 180)
      if (current) setActive(current.id)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const updateViewport = () => {
      setIsMobile(mediaQuery.matches)
      if (!mediaQuery.matches) setOpen(false)
    }

    updateViewport()
    mediaQuery.addEventListener('change', updateViewport)
    return () => mediaQuery.removeEventListener('change', updateViewport)
  }, [])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpen(false)
  }

  return (
    <header className="fixed left-0 right-0 top-3 z-[90] px-4 sm:top-4 sm:px-5">
      <motion.nav
        className="mx-auto flex min-w-0 max-w-[80rem] items-center justify-between rounded-full border border-[var(--border)] bg-[var(--glass-strong)] px-3 shadow-[0_18px_55px_var(--shadow)] backdrop-blur-2xl sm:px-4"
        animate={{
          width: isMobile ? '100%' : scrolled ? '75%' : '92%',
          paddingTop: scrolled && !isMobile ? 5 : 6,
          paddingBottom: scrolled && !isMobile ? 5 : 6,
        }}
        transition={{
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <button type="button" onClick={() => goTo('home')} className="relative isolate inline-grid min-w-10 place-items-center px-1 text-xl font-black tracking-[0.03em] transition-transform duration-300 before:pointer-events-none before:absolute before:inset-x-0 before:top-1/2 before:-z-10 before:h-5 before:-translate-y-1/2 before:rounded-full before:bg-[var(--accent)] before:opacity-35 before:blur-xl before:animate-pulse hover:scale-110 hover:before:opacity-55 focus-visible:outline-2 focus-visible:outline-[var(--accent-hover)] focus-visible:outline-offset-3" aria-label="Go to home">
          <span className="relative z-10 bg-gradient-to-br from-[var(--accent-hover)] via-[var(--accent)] to-[var(--accent-hover)] bg-clip-text text-transparent font-black [-webkit-text-stroke:1.2px_var(--accent)] drop-shadow-[0_0_8px_color-mix(in_srgb,var(--accent)_88%,transparent)]">
            RH
          </span>
        </button>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(([label, id]) => (
            <button key={id} type="button" onClick={() => goTo(id)} className="relative rounded-full px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent-hover)] focus-visible:outline-offset-3">
              {active === id && <motion.span layoutId="active-pill" className="absolute inset-0 -z-10 rounded-full ring-1 [background:color-mix(in_srgb,var(--accent)_11%,var(--glass))] [--tw-ring-color:color-mix(in_srgb,var(--accent)_20%,var(--border))]" />}
              <span>{label}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--glass)] text-[var(--text-secondary)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_7%,transparent)] hover:border-[color:color-mix(in_srgb,var(--accent)_38%,var(--border))] hover:text-[var(--text-primary)] hover:shadow-[0_0_24px_color-mix(in_srgb,var(--accent)_18%,transparent)] focus-visible:outline-2 focus-visible:outline-[var(--accent-hover)] focus-visible:outline-offset-3"
            onClick={toggleTheme}
            aria-label="Change theme"
            aria-pressed={isDark}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'moon' : 'sun'}
                className="grid place-items-center text-lg leading-none"
                initial={{ rotate: -90, scale: 0.45, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {isDark ? <Moon size={17} /> : <Sun size={17} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          <button
            type="button"
            className="icon-button md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-3 w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--glass-strong)] p-3 shadow-[0_18px_55px_var(--shadow)] backdrop-blur-2xl md:hidden"
          >
            {links.map(([label, id]) => (
              <button key={id} type="button" onClick={() => goTo(id)} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)] hover:bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent-hover)] focus-visible:outline-offset-3">
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
