/**
 * What Renzo takes ownership of. Each item is drawn from past client work
 * (see projects.ts), never from the current employer.
 *
 * Security stays on the engineering side of the line: no SOC 2 / audit
 * readiness or compliance consulting.
 */

export type CapabilityId = 'pipelines' | 'agentic' | 'security' | 'leadership'

export interface Capability {
  id: CapabilityId
  label: string
  title: string
  summary: string
  items: string[]
}

export const capabilities: Capability[] = [
  {
    id: 'pipelines',
    label: 'Pipeline ownership',
    title: 'Delivery pipelines that make releases boring',
    summary:
      'I take ownership of how code gets from a branch to production, so shipping stops depending on one person remembering the steps.',
    items: [
      'GitHub Actions CI/CD: build, test, and deploy workflows with required checks',
      'Branch protection, review requirements, and approval steps that match the team',
      'Release and migration scripting: staged, reversible, and tested before cutover',
      'Environment and sandbox strategy, with production data kept out of places it does not belong',
      'Resource and capacity planning: CI minutes, workers, hosting, and what to self-host',
    ],
  },
  {
    id: 'agentic',
    label: 'Agentic engineering',
    title: 'AI agents in the workflow, with guardrails',
    summary:
      'AI coding agents multiply output only when the pipeline around them catches what they get wrong. I set up both halves.',
    items: [
      'Agent orchestration: issue-to-pull-request flows, scheduled agents, chat-triggered tasks',
      'Guardrails for AI-written code: review gates, test floors, and scoped credentials',
      'Onboarding less-experienced engineers to ship safely with AI coding tools',
      'Self-hosted LLM workers for background jobs, to keep inference cost predictable',
      'Bring-your-own-key model design so client data and AI spend stay with the client',
    ],
  },
  {
    id: 'security',
    label: 'Security review',
    title: 'Security reviewed before it ships, not after',
    summary:
      'I review architecture, code, and day-to-day habits, then fix what matters most first and train the team so it stays fixed.',
    items: [
      'Architecture and code reviews focused on access, data flow, and secrets',
      'Audit logging on every user action in business-critical apps',
      'Separate test and live keys, and manual approval on anything that moves money',
      'Least-privilege access for people, services, and AI agents',
      'Team training: password managers, passkeys, phishing, and safe credential sharing',
    ],
  },
  {
    id: 'leadership',
    label: 'Technical leadership',
    title: 'The technical owner when there is not one',
    summary:
      'Fractional or project-based technical leadership: architecture decisions, vendor and team oversight, and someone accountable for delivery.',
    items: [
      'Technical assessments and roadmaps written for non-technical founders',
      'Architecture decisions documented so the next engineer understands why',
      'Oversight of development partners, contractors, and distributed teams',
      'Platform consolidation: cutting tools and spend without cutting capability',
      'Data migrations and tech-stack strategy when moving off a tool you outgrew',
    ],
  },
]
