# renzodupont.com — single-page repositioning plan

**Date:** 2026-11-27
**Status:** Draft, waiting on decisions in "Open questions"

## Goal

One page that sells Renzo as **the technical leader who gets things shipped, safely**, aimed at
scoped technical engagements that do not conflict with full-time employment at Vanta.
Resumes stay online but are reachable only by direct URL.

## What exists today (and what changes)

| Today | Problem | Change |
|---|---|---|
| Hero title "Salesforce & Software Engineer" | Reads as a job seeker for a Salesforce role, overlaps the Vanta job title | New headline around delivery + leadership |
| Header has a **Resume** button; `/resume` in `sitemap.xml` and `llms.txt` | Resumes are the front door | Remove from nav, sitemap, llms.txt; add `noindex` |
| Sections: Work, Approach, Stack, About, Testimonial, Contact | Organized around employers and a tech list | Organize around **capabilities**, with client work as proof |
| OpenAva and Credilit are headline projects | Not in the original list | Keep both, as smaller cards |

## Vanta safety rules (apply to every line of copy)

1. **Never name Vanta on the single page.** No "currently at", no employer logo, no current job title.
2. **Never describe Vanta's internal systems on the single page.** Capabilities are described from
   past client work, not from what you do at Vanta.
3. **Don't sell what Vanta sells.** Vanta's business is compliance automation (SOC 2, ISO 27001, HIPAA)
   and it has an auditor/consultant partner network. So the site does **not** offer "SOC 2 readiness",
   "compliance consulting" or "audit prep". Security shows up as *engineering practice*: secure
   pipelines, code-review guardrails, least-privilege access, audit logging, team training.
4. **No availability or capacity claims** ("full-time", "available now", "20 hrs/week"). The CTA is
   "tell me what you're trying to ship", nothing more.
5. **No dates that show overlapping current engagements.** Client work is shown as a portfolio
   (what was built), not a timeline with "Present".
6. **Contact via renzo@renzodupont.com only.** Not the Startupp address.
7. You check the PIIA / handbook for an outside-activities clause before this goes live. The site
   cannot fix a policy problem, only avoid creating a visible one.

## Positioning

**Headline (draft):** "I take stuck technical work and get it shipped — with the pipelines and
guardrails that keep it shipped."
**Sub:** "Technical leader and hands-on engineer, 18+ years. Delivery pipelines, agentic engineering,
and security-minded teams."
**CTA:** "Start a conversation" → mailto.

## Page structure (single page, anchor nav)

1. **Hero** — headline, sub, CTA, photo. Three proof stats that need no employer name
   (18+ years · 15+ platforms integrated · 5-person team led).
2. **What I do** — three pillars, each with 4–5 concrete capabilities:
   - **Pipeline ownership** — GitHub Actions CI/CD, branch rulesets and approvals, release scripting,
     sandbox/environment strategy, resource and capacity planning.
   - **Agentic engineering** — agent orchestration (scheduled agents, issue-to-PR flows, Slack-driven
     agents), guardrails for AI-written code (review gates, test coverage floors, scoped credentials),
     local/self-hosted LLM workers to control cost.
   - **Security-minded delivery** — security reviews of architecture and code, audit logging,
     staging-vs-production key separation, manual approval on money movement, credential hygiene,
     team training (password managers, phishing, passkeys).
3. **Selected work** — per client, weighted:
   - **Gargle** (largest card) — sole owner of a 15+ platform stack; zero-downtime org merges;
     GitHub CI/CD + sandbox strategy; AI-coding guardrails for junior engineers; 75% spend cut.
   - **DentalMarketing.net** (large) — fractional CTO; reporting platform on .NET APIs; distributed
     team across 3 countries; 60% call-scoring efficiency.
   - **HoneyGrid** (medium) — generative-AI content pipelines on Cloudflare (Workers, D1, R2, KV);
     landing-page and postcard authoring; upload-import hardening.
   - **Dental Purchasing Partners** (medium) — staffing marketplace + referrals app; audit log on
     every action, staging payment keys, manual payout approval, payroll integration scaffolding.
   - **GOATcmo** (small) — moved an agency's operations off ClickUp; the one-off migration script
     became a reusable integration.
   - **C&B Partners** (small) — *needs your description* (see open questions).
