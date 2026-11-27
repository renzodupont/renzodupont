/**
 * Single source of truth for identity, contact, and headline numbers.
 *
 * Framing: this single page is for scoped technical engagements outside Renzo's
 * full-time employment. Rules for every line of copy on it:
 *  - Never name the current employer, its systems, or its job title. The current
 *    employer appears only on the URL-only resume pages.
 *  - No availability or capacity claims ("available now", "20 hrs/week").
 *  - Security is offered as engineering practice (pipelines, guardrails, reviews,
 *    training), never as compliance / audit-readiness consulting.
 *  - Client work is a portfolio, not a timeline: no "Present", no overlapping dates.
 * Every number must be defensible and consistent with /resume.
 */

export const profile = {
  name: 'Renzo Dupont',
  title: 'Technical leader who gets it shipped',
  tagline: 'I take stuck technical work and get it shipped — with the pipelines and guardrails that keep it shipping.',
  subtitle:
    'Hands-on engineer and technical lead with 18+ years of experience. I own delivery pipelines, set up agentic engineering that teams can trust, and review systems for security before they ship.',
  location: 'Lehi, Utah',
  languages: 'English, Spanish',
  email: 'renzo@renzodupont.com',
  booking: 'https://calendly.com/renzo-startupp/30min',
  linkedin: 'https://www.linkedin.com/in/renzo-dupont-b9797941/',
  github: 'https://github.com/renzodupont',
} as const

/** Hero stats. Each traces to a line in /resume and needs no employer name. */
export const stats = [
  { value: '18+', label: 'Years shipping production systems' },
  { value: '15+', label: 'Platforms integrated under one owner' },
  { value: 'Zero', label: 'Downtime across org merges and splits' },
] as const
