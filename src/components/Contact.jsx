import { motion } from 'framer-motion'
import { useState } from 'react'
import SimpleIcons from 'react-simple-icons'
import { LoaderCircle, Send } from 'lucide-react'
import { contactDetails, profile } from '../data/portfolio'
import AnimatedButton from './AnimatedButton'
import GlassCard from './GlassCard'
import SectionTitle from './SectionTitle'

const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
}

const SimpleIcon = SimpleIcons.default
const initialFormData = { name: '', email: '', subject: '', message: '' }
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const isValidEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/

  return emailRegex.test(email.trim())
}

function Contact() {
  const [formData, setFormData] = useState(initialFormData)
  const [sendState, setSendState] = useState('idle')

  const handleChange = ({ target: { name, value } }) => {
    setFormData((current) => ({ ...current, [name]: value }))
    if (sendState !== 'idle') setSendState('idle')
  }

  const handleEmailChange = (event) => {
    const { target } = event

    target.setCustomValidity(
      target.value && !isValidEmail(target.value) ? 'Please enter a valid email address.' : '',
    )
    handleChange(event)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSendState('sending')

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      setSendState('failed')
      return
    }

    try {
      const submission = new FormData(event.currentTarget)
      const topic = formData.subject.trim() || 'General inquiry'

      submission.append('access_key', accessKey)
      submission.append('from_name', 'Rohit Hazra Portfolio')
      submission.set('subject', `New portfolio message from ${formData.name} — ${topic}`)
      submission.set(
        'message',
        `${formData.message.trim()}\n\n────────────────────────────────────\nSent from your portfolio contact form`,
      )

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: submission,
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Web3Forms submission failed')
      }

      setFormData(initialFormData)
      setSendState('success')
    } catch {
      setSendState('failed')
    }
  }

  const directEmailHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    formData.subject || `Message from ${formData.name}`,
  )}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`

  return (
    <section id="contact" className="section-shell pb-24">
      <SectionTitle
        eyebrow="Contact"
        copy="Let’s connect about internships, full-time roles, or projects. Use the form or reach out through any of the links below."
      />
      <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
        <motion.div {...reveal}>
          <GlassCard className="h-full p-6">
            <div className="space-y-4">
              {contactDetails.map(({ label, value, href, icon: Icon, brandIcon }) => (
                <a key={label} href={href} className="contact-link">
                  {brandIcon ? <SimpleIcon name={brandIcon} size={18} className="text-accent" aria-hidden="true" /> : <Icon size={18} className="text-accent" aria-hidden="true" />}
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] opacity-70">{label}</span>
                    <strong className="font-medium">{value}</strong>
                  </span>
                </a>
              ))}
            </div>
          </GlassCard>
        </motion.div>
        <motion.form
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.08 }}
          className="form-panel md:p-7"
          onSubmit={handleSubmit}
        >
          <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />
          <div className="grid gap-4 md:grid-cols-2">
            <input aria-label="Name" name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="field" required />
            <input aria-label="Email" name="email" type="email" value={formData.email} onChange={handleEmailChange} placeholder="Email" className="field" autoComplete="email" required />
          </div>
          <input aria-label="Subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject (optional)" className="field mt-4" />
          <textarea aria-label="Message" name="message" value={formData.message} onChange={handleChange} placeholder="Message" rows="3" className="field mt-4 resize-none" required />
          <AnimatedButton className="mt-5" icon={sendState === 'sending' ? LoaderCircle : Send} iconClassName={sendState === 'sending' ? 'button-spinner' : ''} type="submit" disabled={sendState === 'sending'}>
            {sendState === 'sending' ? 'Sending message...' : 'Send Message'}
          </AnimatedButton>
          {sendState === 'success' && (
            <div
              className="mt-4 rounded-xl border border-[color:color-mix(in_srgb,#22c55e_42%,var(--border))] bg-[color:color-mix(in_srgb,#22c55e_10%,var(--glass))] p-4 text-sm leading-6 text-[var(--text-primary)]"
              role="status"
            >
              <p>Thanks! Your message has been sent successfully.</p>
            </div>
          )}
          {sendState === 'failed' && (
            <div
              className="mt-4 rounded-xl border border-[color:color-mix(in_srgb,#ef4444_42%,var(--border))] bg-[color:color-mix(in_srgb,#ef4444_10%,var(--glass))] p-4 text-sm leading-6 text-[var(--text-primary)]"
              role="alert"
            >
              <p>Sorry, we couldn’t send your message just now. Please try again or email me directly.</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSendState('idle')}
                  className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--glass-strong)] px-3 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[color:color-mix(in_srgb,var(--accent)_45%,var(--border))] hover:bg-[color:color-mix(in_srgb,var(--accent)_12%,var(--glass))]"
                >
                  Try again
                </button>
                <a
                  href={directEmailHref}
                  className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--glass-strong)] px-3 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[color:color-mix(in_srgb,var(--accent)_45%,var(--border))] hover:bg-[color:color-mix(in_srgb,var(--accent)_12%,var(--glass))]"
                >
                  Email directly
                </a>
              </div>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  )
}

export default Contact
