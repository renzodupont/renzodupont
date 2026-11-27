import { ExternalLink } from 'lucide-react'
import BlurText from '../BlurText'
import ScrollReveal from '../ScrollReveal'
import { projects, type Project } from '../../data/projects'
import { capabilities } from '../../data/capabilities'

const capabilityLabel = Object.fromEntries(capabilities.map(c => [c.id, c.label]))

function CapabilityTags({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {project.capabilities.map(id => (
        <span
          key={id}
          className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded bg-dark-700 text-text-muted border border-white/5"
        >
          {capabilityLabel[id]}
        </span>
      ))}
    </div>
  )
}

function Bullets({ items, dot }: { items: string[]; dot: string }) {
  return (
    <ul className="space-y-3">
      {items.map(item => (
        <li key={item} className="flex gap-3 text-sm text-text-secondary leading-relaxed">
          <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Links({ project }: { project: Project }) {
  if (!project.links) return null
  return (
    <div className="flex flex-wrap gap-5 mt-5">
      {project.links.map(({ label, href }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline underline-offset-4"
        >
          {label}
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      ))}
    </div>
  )
}

function FeaturedCard({ project, pink }: { project: Project; pink: boolean }) {
  const accentText = pink ? 'text-pink' : 'text-accent'
  const accentBorder = pink ? 'border-pink/20' : 'border-accent/20'
  const accentDot = pink ? 'bg-pink' : 'bg-accent'

  return (
    <article className="card-glass rounded-2xl p-6 md:p-10">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
        <div className="min-w-0">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-text-primary">{project.company}</h3>
          <p className={`text-sm font-medium mt-1 ${accentText}`}>{project.role}</p>
        </div>
        {project.outcomes && (
          <div className="flex flex-wrap gap-6 lg:gap-8 lg:justify-end shrink-0">
            {project.outcomes.map(({ value, label }) => (
              <div key={label} className="lg:text-right">
                <div className={`text-2xl md:text-3xl font-bold ${accentText}`}>{value}</div>
                <div className="text-xs text-text-muted max-w-[9rem] lg:ml-auto">{label}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-text-secondary leading-relaxed mb-5">{project.context}</p>

      {project.problem && (
        <div className={`border-l-2 ${accentBorder} pl-5 mb-8`}>
          <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted mb-2">The situation</div>
          <p className="text-text-secondary leading-relaxed">{project.problem}</p>
        </div>
      )}

      <div className="mb-8">
        <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted mb-4">What I did</div>
        <Bullets items={project.work} dot={accentDot} />
      </div>

      <div className="pt-6 border-t border-white/5">
        <CapabilityTags project={project} />
      </div>
      <Links project={project} />
    </article>
  )
}

function CompactCard({ project }: { project: Project }) {
  return (
    <article className="card-glass rounded-2xl p-6 md:p-8 h-full flex flex-col">
      <h3 className="font-display text-xl font-bold text-text-primary">{project.company}</h3>
      <p className="text-sm font-medium mt-1 mb-4 text-accent">{project.role}</p>
      <p className="text-sm text-text-muted leading-relaxed mb-5">{project.context}</p>
      <div className="mb-6 flex-1">
        <Bullets items={project.work} dot="bg-accent" />
      </div>
      <div className="pt-5 border-t border-white/5">
        <CapabilityTags project={project} />
      </div>
      <Links project={project} />
    </article>
  )
}

export default function SelectedWorkSection() {
  const featured = projects.filter(p => p.featured)
  const rest = projects.filter(p => !p.featured)

  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <span className="font-mono text-xs text-pink uppercase tracking-widest">Selected work</span>
        </div>
        <BlurText
          text="Where I've done it"
          className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4"
          delay={0.05}
        />
        <p className="text-text-muted max-w-2xl mb-12 leading-relaxed">
          From owning a company's whole technology stack to scoped builds for founders: what the situation
          was, and what I did about it.
        </p>

        <div className="space-y-8 mb-8">
          {featured.map((project, i) => (
            <ScrollReveal key={project.slug}>
              <FeaturedCard project={project} pink={i % 2 === 1} />
            </ScrollReveal>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map(project => (
            <ScrollReveal key={project.slug}>
              <CompactCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
