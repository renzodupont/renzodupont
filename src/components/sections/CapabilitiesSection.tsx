import {
  GitBranch,
  Bot,
  ShieldCheck,
  Compass,
  Check,
  ChevronRight,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import BlurText from '../BlurText'
import ScrollReveal from '../ScrollReveal'
import { capabilities, type CapabilityId } from '../../data/capabilities'

export const capabilityIcons: Record<CapabilityId, LucideIcon> = {
  pipelines: GitBranch,
  agentic: Bot,
  security: ShieldCheck,
  leadership: Compass,
}

/* ------------------------------------------------------------------ */
/* Decorative mini-visuals. aria-hidden: the real content is the text. */
/* ------------------------------------------------------------------ */

function PipelineVisual() {
  const steps: [string, string, 'ok' | 'wait'][] = [
    ['checkout', '2s', 'ok'],
    ['lint + typecheck', '14s', 'ok'],
    ['tests', '1m 12s', 'ok'],
    ['secret scan', '9s', 'ok'],
    ['deploy to staging', '38s', 'ok'],
    ['production approval', 'waiting', 'wait'],
  ]
  return (
    <div aria-hidden className="rounded-xl border border-white/[0.06] bg-dark-900/80 font-mono text-[11px] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06] text-text-muted">
        <span className="w-2 h-2 rounded-full bg-accent motion-safe:animate-pulse-glow" />
        release.yml
        <span className="ml-auto">main</span>
      </div>
      <ol className="relative px-4 py-3 space-y-2">
        <span className="absolute left-[1.45rem] top-4 bottom-4 w-px bg-white/[0.08]" />
        {steps.map(([name, time, state]) => (
          <li key={name} className="relative flex items-center gap-3">
            <span
              className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 ${
                state === 'ok' ? 'bg-accent/15 text-accent' : 'border border-pink/60 bg-dark-900'
              }`}
            >
              {state === 'ok' && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
            </span>
            <span className={state === 'ok' ? 'text-text-secondary' : 'text-pink'}>{name}</span>
            <span className="ml-auto text-text-muted">{time}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function AgentVisual() {
  const flow = ['Request', 'Issue', 'Agent opens PR', 'Tests + review gate', 'Merge']
  return (
    <div aria-hidden className="rounded-xl border border-white/[0.06] bg-dark-900/80 p-4">
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
        {flow.map((step, i) => {
          const gate = step.startsWith('Tests')
          return (
            <span key={step} className="flex items-center gap-1.5">
              <span
                className={`px-2.5 py-1.5 rounded-md border ${
                  gate
                    ? 'border-pink/40 bg-pink/10 text-pink'
                    : i === flow.length - 1
                      ? 'border-accent/40 bg-accent/10 text-accent'
                      : 'border-white/10 bg-white/[0.03] text-text-secondary'
                }`}
              >
                {gate && <ShieldCheck className="inline w-3 h-3 mr-1 -mt-0.5" />}
                {step}
              </span>
              {i < flow.length - 1 && <ChevronRight className="w-3 h-3 text-text-muted" />}
            </span>
          )
        })}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10px] text-text-muted">
        {['scoped keys', 'test floor', 'human approves'].map(g => (
          <span key={g} className="rounded-md border border-dashed border-white/10 px-2 py-1.5 text-center">
            {g}
          </span>
        ))}
      </div>
    </div>
  )
}

function AccessVisual() {
  const cols = ['Read', 'Write', 'Deploy', 'Money']
  // 1 allowed, 0 blocked, 2 needs approval
  const rows: [string, number[]][] = [
    ['People', [1, 1, 2, 2]],
    ['Services', [1, 1, 0, 0]],
    ['AI agents', [1, 2, 0, 0]],
  ]
  const cell = (v: number) =>
    v === 1 ? (
      <span className="w-3 h-3 rounded-full bg-accent/80" />
    ) : v === 2 ? (
      <span className="w-3 h-3 rounded-full border-2 border-pink" />
    ) : (
      <span className="w-3 h-3 rounded-full border border-white/15" />
    )
  return (
    <div aria-hidden className="rounded-xl border border-white/[0.06] bg-dark-900/80 p-4 font-mono text-[11px]">
      <div className="grid grid-cols-[1fr_repeat(4,2.75rem)] gap-y-2.5 items-center">
        <span />
        {cols.map(c => (
          <span key={c} className="text-text-muted text-center text-[10px]">
            {c}
          </span>
        ))}
        {rows.map(([who, vals]) => (
          <div key={who} className="contents">
            <span className="text-text-secondary">{who}</span>
            {vals.map((v, i) => (
              <span key={i} className="flex justify-center">
                {cell(v)}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-4 pt-3 border-t border-white/[0.06] text-[10px] text-text-muted">
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-accent/80" />allowed</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full border-2 border-pink" />approval</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full border border-white/20" />blocked</span>
      </div>
    </div>
  )
}

function ConsolidationVisual() {
  return (
    <div aria-hidden className="rounded-xl border border-white/[0.06] bg-dark-900/80 p-4 sm:p-5 flex items-center gap-4 sm:gap-6">
      <div className="flex-1">
        <div className="grid grid-cols-5 gap-1.5">
          {Array.from({ length: 15 }, (_, i) => (
            <span
              key={i}
              className="aspect-square rounded-[5px] border border-white/10 bg-white/[0.03]"
              style={{ opacity: 1 - i * 0.04 }}
            />
          ))}
        </div>
        <p className="font-mono text-[10px] text-text-muted mt-2.5">15 tools, no clear owner</p>
      </div>
      <ArrowRight className="w-5 h-5 text-text-muted shrink-0" />
      <div className="flex-1 flex flex-col items-center">
        <div className="relative w-full aspect-[5/3] rounded-lg border border-accent/40 bg-accent/10 flex items-center justify-center">
          <Compass className="w-7 h-7 text-accent" />
          <span className="absolute inset-0 rounded-lg shadow-[0_0_40px_rgba(100,211,134,0.18)]" />
        </div>
        <p className="font-mono text-[10px] text-accent mt-2.5">one accountable owner</p>
      </div>
    </div>
  )
}

const visuals: Record<CapabilityId, () => JSX.Element> = {
  pipelines: PipelineVisual,
  agentic: AgentVisual,
  security: AccessVisual,
  leadership: ConsolidationVisual,
}

/**
 * Asymmetric zigzag on desktop (7 | 5, then 5 | 7), each card with its own
 * small illustration of the work. Tablet and phone stack to one column.
 */
const span: Record<CapabilityId, string> = {
  pipelines: 'lg:col-span-7',
  agentic: 'lg:col-span-5',
  security: 'lg:col-span-5',
  leadership: 'lg:col-span-7',
}

export default function CapabilitiesSection() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 mb-12 items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs text-accent uppercase tracking-widest">What I take on</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary mt-4 leading-tight">
              <BlurText text="The work that usually has no owner" delay={0.05} />
            </h2>
          </div>
          <p className="lg:col-span-5 text-text-muted leading-relaxed">
            Most teams can write features. What stalls them is everything around the features: how code
            ships, who checks what the AI wrote, and whether anyone looked at security before launch. That
            is the part I own.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {capabilities.map((cap, i) => {
            const Icon = capabilityIcons[cap.id]
            const Visual = visuals[cap.id]
            const pink = i === 1 || i === 2
            const color = pink ? 'text-pink' : 'text-accent'
            const wide = span[cap.id] === 'lg:col-span-7'
            return (
              <ScrollReveal key={cap.id} className={span[cap.id]}>
                <article
                  className={`group relative h-full overflow-hidden rounded-2xl border border-white/[0.06] bg-dark-800/70 p-6 md:p-8 transition-colors duration-500 hover:border-white/15 grid gap-8 ${
                    wide ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-1'
                  }`}
                >
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -top-24 ${i % 2 ? '-left-24' : '-right-24'} w-72 h-72 rounded-full blur-3xl ${
                      pink ? 'bg-pink/[0.07]' : 'bg-accent/[0.07]'
                    }`}
                  />

                  <div className="relative flex flex-col">
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          pink ? 'bg-pink/10' : 'bg-accent/10'
                        }`}
                      >
                        <Icon className={`w-[18px] h-[18px] ${color}`} />
                      </div>
                      <span className={`font-mono text-[11px] uppercase tracking-widest ${color}`}>
                        {String(i + 1).padStart(2, '0')} / {cap.label}
                      </span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-text-primary leading-snug mb-3">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{cap.summary}</p>
                    <div className="mt-6">
                      <Visual />
                    </div>
                  </div>

                  <ul className={`relative space-y-3 ${wide ? "md:self-center" : "md:self-center lg:self-end"}`}>
                    {cap.items.map(item => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm text-text-secondary leading-relaxed border-t border-white/[0.05] pt-3 first:border-t-0 first:pt-0"
                      >
                        <Check className={`w-4 h-4 mt-0.5 shrink-0 ${color}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
