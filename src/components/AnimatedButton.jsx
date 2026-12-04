import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

function AnimatedButton({
  children,
  href,
  icon: Icon = ArrowRight,
  className = '',
  variant = 'primary',
  target,
  rel,
  download,
  type = 'button',
  onClick,
  disabled = false,
  iconClassName = '',
}) {
  const Component = href ? 'a' : 'button'
  const linkProps = href ? { href, target, rel, download } : { type }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex ${className}`}
    >
      <Component
        {...linkProps}
        onClick={onClick}
        disabled={disabled}
        className={`magnetic-button ${
          variant === 'ghost' ? 'magnetic-button-ghost' : ''
        }`}
      >
        <span>{children}</span>
        <Icon size={18} aria-hidden="true" className={iconClassName} />
      </Component>
    </motion.div>
  )
}

export default AnimatedButton
