import { motion, useScroll, useSpring } from 'framer-motion'
import { useState } from 'react'
import SimpleIcons from 'react-simple-icons'
import {
  achievements,
  aboutInfo,
  certifications,
  contactDetails,
  education,
  experience,
  profile,
  projects,
  skillGroups,
  stats,
  techStack,
} from './data/portfolio'
import AnimatedButton from './components/AnimatedButton'
import BackToTopButton from './components/BackToTopButton'
import BackgroundEffects from './components/BackgroundEffects'
import Counter from './components/Counter'
import Footer from './components/Footer'
import GlassCard from './components/GlassCard'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import ProjectCard from './components/ProjectCard'
import SectionTitle from './components/SectionTitle'
import SkillNode from './components/SkillNode'
import Timeline from './components/Timeline'
import { LoaderCircle, Quote, Send, Sparkles } from 'lucide-react'
import profilePhoto from './assets/Rohit_Passport.png'

const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
}

const SimpleIcon = SimpleIcons.default

function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <>
      <motion.div className="scroll-progress fixed left-0 top-0 z-[80] h-1 origin-left" style={{ scaleX }} />
      <BackgroundEffects />
      <Navbar />
      <main className="theme-transition">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <TechStack />
        <Contact />
        <section className="relative px-5 pb-10 text-center [background:linear-gradient(180deg,transparent,color-mix(in_srgb,var(--accent)_5%,var(--background-secondary)))]">
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[color:color-mix(in_srgb,var(--accent)_26%,var(--border))] bg-[color:color-mix(in_srgb,var(--accent)_6%,var(--glass-strong))] px-6 py-8 shadow-[0_18px_48px_var(--shadow-soft)] before:absolute before:-right-14 before:-top-14 before:h-36 before:w-36 before:rounded-full before:bg-[color:color-mix(in_srgb,var(--accent)_16%,transparent)] before:blur-3xl md:px-10">
            <Quote className="relative mx-auto mb-4 text-[var(--accent)]" size={28} aria-hidden="true" />
            <blockquote className="relative m-0 text-lg font-medium leading-8 text-[var(--text-primary)] md:text-xl">“Thinking should become your capital asset, no matter whatever ups and downs you come across in your life.”</blockquote>
            <cite className="relative mt-5 block text-sm font-semibold tracking-wide text-[var(--accent)] not-italic">— Dr. A.P.J. Abdul Kalam</cite>
          </div>
        </section>
      </main>
      <div className="mx-5 h-px bg-[var(--border)]" aria-hidden="true" />
      <BackToTopButton />
      <Footer />
    </>
  )
}

