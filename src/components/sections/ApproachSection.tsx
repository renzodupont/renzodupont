import { FileText, GitBranch, MousePointerClick, ShieldCheck, BookOpen, X, type LucideIcon } from 'lucide-react'
import BlurText from '../BlurText'
import ScrollReveal from '../ScrollReveal'

/**
 * How an engagement runs, drawn as a release pipeline: five stages on one
 * track, each with what the owner walks away with. Deliberately says nothing
 * about hours or availability.
 */
const steps: { stage: string; title: string; body: string; output: string; icon: LucideIcon }[] = [
  {
    stage: 'Plan',
    title: 'Scope it in writing',
    body: 'A short written plan before any code: what done looks like, what is out of scope, and what could go wrong. You approve it, and it becomes the checklist.',
    output: 'A one-page scope you sign off on',
    icon: FileText,
  },
  {
    stage: 'Foundation',
    title: 'Pipeline and guardrails first',
    body: 'Before features, a safe way to ship them: CI, review rules, separate environments, and secrets that live where they should. Everything after goes faster because of it.',
    output: 'CI, branch rules, and environments',
    icon: GitBranch,
  },
  {
    stage: 'Build',
    title: 'Ship in small, visible steps',
    body: 'Small pull requests, short written updates, and working software you can click on early. No disappearing for a month and coming back with a big reveal.',
    output: 'Working software you can click on',
    icon: MousePointerClick,
  },
  {
    stage: 'Secure',
    title: 'Review for security as I go',
    body: 'Access, data flow, and secrets get reviewed while the system is being built, not in a panic before launch. The findings and fixes are written down.',
    output: 'A written log of findings and fixes',
    icon: ShieldCheck,
  },
  {
    stage: 'Handoff',
    title: 'Hand it off so you own it',
    body: 'Documentation, a walkthrough, and training for whoever runs it next. The goal is that you never need me to keep it running.',
    output: 'Docs, a walkthrough, and training',
    icon: BookOpen,
  },
]

const never = ['A month of silence', 'Surprise scope creep', 'A system only I can run']

export default function ApproachSection() {
  return (
    <ScrollReveal morphTransition>
      <section id="approach" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 mb-14 items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs text-accent uppercase tracking-widest">How I work</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary mt-4 leading-tight">
                <BlurText text="Getting it done, without the drama" delay={0.05} />
              </h2>
            </div>
            <p className="lg:col-span-5 text-text-muted leading-relaxed">
              Every engagement runs like a good release: scoped, staged, checked, and handed over clean. Here
              is the pipeline, and what you get out of each stage.
            </p>
          </div>

          {/* The track */}
          <ol className="relative grid grid-cols-1 lg:grid-cols-5 gap-0 lg:gap-5">
            {/* Horizontal rail (desktop) with a travelling pulse */}
            <span aria-hidden className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-white/10 overflow-hidden">
              <span className="absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-accent to-transparent motion-safe:animate-[track-pulse_5s_linear_infinite]" />
            </span>
            {/* Vertical rail (tablet and phone) */}
            <span aria-hidden className="lg:hidden absolute top-6 bottom-6 left-6 w-px bg-white/10" />

            {steps.map(({ stage, title, body, output, icon: Icon }, i) => {
              const pink = i % 2 === 1
              const color = pink ? 'text-pink' : 'text-accent'
              return (
                <li key={title} className="relative grid grid-cols-[3rem_1fr] lg:grid-cols-1 gap-5 lg:gap-0 pb-10 lg:pb-0">
                  {/* Node */}
                  <div className="relative z-10 flex lg:items-center lg:gap-3 lg:mb-6">
                    <span
                      className={`w-12 h-12 rounded-full border bg-dark-900 flex items-center justify-center ${
                        pink ? 'border-pink/40' : 'border-accent/40'
                      } shadow-[0_0_0_6px_#0a0a0a]`}
                    >
                      <Icon className={`w-5 h-5 ${color}`} aria-hidden />
                    </span>
                    <span className={`hidden lg:inline font-mono text-[11px] uppercase tracking-widest ${color}`}>
                      {String(i + 1).padStart(2, '0')} {stage}
                    </span>
                  </div>

                  {/* Stage card */}
                  <div className="rounded-2xl border border-white/[0.06] bg-dark-800/70 p-5 xl:p-6 flex flex-col h-full transition-colors duration-500 hover:border-white/15">
                    <span className={`lg:hidden font-mono text-[11px] uppercase tracking-widest mb-2 ${color}`}>
                      {String(i + 1).padStart(2, '0')} {stage}
                    </span>
                    <h3 className="font-display font-semibold text-lg text-text-primary leading-snug mb-2">{title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed mb-5">{body}</p>
                    <div className="mt-auto pt-4 border-t border-dashed border-white/10">
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-text-muted mb-1">
                        You get
                      </span>
                      <span className={`text-sm font-medium ${color}`}>{output}</span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>

          {/* What you never get */}
          <div className="mt-10 lg:mt-12 rounded-2xl border border-white/[0.06] bg-dark-800/40 px-6 py-5 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <span className="font-display font-semibold text-text-primary shrink-0">What you will not get</span>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {never.map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-text-muted">
                  <X className="w-4 h-4 text-pink/70 shrink-0" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </ScrollReveal>
  )
}
