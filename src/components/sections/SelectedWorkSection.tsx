import { ArrowUpRight } from 'lucide-react'
import ScrollReveal from '../ScrollReveal'
import { capabilityIcons } from './CapabilitiesSection'
import { projects, type Project, type TileSize } from '../../data/projects'
import { capabilities } from '../../data/capabilities'

const capabilityLabel = Object.fromEntries(capabilities.map(c => [c.id, c.label]))

/**
 * Bento grid. Desktop: 4 columns x 3 rows, all seven tiles on one screen
 * (large = 2x2, wide = 2x1, small = 1x1; auto-placement in data order fills it
 * exactly). Tablet: 2 columns, large and wide tiles span both and dense
 * packing pairs the four small tiles. Phone: one column.
 *
 * Every word is plain DOM text in the prerendered HTML, nothing behind hover
 * or JS, so search engines and AI crawlers read the same thing people do.
 */
const tileSpan: Record<TileSize, string> = {
  large: 'md:col-span-2 lg:row-span-2',
  wide: 'md:col-span-2',
  small: '',
}

const tone: Record<TileSize, { text: string; dot: string; glow: string }> = {
  large: {
    text: 'text-accent',
    dot: 'bg-accent',
    glow: 'bg-[radial-gradient(ellipse_at_top_left,rgba(100,211,134,0.16),transparent_60%)]',
  },
  wide: {
    text: 'text-pink',
    dot: 'bg-pink',
    glow: 'bg-[radial-gradient(ellipse_at_top_right,rgba(244,114,182,0.12),transparent_60%)]',
  },
  small: {
    text: 'text-accent',
    dot: 'bg-accent',
    glow: 'bg-[radial-gradient(ellipse_at_bottom_right,rgba(100,211,134,0.07),transparent_65%)]',
  },
}

const headlineSize: Record<TileSize, string> = {
  large: 'text-2xl xl:text-3xl leading-tight',
  wide: 'text-xl leading-snug',
  small: 'text-base xl:text-[17px] leading-snug',
}

function Tile({ project, index }: { project: Project; index: number }) {
  const t = tone[project.size]
  const number = String(index + 1).padStart(2, '0')

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-dark-800/70 p-5 xl:p-6 flex flex-col transition-all duration-500 hover:-translate-y-0.5 hover:border-white/15 ${tileSpan[project.size]}`}
    >
      {/* Decoration only */}
      <div aria-hidden className={`pointer-events-none absolute inset-0 ${t.glow}`} />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-6 -right-2 font-display font-bold text-[7rem] leading-none text-white/[0.025] select-none"
      >
        {number}
      </div>

      <div className="relative flex flex-col h-full">
        {/* Who, with capability icons */}
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-display font-bold text-text-primary leading-tight ${project.size === 'small' ? 'text-base' : 'text-base xl:text-lg'}`}>
            {project.company}
          </h3>
          <ul className="flex gap-1 shrink-0" aria-label="Capabilities">
            {project.capabilities.map(id => {
              const Icon = capabilityIcons[id]
              return (
                <li
                  key={id}
                  title={capabilityLabel[id]}
                  className="w-6 h-6 rounded-md bg-white/[0.04] border border-white/5 flex items-center justify-center"
                >
                  <Icon className="w-3 h-3 text-text-secondary" aria-hidden />
                  <span className="sr-only">{capabilityLabel[id]}</span>
                </li>
              )
            })}
          </ul>
        </div>
        <p className={`text-[11px] font-mono uppercase tracking-wider mt-1.5 mb-3 ${t.text}`}>{project.role}</p>

        {/* Owner line + metrics */}
        <div className={project.size === 'wide' ? 'md:flex md:items-start md:gap-8' : ''}>
          <p className={`font-display font-semibold text-text-primary ${headlineSize[project.size]} flex-1`}>
            {project.headline}
          </p>
          {project.metrics && (
            <dl
              className={
                project.size === 'large'
                  ? 'grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-white/5'
                  : 'flex gap-6 mt-4 md:mt-0 md:text-right shrink-0'
              }
            >
              {project.metrics.map(({ value, label }) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className={`font-display font-bold ${project.size === 'large' ? 'text-4xl xl:text-5xl' : 'text-3xl'} ${t.text}`}>
                    {value}
                  </dd>
                  <dd className="text-xs text-text-muted mt-1">{label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Engineer detail */}
        {project.highlights && (
          <ul
            className={`mt-4 gap-x-6 gap-y-2 ${
              project.size === 'wide' ? 'grid grid-cols-1 md:grid-cols-2' : 'grid grid-cols-1'
            }`}
          >
            {project.highlights.map(item => (
              <li key={item} className="flex gap-2.5 text-[13px] text-text-secondary leading-snug">
                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${t.dot}`} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Stack line, pinned to the bottom */}
        <div className="mt-auto pt-3 flex items-end justify-between gap-4">
          <p className="font-mono text-[11px] leading-relaxed text-text-muted">{project.stack.join(' · ')}</p>
          {project.link && (
            <a
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 text-xs shrink-0 ${t.text} hover:underline underline-offset-4`}
            >
              {project.link.label}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function SelectedWorkSection() {
  return (
    <section id="work" className="py-24 lg:pt-6 px-6 scroll-mt-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-xs text-pink uppercase tracking-widest">Selected work</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mt-2">
              Where I&rsquo;ve done it
            </h2>
          </div>
          <p className="text-text-muted max-w-md leading-relaxed lg:text-right">
            What changed for each business, and the engineering underneath it.
          </p>
        </div>

        <ScrollReveal>
          <div className="grid grid-flow-row-dense grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:min-h-[calc(100svh-12rem)]">
            {projects.map((project, i) => (
              <Tile key={project.slug} project={project} index={i} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