function About() {
  return (
    <section id="about" className="section-shell">
      <SectionTitle
        eyebrow="About"
        copy="A CSE student building practical full-stack products with clean UI, strong fundamentals, and a steady learning rhythm."
      />
      <div className="grid items-center gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <motion.div {...reveal}>
          <GlassCard className="about-photo-card">
            <div className="photo-glow" />
            <div className="photo-frame">
              <img src={profilePhoto} alt="Rohit Hazra" className="profile-photo" />
            </div>
          </GlassCard>
        </motion.div>
        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.08 }}>
          <GlassCard className="h-full p-6 md:p-8">
            <div className="text-accent flex items-center gap-3">
              <Sparkles size={20} />
              <span className="text-sm uppercase tracking-[0.28em]">About Me</span>
            </div>
            <p className="text-secondary mt-6 text-lg leading-8">
              I am {profile.name}, currently pursuing B.Tech in Computer Science & Engineering at Balasore College of Engineering & Technology (BCET) a BPUT, Rourkela-affiliated
              institution. My focus is full stack development, especially building scalable MERN applications that are
              responsive, efficient, and easy to use. I enjoy solving problems, learning modern development tools, and
              turning ideas into clean digital experiences.
            </p>
            <div className="info-grid mt-7">
              {aboutInfo.map(([label, value]) => (
                <div key={label} className="info-tile">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <GlassCard key={stat.label} className="p-5">
            <Counter {...stat} />
          </GlassCard>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section-shell">
      <SectionTitle
        eyebrow="Skills"
        copy="A practical MERN toolkit with strong computer science roots, organized around the tools I use to design, build, debug, and deploy modern web applications."
      />
      <motion.div
        {...reveal}
        className="skill-board"
      >
        <div className="absolute inset-0 constellation-grid opacity-60" />
        <div className="relative grid gap-4 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <SkillNode key={group.title} group={group} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="section-shell">
      <SectionTitle
        eyebrow="Featured Work"
        copy="Projects built around real product problems, with a focus on usability, structure, and full-stack implementation rather than just surface-level UI."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section-shell">
      <SectionTitle
        eyebrow="Internship Experience"
        copy="Hands-on development exposure across web and software projects, including two internship experiences that strengthened my frontend execution, engineering workflow, and practical problem-solving."
      />
      <Timeline items={experience} />
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="section-shell">
      <SectionTitle eyebrow="Education" copy="A focused academic path in Computer Science & Engineering." />
      <Timeline items={education} variant="academic" />
    </section>
  )
}

function Certifications() {
  return (
    <section id="certifications" className="section-shell">
      <SectionTitle
        eyebrow="Certifications"
        copy="Professional certifications and internship credentials that reflect my continuous learning and practical experience."
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {certifications.map((certificate, index) => (
          <motion.div
            key={certificate.title}
            {...reveal}
            transition={{
              ...reveal.transition,
              delay: index * 0.08,
            }}
            className="h-full"
          >
            <GlassCard className="group relative flex h-full flex-col overflow-hidden p-0">
              {/* Top accent */}
              <div className="h-1 w-full bg-[linear-gradient(90deg,var(--accent),transparent)]" />

              {/* Certificate visual */}
              <div className="relative mx-4 mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--glass-strong)] p-4">
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[var(--accent)] opacity-10 blur-2xl transition-all duration-500 group-hover:scale-150" />

                <div className="relative flex items-start justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border)] bg-[var(--glass)] text-[var(--accent)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                    >
                      <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                      <path d="M8 7h8M8 11h8M8 15h5" />
                    </svg>
                  </div>

                  <span className="rounded-full border border-[var(--border)] bg-[var(--glass)] px-2.5 py-1 text-[11px] font-medium text-secondary">
                    {certificate.issuedOn}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                    {certificate.type}
                  </p>

                  <div className="mt-2 h-px w-12 bg-[var(--accent)] opacity-60" />

                  <p className="mt-2 text-xs text-secondary">
                    Certificate of Achievement
                  </p>
                </div>
              </div>

              {/* Certificate details */}
              <div className="flex flex-1 flex-col p-4 pt-3">
                <h3 className="text-primary text-lg font-semibold leading-snug transition-colors duration-300 group-hover:text-accent">
                  {certificate.title}
                </h3>

                <div className="mt-3 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />

                  <p className="text-sm text-secondary">
                    {certificate.issuer}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                  <span className="text-xs text-secondary">
                    Issued in {certificate.issuedOn}
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Achievements() {
  return (
    <section id="achievements" className="section-shell">
      <SectionTitle eyebrow="Achievements" copy="A few numbers with momentum behind them." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((item, index) => (
          <motion.div key={item.label} {...reveal} transition={{ ...reveal.transition, delay: index * 0.05 }}>
            <GlassCard className="p-5">
              <Counter {...item} />
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function TechStack() {
  return (
    <section id="stack" className="section-shell">
      <SectionTitle
        eyebrow="Tech Stack"
        copy="The stack I use to move from idea to deployed application."
      />
      <motion.div
        {...reveal}
        className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-center gap-3"
      >
        {techStack.map(({ name, icon: Icon, brandIcon, tone }, index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.42,
              delay: index * 0.045,
            }}
            whileHover={{
              y: -3,
              scale: 1.02,
            }}
            className="tech-pill"
            data-tone={tone}
          >
            {brandIcon ? <SimpleIcon name={brandIcon} size={19} aria-hidden="true" /> : <Icon size={19} strokeWidth={2} aria-hidden="true" />}
            <span>{name}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [sendState, setSendState] = useState('idle')

  const handleChange = ({ target: { name, value } }) => {
    setFormData((current) => ({ ...current, [name]: value }))
    if (sendState === 'failed') setSendState('idle')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSendState('sending')

    window.setTimeout(() => {
      setSendState('failed')
    }, 2000)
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
                <a
                  key={label}
                  href={href}
                  className="contact-link"
                >
                  {brandIcon ? <SimpleIcon name={brandIcon} size={18} className="text-accent" aria-hidden="true" /> : <Icon size={18} className="text-accent" aria-hidden="true" />}
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] opacity-70">{label}</span>
                    <strong className="font-medium">{value}</strong>
                  </span>
                </a>
              ))}
            </div>
            {/* <div className="mt-8">
              <SocialLinks />
            </div> */}
          </GlassCard>
        </motion.div>
        <motion.form
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.08 }}
          className="form-panel md:p-7"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input aria-label="Name" name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="field" required />
            <input aria-label="Email" name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Email" className="field" required />
          </div>
          <input aria-label="Subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject (optional)" className="field mt-4" />
          <textarea aria-label="Message" name="message" value={formData.message} onChange={handleChange} placeholder="Message" rows="3" className="field mt-4 resize-none" required />
          <AnimatedButton className="mt-5" icon={sendState === 'sending' ? LoaderCircle : Send} iconClassName={sendState === 'sending' ? 'button-spinner' : ''} type="submit" disabled={sendState === 'sending'}>
            {sendState === 'sending' ? 'Sending message...' : 'Send Message'}
          </AnimatedButton>
          {sendState === 'failed' && (
            <div className="form-status form-status-failed" role="alert">
              <p>Sorry, we couldn’t send your message just now. Please try again or email me directly.</p>
              <div className="form-status-actions">
                <button type="button" onClick={() => setSendState('idle')}>Try again</button>
                <a href={directEmailHref}>Email directly</a>
              </div>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  )
}

export default App
