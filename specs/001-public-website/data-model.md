# Public content and state

These are local TypeScript records and transient UI states for [Feature 001](spec.md).
No schema migration, account record, private data, endpoint or server write is needed.

| Record | Fields and relationships | Invariants |
| --- | --- | --- |
| Preview | `Preview.slug` (stable slug), `Preview.title` (title), `Preview.area` (area), `Preview.topic` (topic), `Preview.summary` (summary), `Preview.steps` (ordered explanation or worked steps), `Preview.rights` (rights), `Preview.status` (status) | Unique slug and nonempty content. Each preview belongs to one area, DSA or core CS. Only published items reach public output. |
| Rights | `Rights.classification` (original or licensed), `Rights.owner` (author or owner), `Rights.reviewEvidence` (review evidence), `Rights.sourceUrl` (source URL), `Rights.attribution` (attribution) | Review rights before publication. Include source URL and attribution when required. Display required credit and source. Keep private approval records out of client output. |
| Capability | `Capability.key` (stable key), `Capability.label` (label), `Capability.description` (description), `Capability.status` (status), `Capability.destination` (optional destination), `Capability.previewArea` (preview area) | Exactly five areas from FR-013. Preview only requires a matching published sample. Upcoming has no live link. Available requires a verified working destination. |
| FAQ | `FAQ.key` (unique key), `FAQ.question` (question), `FAQ.answer` (answer), `FAQ.order` (display order) | Cover all eight FR-015 topics. Pricing and account availability agree with the capability list. |
| Company | `Company.name` (unique display name), `Company.order` (display order) | Nine required names. Company.logo stores a local SVG path and Company.width sets optical sizing. Keep source and license records with the files. Review additions. Include disclaimer with list, never attach placement figures. |
| Public link | `PublicLink.label` (label), `PublicLink.destination` (destination), `PublicLink.kind` (kind), `PublicLink.verified` (verification status) | Footer uses only the two internal policy destinations. Include only verified external URLs or approved contact channels. No dummy anchors. |
| Policy page | `PolicyPage.kind` (kind), `PolicyPage.title` (approved title), `PolicyPage.content` (content), `PolicyPage.revision` (revision), `PolicyPage.approved` (approval status) | One approved version per policy at launch. Match actual storage and access practices. Missing approval blocks publication. |
| Theme | `Theme.preference` (browser-local light or dark) | Missing or invalid value resolves to dark. A successful change persists when allowed. Storage failure keeps current-view behavior. No account association. |

## Editorial flow

Draft → owner review → published → withdrawn. A changed sample requires fresh review.
Keep unreleased material out of published bundles and page metadata. Validate unique keys,
internal references, nonempty content, valid source links and availability consistency
before build. A withdrawn or missing selection returns to the list with an explanation.
No live editor is included. Future content systems can map reviewed records onto these
fields at the read boundary without exposing service-specific types to the UI.

## Proposed original samples for owner approval

- **DSA · Binary search.** Locate 14 in the sorted sequence 3, 7, 11, 14, 19.
  Explain why comparing with 11 discards the lower half, then locate 14 at zero-based
  index 3. End with an absent-target example and the sorted-input precondition.
- **Core CS · Database transactions.** Follow a fictional library checkout that records
  a loan and updates copy availability. Explain how rollback prevents conflicting records
  if the second change fails. Include a short prediction question and explanation.

These are outlines awaiting approval. Neither describes an actual employer interview.

## Interaction states

- Explore renders list → selected preview → list. Use an inline disclosure with a
  stable accessible name and return focus to the trigger. Empty list, unavailable item,
  pending navigation and failed render have distinct messages. Retry clears errors
  after success. Exercise failures through isolated fixtures without artificial delays
  or public test switches.
- Navigation starts closed. Opening exposes the mobile menu, Escape returns focus,
  navigation closes it and resizing removes stale traps. FAQ disclosure state is local, either one question key or the empty string.
  Pausing the marquee persists for the current page. Reduced motion overrides autoplay.
- Feature 001 ships the account-unavailable state only. All account links disclose
  Coming soon and lead to informational pages. No credential intake or fake session.
  Live signed-out, authenticated, expired and unavailable-service behaviors belong to
  the future integration tests in Story 3. No client-supplied role or status is trusted.

### Explorer presentation state

Ten ordered examples have a unique title, category, Lucide icon and demo renderer.
They are independent of Capability and Preview publication records. DSA Practice
is initially selected. Changing selection discards the previous demo state
(subject, response, roadmap step, timer, answers, interview script or notes).
The Ripple animation survives selection without restarting. No progress, answer or bookmark leaves
the page. Analytics, conversation and recruitment stages are fictional illustrations.

### Local presentation records

- Journey stages are ordered icon, title and description records. Their positions,
  glow and numbers are presentational. They are not stored completion data.
- FAQ keys are purpose, pricing, companies, beginners, areas, progress, assessments
  and previews. The mascot reflects local disclosure and visibility state only.
- Contributor records in content/public/contributors.ts contain name, role,
  description, photo, shape, optional achievement and optional verified HTTPS
  links for LinkedIn, GitHub or a website. Order and mapping are fixed for review.

| Contributor | Photo | Mask |
| --- | --- | --- |
| Kaish | /kaish.png | Lavender butterfly |
| Ravi Kishan | /ravi.png | Peach arch |
| Vishnukant | /vishnu.png | Pastel yellow capsule |
| Sonu | /sonu.png | Sky-blue stacked silhouette |

Source filenames and details come from the owner. Verify all four achievement claims and
record consent separately before release. Never store private consent documents
in public assets. No accounts, database records or external lookups are required.
