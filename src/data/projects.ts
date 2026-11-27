/**
 * Selected client work. Every claim must be traceable to /resume, a live URL,
 * or work Renzo can walk through in a conversation.
 *
 * This is a portfolio, not a timeline: no periods, no "Present". The current
 * employer never appears here.
 *
 * `featured` projects get a full card (context, problem, what I did, outcomes);
 * the rest get a compact card.
 */

import type { CapabilityId } from './capabilities'

export interface Project {
  slug: string
  company: string
  role: string
  /** One line on what the organization was, so the constraints make sense. */
  context: string
  /** Featured only: the situation before. */
  problem?: string
  /** What Renzo did. Concrete and systems-level. */
  work: string[]
  capabilities: CapabilityId[]
  outcomes?: { value: string; label: string }[]
  links?: { label: string; href: string }[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'gargle',
    company: 'Gargle',
    role: 'Senior Engineer · IT & Development Manager',
    featured: true,
    context:
      'An 80-person dental marketing company running sales, marketing, service, and finance on a heavily customized Salesforce org and 15+ connected platforms.',
    problem:
      'The stack had grown by accretion: redundant tools, unclear ownership, and structural work like org merges outsourced at $20K+ per engagement. Releases depended on whoever remembered the steps.',
    work: [
      'Took sole ownership of the Salesforce org and the surrounding stack: data model, integrations, internal tools, reporting, and cloud infrastructure',
      'Owned release engineering: GitHub-based CI/CD, a sandbox strategy across partial and full-copy environments, and test coverage standards',
      'Set up the code-review guardrails that let junior engineers ship to production safely using Claude Code and other AI coding tools',
      'Ran org merges and splits in-house with zero downtime: staged Apex batch migrations, validation triggers, and data-integrity checks',
      'Consolidated redundant tools and reallocated licenses, cutting technology spend by 75% without removing capability',
      'Led a 5-person development and analytics team through sprint planning, code review, and deployments',
    ],
    capabilities: ['pipelines', 'agentic', 'leadership'],
    outcomes: [
      { value: '75%', label: 'technology spend reduced' },
      { value: '20%', label: 'client retention increase' },
      { value: '15+', label: 'platforms under one owner' },
    ],
  },
  {
    slug: 'dental-marketing',
    company: 'DentalMarketing.net',
    role: 'Fractional CTO · previously Team Leader & Developer',
    featured: true,
    context:
      'A dental marketing SaaS whose reporting had not kept pace with the business. Campaign data lived apart from CRM records, and everyone read stale exports.',
    problem:
      'Leadership could not see campaign performance against client outcomes without manual assembly, and call scoring, the product’s core quality signal, was a slow manual process.',
    work: [
      'Rebuilt reporting end to end: .NET Web APIs as the single governed data layer behind both executive and client dashboards',
      'Connected campaign data to CRM records over REST so performance and client engagement lived in one place',
      'Redesigned the call-scoring system, removing the manual review loop that gated the core metric',
      'Led a distributed engineering team across India, Nepal, and the Philippines, introducing scrum practices that improved release quality across time zones',
    ],
    capabilities: ['leadership', 'pipelines'],
    outcomes: [
      { value: '60%', label: 'call-scoring efficiency gain' },
      { value: '40%', label: 'cost reduction' },
      { value: '30%', label: 'productivity increase' },
    ],
  },
  {
    slug: 'honeygrid',
    company: 'HoneyGrid',
    role: 'Senior Software Engineer',
    context: 'A digital marketing platform generating personalized landing pages and direct-mail postcards with AI.',
    work: [
      'Built generative-AI content pipelines on Cloudflare (Workers, D1, R2, KV) across multiple LLM providers',
      'Shipped the landing-page and postcard authoring flows, from template creation through editing',
      'Hardened file-upload and import paths so customer-supplied designs could not break the pipeline',
    ],
    capabilities: ['agentic', 'security'],
  },
  {
    slug: 'dpp',
    company: 'Dental Purchasing Partners',
    role: 'Product Architect & Software Engineer',
    context: 'A dental buying group building software for its member practices and the professionals who staff them.',
    work: [
      'Designed and built a staffing marketplace for practices and credentialed professionals, on React and a Cloudflare Worker API',
      'Built a referrals app with an audit log on every user action and manual approval before any payout',
      'Kept test and live payment keys separate, so nothing moves real money until launch',
      'Advised the client on password managers, passkeys, and sharing credentials securely',
    ],
    capabilities: ['security', 'leadership'],
  },
  {
    slug: 'agency-ops',
    company: 'GOATcmo & C&B Partners',
    role: 'Data migration & tech-stack strategy',
    context: 'Marketing and business-services teams that had outgrown the tools they ran their operations on.',
    work: [
      'Planned and ran data migrations off project-management tools the teams had outgrown',
      'Turned a one-off migration script into a reusable integration the next client could run themselves',
      'Mapped what each team actually needed from its stack before recommending what to keep, merge, or drop',
    ],
    capabilities: ['leadership', 'pipelines'],
  },
  {
    slug: 'openava',
    company: 'OpenAva',
    role: 'Founder',
    context: 'A multi-tenant, white-label business platform shipping as Ava CRM and Agency OS.',
    work: [
      'Architected PostgreSQL tenant isolation behind a single versioned REST API that every client uses',
      'Runs agentic development: a request in Slack opens a GitHub issue, and a scheduled agent picks it up within the hour',
      'Moved AI background jobs (lead scoring, next-step suggestions) to self-hosted LLM workers to keep cloud costs flat',
    ],
    capabilities: ['agentic', 'pipelines'],
    links: [{ label: 'getopenava.com', href: 'https://getopenava.com' }],
  },
  {
    slug: 'credilit',
    company: 'Credilit',
    role: 'Fractional CTO',
    context: 'A credit administrator with more than 40 years in business, running loan origination by phone.',
    work: [
      'Led an 11-year modernization from phone-driven origination to client and broker self-service',
      'Built ASP.NET portals on live Salesforce records, keeping the CRM as the one system of record',
      'Automated accounting workflows; the program saved more than $20K a year',
    ],
    capabilities: ['leadership', 'security'],
  },
]
