# PrepRocket Constitution

PrepRocket helps students prepare for placements at service companies, multinationals and
other software engineering employers. Decisions must serve students using a live product
over time, including those who rely on existing resources and saved progress.

MUST and MUST NOT are binding. SHOULD identifies a recommended practice. Explain any
departure from a recommendation in the plan or review. MAY permits a choice.

## Core Principles

### I. Approved technology

- Use Next.js App Router with strict TypeScript and Tailwind CSS. Use Clerk
  for identity, Supabase PostgreSQL and Storage for persistence, the Supabase JavaScript
  SDK for application database operations and Zod for input validation.
- Use shadcn/ui for accessible, functional application components. Magic UI is the
  primary library for visual enhancements and animation. Use Motion only where an
  approved component requires it.
- Import only components required by an approved feature specification. Before adopting
  a third-party component, verify its license, attribution requirements and compatibility
  with the current stack and dependencies. Record the findings in the feature plan.
- Use pnpm, Vitest, Playwright, GitHub, GitHub Spec Kit and Vercel for package management,
  unit tests, end-to-end tests, version control, development workflow and deployment.
  Dependencies MUST have stable, compatible releases. Add them only when needed.
- Prisma, Auth.js, Better Auth, Supabase Auth and separate backend services MUST NOT be
  introduced without explicit human approval. Record stack changes under XIV and amend
  any conflicting rule before adoption.

### II. Specify before building

Every major feature MUST have an approved specification defining the student or operator
need, scope, exclusions and measurable acceptance criteria before implementation design.
Resolve consequential ambiguities with the human developer. Produce a plan and small,
independently verifiable tasks. Keep all three aligned with actual behavior. Implement
only approved scope. Minor fixes and small improvements MAY use a brief issue or review
note with expected behavior and verification. Changes to access boundaries or data
ownership require the full workflow because they can affect other users.

### III. Maintainable modular monolith

Maintain one modular Next.js application. Separate presentation, business rules and data
access. Use Server Components by default and limit Client Components to boundaries needing
interactivity or browser APIs. Use meaningful names, strict types and readable control flow.
Organize by feature where it clarifies ownership. Share stable components and utilities
when behavior repeats. Apply DRY, KISS and SOLID pragmatically. Follow YAGNI by avoiding
speculative abstractions, premature optimization and work without a current requirement.

### IV. Accessible, cohesive learning experience

Use a minimal, professional SaaS design system with shared typography, spacing, colors,
icons and interaction patterns across pages. Support light and dark themes and mobile,
tablet and desktop layouts. Follow WCAG practices for semantics, contrast, keyboard use,
visible focus, labeled fields and accessible validation feedback. Specify and verify
loading (including skeletons where useful), empty, error, success and recovery states.
Both libraries MUST follow the same global design tokens and interaction conventions.
Use shadcn/ui for controls such as forms, dialogs and menus. For approved visual features,
use Magic UI for premium landing page experiences, background patterns, bento grids,
animated statistics and interactive cards. Subtle dotted or grid backgrounds SHOULD be
preferred where they improve visual structure without reducing readability.

Keep learning interfaces distraction-free. Navigation SHOULD make the next learning
action apparent. Avoid excessive animation, gradients and clutter. Respect
`prefers-reduced-motion` by removing nonessential motion and providing equivalent static
content. For example, show the final statistic immediately. All information and actions
MUST remain available without animation or hover.

Verify enhancements in both themes and across supported screen sizes. Preserve keyboard
access, focus visibility and contrast. Reuse shared styles and isolate interactive code
to keep components maintainable. Check client JavaScript cost and rendering performance
before accepting an effect that could slow a learning task.

### V. One trusted identity

Clerk MUST be the sole provider of authentication, sessions and user management. Support
Google and email sign-in with themed Clerk components. Protect routes and operations
with Clerk server utilities. Use Clerk user IDs as canonical external identifiers and
store application profiles in Supabase only when needed. Derive identity and any required
role checks from trusted server data. Never accept client assertions of identity or
administrative privilege. Handle sign-in failure, expiry and access denial with safe
recovery paths. Verify Clerk webhook signatures before processing and make retries
idempotent if webhooks are introduced.

### VI. Database and file integrity

- Use the official Clerk–Supabase third-party integration so Supabase trusts verified
  Clerk tokens. Enable Row Level Security (RLS) on every exposed application table.
  Base policies on verified Clerk claims and authorized relationships. Deny access
  without a matching grant. Ordinary user operations MUST preserve RLS.
- Use version-controlled SQL migrations, consistent names, explicit relationships,
  constraints and query-driven indexes. Regenerate TypeScript database types after
  schema changes. Use transactions for changes that must succeed or fail together.
- Preserve existing user data. Document migration verification and recovery before
  rollout. Destructive changes require explicit human approval.
- Store authorized educational resources and files in Supabase Storage. Define and
  test policies for reading, uploading, replacing and deleting objects by audience.

### VII. Security and privacy by design

Identify sensitive data, actors, permissions and abuse risks during planning. Validate
untrusted inputs with Zod at server boundaries. Authenticate and authorize each protected
operation, checking ownership or an explicit permission before mutation or deletion.
Use least privilege and apply rate limits and abuse controls where risk warrants them.
Keep Clerk secrets and privileged Supabase credentials in server-only environment
variables. Never expose them to clients or commit secrets or sensitive configuration.
Maintain a documented, placeholder-only .env.example as variables are introduced.
Minimize student data collection and exclude sensitive information from logs and errors.

### VIII. Verification with evidence

