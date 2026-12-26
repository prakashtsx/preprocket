# PrepRocket agent guidance

Read the [project constitution](.specify/memory/constitution.md) as the authoritative
engineering standard. Inspect existing code, relevant specifications and decisions first.
When resuming work or asked where we left off, read the newest entry in
[HANDOFF.md](HANDOFF.md) and check it against the current branch and working tree.

- For major work, specify and clarify outcomes, obtain approval, plan, break down tasks
  and run Spec Kit analysis before coding. Resolve conflicts with the human developer.
- Follow the approved stack and keep changes within scope.
- Use pnpm exclusively for dependencies and project scripts. The generated Next.js
  feedback instruction below uses npx --no-install only to invoke an installed CLI
  when feedback is warranted. It does not authorize package installation.
- Include relevant test tasks even when template examples label tests optional.
  Check the Definition of Done and report files changed, actual results, assumptions
  and open issues. Never report skipped checks as passing.
- Obtain explicit approval for significant decisions or destructive operations.
  Do not push, merge or deploy without user authorization.

### Feature 004 database work

- Follow [the isolated environment runbook](specs/004-supabase-foundation/quickstart.md).
  Keep Clerk as the sole identity provider and preserve owner RLS for every user operation.
- Use the pinned local Supabase CLI through pnpm. Require explicit project-specific
  approval for remote access, migrations, resets and production changes.
- Use isolated synthetic owners for live checks. Report sanitized counts only.
  Never store session state, traces, screenshots or credentials as test evidence.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