4. **How I work** — short: scoped engagements, written plan first, pipeline and guardrails before
   features, handoff docs so the team owns it after.
5. **Contact** — email, LinkedIn, GitHub.

No Stack wall, no Testimonial section unless you have a quote from one of the listed clients.

## Resume isolation (technical)

- Remove the Resume button from `Header.tsx` (desktop + mobile).
- Remove `/resume` from `public/sitemap.xml` and `public/llms.txt`.
- Add `<meta name="robots" content="noindex, nofollow">` on all resume routes (via `PageMeta`).
- Add `public/_headers` with `X-Robots-Tag: noindex` for `/resume*` and `/resumes/*` (the PDFs).
- Do **not** add resumes to `robots.txt` Disallow: that blocks crawlers from seeing `noindex`
  and advertises the paths.
- Request removal of already-indexed resume URLs in Google Search Console after deploy.

## Files touched

`src/data/profile.ts`, `src/data/projects.ts` (rewrite), new `src/data/capabilities.ts`,
`src/components/sections/*` (replace Approach/Stack/Testimonial with Capabilities + HowIWork),
`src/components/Header.tsx`, `src/pages/HomePage.tsx` (meta + JSON-LD), `src/components/PageMeta.tsx`
(noindex prop), resume pages (noindex only), `public/llms.txt`, `public/sitemap.xml`, new `public/_headers`.

## Decisions (2026-11-27)

- **Resumes are out of scope.** They stay as they are: Renzo's own place to keep an up-to-date resume,
  export PDFs, or share live if needed. The only resume change is URL-only access (nav, sitemap,
  llms.txt, noindex).
- **Security = engineering practice only.** No SOC 2 / audit-readiness / compliance consulting offer.
- **Work shown:** Gargle, DentalMarketing.net, HoneyGrid, GOATcmo, Dental Purchasing Partners,
  C&B Partners, plus **OpenAva** and **Credilit**. myHANA is left off.

## What the Vanta documents say (read 2026-11-27)

Sources: offer letter (Aug 17, 2026) and the 2025 Employee Handbook. The PIIA was not available.

- **Offer letter:** no outside work "that would create a conflict of interest with the Company."
  Not a blanket ban.
- **Handbook, Outside Employment:** other jobs are allowed; **self-employment counts as outside
  employment.** Prohibited: work during Vanta working time, using Vanta tools or equipment, work that
  hurts performance, and work that **directly or indirectly competes with Vanta's business or interests.**
- **Handbook, Conflicts of Interest:** prohibited to act as a consultant to a **supplier, customer,
  competitor, or any business that does business with Vanta.** If in doubt you **must disclose to the
  People Team**; failing to disclose is itself a violation.
- **Handbook, Social Media:** covers personal websites and blogs, whether or not Vanta is named. Don't
  imply you speak for Vanta; don't post Vanta confidential information (which includes nonpublic
  systems and technology).

What this means for the site:
- The rules above already match the "Vanta safety rules" section; the compliance-consulting exclusion
  is the one that matters most, since Vanta sells compliance.
- Every client named on the page should **not be a Vanta customer or supplier**. Early-stage SaaS and
  healthcare companies are Vanta's core market; check each one before launch.
- Strongly recommended before launch: a short written disclosure to the People Team describing the
  site and the kind of side work (scoped engineering and technical leadership, outside Vanta hours,
  own equipment, no compliance consulting). A "no conflict" reply in writing is the real protection.

## Resolved

- GOATcmo and C&B Partners share one card: data migration and tech-stack strategy.
- CTA: the existing booking link (calendly.com/renzo-startupp/30min) plus email.
- No resume page is touched in this round; noindex is applied with `public/_headers` only.
- Built 2026-11-27.
