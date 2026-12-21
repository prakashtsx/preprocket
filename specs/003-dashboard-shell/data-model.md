# Dashboard information model

Design for readonly TypeScript inputs. No tables, migrations, public endpoints, background jobs or preparation writes. Production supplies only verified identity and availability information. All populated preparation examples belong in tests.

## Ownership and state

Use the verified Clerk owner ID for the snapshot and every private record. Resolve relationships by owner and stable record ID. Reject mismatches before rendering. Keep private records out of shared caches, URLs, cookies and logs. Discard the entire snapshot on owner change. Future adapters validate untrusted inputs at the boundary before constructing these types.

Each section has one explicit state. Unavailable means no source, pending means an actual read, empty means a successful read with no records, ready carries values, partial carries known fields and unavailable fields, failed carries a safe reason and optional retry. Pending resolves to empty, ready, partial or failed. Retry returns to pending. A known zero remains a value. Do not infer inactivity from missing coverage.

## Records

| Record | Fields and relationships | Validation |
| --- | --- | --- |
| Student | Owner, display name, avatar, placement goal reference, target company labels, time zone, private visibility | Only matching identity, neutral fallback, no email fallback or public mode |
| Goal and daily mission | Goal ID, desired outcome, target with unit, optional deadline, local mission date, task IDs, labels, status and optional destination | Positive targets, same-owner references, only available internal destinations. General suggestions carry no assigned status |
| Topic and item progress | Subject, topic ID, item ID, kind, optional difficulty, attempt IDs, correctness, duration, completion, revision, last activity and resume reference | Unique attempts, nonnegative timed duration, distinguish ungraded, incomplete and unknown. Completed work cannot resume |
| Study event | Event ID, instant, local calendar date, time zone, activity kind, related item or assessment | Count unique qualifying IDs once. Exclude visits, navigation and duplicate events |
| Coding profile | Platform, username, validated platform profile URL, connection and sync state, last successful sync | One profile per owner and platform. Allow only HTTPS links on the matching platform host. No identity inferred from email |
| Coding snapshot | Profile reference, observation time, solved total, difficulty counts, dated activity and contest rating | Independent optional measures. Counts are nonnegative integers. Never sum overlapping platform totals into unique problems |
| Recognition | ID, type, criterion, evidence references, progress, optional award date, XP and acknowledgement | Distinguish streak, badge, challenge, personal record, milestone and goal reward. Earned status requires qualifying evidence. Never award for visits |
| Note and bookmark | ID, resource reference, created and updated times, private text for notes | Owner-only, unique bookmark per owner and resource. No editor or note body in dashboard payload |
| Mock attempt | Attempt ID, assessment, comparison group, completion time, score, scale and unit | Valid scale and in-range score. Compare only completed attempts from the same group and scale |

## Derived views and transitions

- Resolve the next step from the latest valid unfinished item, then the first available incomplete daily task, then general advice linking to subjects. The profile card reuses the same owner, goal, coding, recognition and streak summaries.
- Use [FR-008](spec.md#functional-requirements) for the seven subject measures. Divide correct by graded attempts, timed duration by timed attempts and distinct completed items by known scope. Suppress unknown or zero denominators. Show units, sample size and period. Use the two most recent comparable mock results for change.
- Derive heatmap, descending recent activity and streak from the same deduplicated events. Group by calendar date in one student time zone. Count backwards from today or yesterday if today is confirmed empty. Stop on a confirmed gap. If coverage cannot establish the run, show unavailable. Test midnight and daylight-saving boundaries.
- Connection states are unavailable, disconnected or connected for LeetCode, GeeksforGeeks and CodeChef. Connected sync can be updating, current, stale or failed. Success replaces the timestamp. Failure retains the last successful reading with a warning. Feature 003 always reports unavailable in production.
- Future recognition can progress from unearned to in progress to earned. Acknowledged celebrations must not replay. No issuance or acknowledgement persistence in this feature.
- Shell state is separate. Desktop defaults expanded. Compact and expanded persist on explicit selection. Mobile always starts closed. Menus, focus and drawer state last only for the interaction.

## Portfolio read model

One verified owner per snapshot. Private profile fields and optional card preferences are distinct from identity. Platform records reference CodingProfile and CodingSnapshot and include active dates, streaks, submissions, topic counts, contest history and sync attempts. Summary counts are supplied by a trusted aggregator. Never add platform streaks, infer zero for gaps or confuse totals with distinct problems. Window dates use ISO calendar keys. A known zero differs from an absent value.

External awards require an owner, unique ID, source ID and platform, name, category, description, provenance and verification state. Earned date, authorized art, external URL, sync status and timestamp are independent. Native progress links the catalog key to evidence, optional XP, criteria, progress, earned date and celebration state. No evaluator. Demo records are local to preview tooling.

Card reads the same private snapshot. Selected skills, target companies, completed study topics and overall study streak are optional. Only verified native preparation milestones count on the placement variant. Variant selection is ephemeral.
