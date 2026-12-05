import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, GitBranch, X } from 'lucide-react'
import GlassCard from './GlassCard'

function ProjectLinks({ project, expanded = false }) {
  return <div className="flex gap-2"><a href={project.github} target="_blank" rel="noopener noreferrer" className={expanded ? 'project-modal-link' : 'icon-button'} aria-label={`Open ${project.title} on GitHub`}><GitBranch size={expanded ? 17 : 18} /><span className={expanded ? '' : 'sr-only'}>GitHub</span></a>{project.demo !== '#' && <a href={project.demo} target="_blank" rel="noopener noreferrer" className={expanded ? 'project-modal-link' : 'icon-button'} aria-label={`Open ${project.title} live demo`}><ExternalLink size={expanded ? 17 : 18} /><span className={expanded ? '' : 'sr-only'}>Live demo</span></a>}</div>
}

function ProjectModal({ project, close }) {
  useEffect(() => { const onKey = event => { if (event.key === 'Escape') close() }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey) }, [close])
  return (
    <motion.div className="fixed inset-0 z-[110] grid place-items-center overflow-y-auto bg-[rgba(3,11,9,0.72)] p-5 backdrop-blur-[8px] max-[700px]:p-3" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={close}>
      <motion.article role="dialog" aria-modal="true" aria-label={`${project.title} project details`} className="relative grid w-[min(900px,100%)] max-h-[min(760px,calc(100svh-2.5rem))] grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] overflow-auto rounded-[1.25rem] border border-[var(--border)] bg-[var(--background-secondary)] shadow-[0_28px_90px_rgba(0,0,0,0.45)] max-[700px]:max-h-[calc(100svh-1.5rem)] max-[700px]:grid-cols-1" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: .98 }} onMouseDown={event => event.stopPropagation()}>
        <button type="button" className="absolute right-[0.85rem] top-[0.85rem] z-[2] grid h-[2.3rem] w-[2.3rem] place-items-center rounded-full border border-[var(--border)] bg-[var(--glass-strong)] text-[var(--text-primary)]" onClick={close} aria-label="Close project details"><X size={20} /></button>
        <img className="h-full min-h-[360px] w-full object-cover object-top max-[700px]:max-h-[280px] max-[700px]:min-h-[190px]" src={project.image} alt={`${project.title} web application preview`} />
        <div className="p-9 max-[700px]:p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)] [font-family:var(--font-mono)]">{project.category}</p>
          <h2 className="m-[0.65rem_2.5rem_1rem_0] text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.15] text-[var(--text-primary)]">{project.title}</h2>
          <p className="text-[0.94rem] leading-7 text-[var(--text-secondary)]">{project.description}</p>
          <div className="mt-8 grid grid-cols-2 gap-7 max-[700px]:grid-cols-1 max-[700px]:gap-5">
            <div><p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent)] [font-family:var(--font-mono)]">Key features</p><ul className="m-0 list-none p-0 text-[0.82rem] leading-7 text-[var(--text-secondary)]">{project.features.map(feature => <li className="before:mr-[0.45rem] before:text-[var(--accent)] before:content-['—']" key={feature}>{feature}</li>)}</ul></div>
            <div><p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent)] [font-family:var(--font-mono)]">Technology</p><div className="flex flex-wrap gap-2">{project.stack.map(tech => <span className="chip" key={tech}>{tech}</span>)}</div></div>
          </div>
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-5 text-[0.8rem] text-[var(--text-secondary)] max-[700px]:flex-col max-[700px]:items-start"><span>{project.metric}</span><ProjectLinks project={project} expanded /></div>
        </div>
      </motion.article>
    </motion.div>
  )
}

function ProjectCard({ project, index }) {
  const [imageLoaded, setImageLoaded] = useState(false); const [open, setOpen] = useState(false)
  return <><motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .65, delay: index * .08 }} className="project-perspective"><GlassCard className="project-card group"><div className="project-visual">{!imageLoaded && <div className="absolute inset-0 z-10 flex items-center justify-center bg-[var(--surface)]"><div className="project-loader" /></div>}<img src={project.image} alt={`${project.title} web application preview`} loading="lazy" decoding="async" onLoad={() => setImageLoaded(true)} onError={() => setImageLoaded(true)} className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 group-hover:scale-[1.03] ${imageLoaded ? 'opacity-100' : 'opacity-0'}`} /></div><p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)] [font-family:var(--font-mono)]">{project.category}</p><h3 className="mt-2"><button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 border-0 bg-transparent p-0 text-left text-2xl font-semibold leading-[1.2] text-[var(--text-primary)] transition-[color,transform] duration-[180ms] hover:translate-x-[3px] hover:text-[var(--accent)] focus-visible:translate-x-[3px] focus-visible:text-[var(--accent)]">{project.title}<ArrowUpRight size={19} aria-hidden="true" /></button></h3><div className="mt-5 flex flex-wrap gap-2">{project.stack.map(tech => <span key={tech} className="chip">{tech}</span>)}</div><div className="mt-6 flex items-center justify-between gap-3"><span className="text-primary text-sm font-medium">{project.metric}</span><ProjectLinks project={project} /></div></GlassCard></motion.div><AnimatePresence>{open && <ProjectModal project={project} close={() => setOpen(false)} />}</AnimatePresence></>
}
export default ProjectCard
