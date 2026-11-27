import { GitBranch, Bot, ShieldCheck, Compass, type LucideIcon } from 'lucide-react'
import BlurText from '../BlurText'
import ScrollReveal from '../ScrollReveal'
import { capabilities, type CapabilityId } from '../../data/capabilities'

export const capabilityIcons: Record<CapabilityId, LucideIcon> = {
  pipelines: GitBranch,
  agentic: Bot,
  security: ShieldCheck,
  leadership: Compass,
}

export default function CapabilitiesSection() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <span className="font-mono text-xs text-accent uppercase tracking-widest">What I take on</span>
        </div>
        <BlurText
          text="The work that usually has no owner"
          className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4"
          delay={0.05}
        />
        <p className="text-text-muted max-w-2xl mb-12 leading-relaxed">
          Most teams can write features. What stalls them is everything around the features: how code
          ships, who checks what the AI wrote, and whether anyone looked at security before launch. That
          is the part I own.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap, i) => {
            const Icon = capabilityIcons[cap.id]
            const pink = i % 2 === 1
            return (
              <ScrollReveal key={cap.id}>
                <article className="card-glass rounded-2xl p-6 md:p-8 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        pink ? 'bg-pink/10' : 'bg-accent/10'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${pink ? 'text-pink' : 'text-accent'}`} />
                    </div>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-widest ${
                        pink ? 'text-pink' : 'text-accent'
                      }`}
                    >
                      {cap.label}
                    </span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-text-primary mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-6">{cap.summary}</p>
                  <ul className="space-y-2.5 mt-auto">
                    {cap.items.map(item => (
                      <li key={item} className="flex gap-3 text-sm text-text-secondary leading-relaxed">
                        <span
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${pink ? 'bg-pink' : 'bg-accent'}`}
                        />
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
