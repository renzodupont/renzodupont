import { Linkedin, Github, Mail, CalendarDays } from 'lucide-react'
import BlurText from '../BlurText'
import ScrollReveal from '../ScrollReveal'
import { profile } from '../../data/profile'

export default function ContactSection() {
  return (
    <ScrollReveal>
      <section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-4 text-center">
            <span className="font-mono text-xs text-accent uppercase tracking-widest">Contact</span>
          </div>
          {/* BlurText's root is an inline-flex span; centering comes from the parent. */}
          <div className="text-center mb-4">
            <BlurText
              text="Tell me what you're trying to ship"
              className="font-display text-3xl md:text-4xl font-bold text-text-primary"
              delay={0.05}
            />
          </div>
          <p className="text-text-muted text-center max-w-xl mx-auto mb-10 leading-relaxed">
            A stuck release, an AI workflow nobody trusts yet, or a system that needs a security look
            before launch. Book a short call or send an email with a few lines of context.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <a
              href={profile.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="card-glass rounded-2xl p-6 flex items-start gap-4 hover:border-accent/30 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                <CalendarDays className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="font-display font-semibold text-text-primary group-hover:text-accent transition-colors">
                  Book a 30-minute call
                </div>
                <p className="text-sm text-text-muted mt-1">Pick a time that works for you.</p>
              </div>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="card-glass rounded-2xl p-6 flex items-start gap-4 hover:border-pink/30 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-pink/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-pink" />
              </div>
              <div>
                <div className="font-display font-semibold text-text-primary group-hover:text-pink transition-colors">
                  Email me
                </div>
                <p className="text-sm text-text-muted mt-1 break-all">{profile.email}</p>
              </div>
            </a>
          </div>

          <p className="text-center text-xs text-text-muted mb-6">
            Based in {profile.location}. Working in {profile.languages}, with teams across the U.S. and
            Latin America.
          </p>

          <div className="flex justify-center gap-6">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-text-muted hover:text-accent transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-text-muted hover:text-accent transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </ScrollReveal>
  )
}
