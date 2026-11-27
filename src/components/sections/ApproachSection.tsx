import BlurText from '../BlurText'
import ScrollReveal from '../ScrollReveal'

/**
 * How an engagement runs. Deliberately says nothing about hours or availability.
 */
const steps = [
  {
    title: 'Scope it in writing',
    body: 'A short written plan before any code: what done looks like, what is out of scope, and what could go wrong. You approve it, and it becomes the checklist.',
  },
  {
    title: 'Pipeline and guardrails first',
    body: 'Before features, I make sure there is a safe way to ship them: CI, review rules, separate environments, and secrets that live where they should. Everything after goes faster because of it.',
  },
  {
    title: 'Ship in small, visible steps',
    body: 'Small pull requests, short written updates, and working software you can click on early. No disappearing for a month and coming back with a big reveal.',
  },
  {
    title: 'Review for security as I go',
    body: 'Access, data flow, and secrets get reviewed while the system is being built, not in a panic before launch. The findings and fixes are written down.',
  },
  {
    title: 'Hand it off so you own it',
    body: 'Documentation, a walkthrough, and training for whoever runs it next. The goal is that you never need me to keep it running.',
  },
]

export default function ApproachSection() {
  return (
    <ScrollReveal morphTransition>
      <section id="approach" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-4">
            <span className="font-mono text-xs text-accent uppercase tracking-widest">How I work</span>
          </div>
          <BlurText
            text="Getting it done, without the drama"
            className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4"
            delay={0.05}
          />
          <p className="text-text-muted max-w-2xl mb-12 leading-relaxed">
            Every engagement is scoped, with clear deliverables and a clean handoff. Here is how it runs.
          </p>

          <ol className="space-y-8">
            {steps.map(({ title, body }, i) => (
              <li key={title} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="font-mono text-sm text-accent/70 pt-1">{String(i + 1).padStart(2, '0')}</span>
                <div className="border-b border-white/5 pb-8">
                  <h3 className="font-display font-semibold text-lg text-text-primary mb-2">{title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed max-w-2xl">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </ScrollReveal>
  )
}
