/**
 * Selected client work, rendered as a bento grid (see SelectedWorkSection).
 *
 * Each project speaks twice: `headline` is for an owner (what changed for the
 * business), `stack` and `highlights` are for an engineer (how). Every claim
 * must be traceable to /resume, a live URL, or work Renzo can walk through.
 *
 * Rules: a portfolio, not a timeline (no dates, no "Present"); the current
 * employer never appears; no em dashes in any copy.
 *
 * Order and `size` are fixed together: on desktop the seven tiles fill a
 * 4 x 3 grid exactly (large = 2x2, wide = 2x1, small = 1x1).
 */

import type { CapabilityId } from './capabilities'

export type TileSize = 'large' | 'wide' | 'small'

export interface Project {
  slug: string
  company: string
  role: string
  size: TileSize
  /** One sentence for an owner: what changed. */
  headline: string
  /** Large and wide tiles only: short technical bullets. */
  highlights?: string[]
  /** Short technical line, shown on every tile. */
  stack: string[]
  capabilities: CapabilityId[]
  metrics?: { value: string; label: string }[]
  link?: { label: string; href: string }
}

export const projects: Project[] = [
  {
    slug: 'gargle',
    company: 'Gargle',
    role: 'Senior Engineer, IT & Development Manager',
    size: 'large',
    headline:
      'Took over a 15-platform stack nobody fully owned, cut what it cost by 75%, and made releases routine.',
    highlights: [
      'GitHub CI/CD, sandbox strategy, and test coverage standards on every release',
      'Review guardrails so junior engineers ship safely with Claude Code',
      'Org merges and splits run in-house with staged Apex batch migrations',
      'Led a 5-person development and analytics team',
    ],
    stack: ['Salesforce', 'Apex', 'GitHub Actions', 'Node.js', 'Python', 'AWS'],
    capabilities: ['pipelines', 'agentic', 'leadership'],
    metrics: [
      { value: '75%', label: 'less tech spend' },
      { value: '20%', label: 'better retention' },
      { value: '0', label: 'downtime on migrations' },
    ],
  },
  {
    slug: 'dental-marketing',
    company: 'DentalMarketing.net',
    role: 'Fractional CTO',
    size: 'wide',
    headline: 'Gave leadership and clients one view of campaign results they could trust.',
    highlights: [
      '.NET Web APIs as one governed data layer for executive and client dashboards',
      'Led a distributed team across India, Nepal, and the Philippines',
    ],
    stack: ['.NET', 'React', 'Angular', 'Salesforce', 'AWS'],
    capabilities: ['leadership', 'pipelines'],
    metrics: [{ value: '60%', label: 'faster call scoring' }],
  },
  {
    slug: 'honeygrid',
    company: 'HoneyGrid',
    role: 'Senior Software Engineer',
    size: 'small',
    headline: 'AI-generated landing pages and postcards, built for messy customer files.',
    stack: ['Cloudflare Workers', 'D1', 'R2', 'LLMs'],
    capabilities: ['agentic', 'security'],
  },
  {
    slug: 'dpp',
    company: 'Dental Purchasing Partners',
    role: 'Product Architect',
    size: 'small',
    headline: 'Staffing and referral apps with full audit logs and approval-gated payouts.',
    stack: ['React', 'Workers', 'Stripe', 'Audit logs'],
    capabilities: ['security', 'leadership'],
  },
  {
    slug: 'agency-ops',
    company: 'GOATcmo & C&B Partners',
    role: 'Migration & stack strategy',
    size: 'small',
    headline: 'Moved teams off tools they outgrew, and made the migration reusable.',
    stack: ['Data migration', 'Integrations'],
    capabilities: ['leadership', 'pipelines'],
  },
  {
    slug: 'openava',
    company: 'OpenAva',
    role: 'Founder',
    size: 'wide',
    headline: 'My own platform, where I run agentic engineering every day.',
    highlights: [
      'A Slack request opens a GitHub issue; a scheduled agent picks it up within the hour',
      'Self-hosted LLM workers run lead scoring without raising cloud costs',
    ],
    stack: ['PostgreSQL', 'TypeScript', 'React', 'Self-hosted LLMs'],
    capabilities: ['agentic', 'pipelines'],
    link: { label: 'getopenava.com', href: 'https://getopenava.com' },
  },
  {
    slug: 'credilit',
    company: 'Credilit',
    role: 'Fractional CTO',
    size: 'small',
    headline: 'Took a 40-year-old lender from phone calls to self-service. $20K+ saved a year.',
    stack: ['ASP.NET', 'Salesforce', 'Azure'],
    capabilities: ['leadership', 'security'],
  },
]