Use Vitest for critical business rules and Playwright for important end-to-end journeys.
Include regression tests for significant fixes. Exercise applicable loading, empty,
failure, success and boundary cases. Test authentication, authorization, database
operations and RLS against an isolated test environment. For private resources verify
owner access and denial for signed-out users and a second user, including direct data
and storage operations. Check restricted actions with and without the required role.
Record actual results. Never claim an unexecuted check passed, ignore failures or
suppress errors to satisfy a gate.

### IX. Reliable, measured performance

Handle network failures and unexpected errors with useful feedback and safe recovery.
Minimize client JavaScript, avoid redundant requests, queries and renders, and optimize
images and static assets. Bound growing results with pagination. Choose fetching and
caching based on freshness and access scope. Never share private responses across users.
Use measured bottlenecks and actual query patterns to justify optimizations and indexes.
Prefer the simplest infrastructure that meets demonstrated needs.

### X. Reviewable Git history

Use feature branches for major changes, small focused Conventional Commits and the pnpm
lockfile committed with dependency changes. Do not mix package managers or change
unrelated files. Review changes before merging to main and keep main deployable.
Destructive Git operations require explicit approval. Agents MUST have user authorization
before pushing, merging or deploying. A passing check does not grant that authorization.

### XI. Documentation close to the work

Update affected README instructions, specifications, architecture notes, environment
setup and AGENTS.md alongside changes. Explain significant decisions and trade-offs,
important database relationships, access policies and non-obvious business rules.
Document required variables without values that expose secrets. Link to a single
authoritative explanation where possible to prevent conflicting copies.

### XII. Trustworthy educational material

Publish only original or appropriately licensed material. Respect intellectual property
and platform terms. Record sources, attribution and links as required. Verify questions,
answers and explanations before release. Never invent placement statistics, employer
facts or interview experiences. Keep topics, difficulty and resource categories
consistent. Separate editable learning content from presentation so corrections and
routine updates do not require application logic changes.

### XIII. Human-directed AI assistance

Agents MUST inspect the repository, this constitution, relevant specifications and
approved decisions before editing. Clarify material uncertainty and obtain human approval
for significant technical or product choices. Avoid needless dependencies, unrelated
edits and unjustified rewrites. Verify APIs and capabilities before relying on them.
Report changed files, actual verification results, assumptions, limitations and open
issues accurately. Explain important choices in language a student developer can review
and maintain. The human developer has final decision authority.

### XIV. Evolution beyond the MVP

The MVP defines initial scope. New capabilities MAY follow independent specifications,
plans and tasks. Use feedback to guide enhancements, redesigns and deprecations. Keep
module boundaries local to limit unrelated changes and preserve compatibility where
practical. Document transitions for affected users and data. Update specifications,
tests and documentation with requirements. Additional technologies, integrations and
services require a documented product need, architectural decision and human approval.
Microservices or distributed infrastructure also require evidence that the existing
architecture cannot meet the need. Do not implement hypothetical extensions.

## Workflow and Review

1. **Specify and clarify.** Use Spec Kit to describe outcomes before solutions. Explicitly
   request relevant tests in the specification and identify observable acceptance cases.
2. **Plan.** Run the Constitution Check before design and again after design. Record
   applicable principles, access rules, privacy risks, failure states, migration needs,
   verification strategy and any decisions requiring approval. Explain exclusions.
3. **Break down and analyze.** Map criteria to implementation and verification tasks.
   Run Spec Kit analysis across the specification, plan and tasks before coding. Resolve
   conflicts, missing coverage and material uncertainty before proceeding.
4. **Implement and review.** Work within approved scope. Revisit affected artifacts and
   repeat analysis when scope changes. Reviewers MUST compare the diff and evidence
   against the approved criteria and this constitution. Block unresolved violations.

## Definition of Done

A feature is ready for human review only when all applicable items are satisfied.
Record evidence in the review and explain any inapplicable item.

- [ ] Approved requirements and measurable acceptance criteria are met and traceable
      to verified behavior. The implementation complies with this constitution.
- [ ] Relevant tests pass, including applicable regression, security, authorization,
      ownership and data isolation checks.
- [ ] Responsive layouts, both themes, accessibility and loading, error, empty and
      success states have been verified for affected interfaces.
- [ ] For visual enhancements, verify reduced-motion behavior, design consistency and
      performance. Confirm third-party license and compatibility checks where applicable.
- [ ] Linting, strict TypeScript checks, relevant tests and the production build have
      actually passed before merge. Missing or blocked checks remain open.
- [ ] Required migrations, generated types, specifications and documentation are current.
      Known limitations and unresolved issues are recorded. None blocks acceptance.
- [ ] The focused diff and verification evidence are available for human review.

## Governance

This constitution governs all future specifications, plans, tasks, implementations and
code reviews. It takes precedence over conflicting templates, examples and project
conventions. AGENTS.md provides operational guidance. A justification in a plan cannot
waive a mandatory rule.

Every amendment MUST explain the need, proposed wording, impact and transition steps.
Review affected specifications, plans, tasks, templates, agent guidance and documentation.
Record required updates and obtain explicit human approval before adoption. Apply the
approved changes together, preserve the original ratification date and update the last
amended date and version. Review compliance during planning and before every merge.

Use semantic versioning. MAJOR removes or incompatibly redefines a principle or rule.
MINOR introduces a principle or section or materially expands compatible guidance.
PATCH clarifies wording or corrects errors without changing obligations.

**Version**: 1.1.0 | **Ratified**: 2026-12-16 | **Last Amended**: 2026-12-16
