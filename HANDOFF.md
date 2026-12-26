# PrepRocket · Current handoff · 2026-12-26

**Feature 005 — DSA Preparation** is on `005-dsa-preparation`, based on
`004-supabase` at `9649632`. The owner approved a development checkpoint
for topic-wise preparation and persistent learning progress on this branch.
Merge and production deployment remain outside that approval.

## Where we stopped

- Open `/dashboard/dsa` with `pnpm dev`. Three animated cards lead to the
  topic grid and two coming-soon pages for patterns and companies. No questions
  on the landing page. Dashboard and Portfolio redesigns are deferred.
- [The bank](content/dsa/questions.json) contains the full pasted list across
  34 days and 14 topics. All 190 rows are retained. Six repeats share progress,
  giving 184 unique problems. Keep the 67 named companies as reference tags only.
  183 unique problems have practice links. Day 10, **Count Inversions 2**, needs
  the exact statement or URL. Keep it separate from Count Inversions for now.
- [DSA components and logic](features/dsa/) cover filters, company tags, notes,
  bookmarks, revision, self-reported completion, progress, streaks and heatmap.
  First completions count once per owner and question. Keep external account
  synchronization, code execution, submissions and AI out of scope.
- Company popovers use local logos and keep initials for Accolite, Directi
  and Media.Net. The hosted bank preserves all 67 original labels.

## Hosted development checkpoint

The owner approved the two DSA migrations and import on `preprocket-dev`
(`cnpohqjrcsawcsgrwskv`). Both applied. The database contains 184 questions,
14 topics and 67 company labels. The 188 topic, 186 pattern and 526 company
associations match the local bank. All ten new tables enforce RLS. Two
independent generations of the database types matched.

The archived `20261222000500_coding_accounts.sql` matched the hosted migration
after normalizing formatting. The [development history procedure](supabase/README.md)
kept it in an isolated working directory. All six versions matched there
and the final dry run was empty. Leave the historical data intact.

The hosted integration check used two synthetic Clerk owners. Completion,
bookmarks, notes and reviews survived a fresh session. Undo and redo
preserved first-completion activity. The other owner saw no change.
A one-time signed-in Chromium check confirmed progress, heatmap, streak and
saved state after navigation and refresh. The focused run passed 23 offline
tests, targeted ESLint and strict TypeScript. No production work or deployment.

Local recovery copies are in the ignored `backups/2026-12-25-dsa/` directory.
The archive predates the December 26 changes. Historical SQL is
stored separately for reference only. No credentials are included.

---

## Archived · Feature 001 handoff · 2026-12-16

**STOP at T031.** The owner approved T020. T001–T030 and T031a–i revisions are checked.
Home is assembled and awaits visual and structural approval. Do not start T032
or any further work until explicitly authorized.
Do not commit, push, merge or deploy without separate authorization.

Latest production checks passed (14 Vitest, 19 Playwright, lint, types, build).
See reports/footer/meteors.mp4 and reports/{footer,team,faq,journey,explorer}.
The footer keeps only legal destinations. Policy content is pending. Obtain owner
and contributor approval for all four portraits and labels before publication.

## Resume safely

- Use `git status -sb` and `git log -1` on `001-public-website` to identify
  the local checkpoint. The move from `app/page.tsx` to `app/(public)/page.tsx`
  is intentional. Test reports and recordings are local only.
- Read [AGENTS.md](AGENTS.md), [Constitution v1.1.0](.specify/memory/constitution.md),
  [spec](specs/001-public-website/spec.md), [plan](specs/001-public-website/plan.md)
  and [tasks](specs/001-public-website/tasks.md). Follow the installed Next.js guides.

## Completed and verified

- T001–T009 covered setup, dependency and license review, T005 approval, strict pnpm
  installation, isolated frozen install and tooling. Retain ESLint 9.39.5 (deprecated
  compatibility pin), eslint-config-next 16.5.1, Node 26.8.2, @types/node 26.6.12
  and pnpm 12.16.1. Keep `virtualStoreDirMaxLength: 60` for NTFS symlink resolution.
  Next uses Turbopack. Vite is for tests only.
- T010–T019 added three shadcn primitives, 13 reviewed Magic UI sources, shared
  tokens, theme controls, branding, public layout, navigation, mobile Sheet and footer.
  See [source notices](THIRD_PARTY_NOTICES.md).

## Current design and review

- Keep the fixed floating navbar, hero with dotted background and illustrated
  milestones, dashboard preview, company marquee, ten interactive previews,
  four-stage roadmap, mascot FAQ, contributor profiles and Meteors footer.
- Keep dark as the default, persistent themes, Geist and selective Caveat Brush.
  The latest revision removes per-section playback controls. Retain reduced
  motion and visibility safeguards. Earlier captures can show retired controls.
- Verify logo permissions and contributor consent before release. The achievement
  labels are owner-supplied. The examples do not represent live student activity.
- Explore, account notices at their destination routes, About, Contact and policies
  remain later work. Clerk, Supabase and functional dashboards are out of scope.
- Full release verification still includes 64 responsive combinations, 38 visual
  comparisons, 48 Lighthouse audits and the five-person usability exercise.
