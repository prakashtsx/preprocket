# Hosted development database

Run Next.js locally against preprocket-dev. The pinned CLI is initialized.
Do not push config.jsonc. Use the [hosted runbook](../specs/004-supabase-foundation/quickstart.md)
for linking, inventory, dry runs, approval, recovery and isolated verification.
All schema changes belong in migrations. Never reset this project.

## Development migration history

The standalone development project retains migration `20261222000500_coding_accounts`
from a retired branch. Its SQL remains outside the active migration set.
For future authorized comparisons, use a temporary CLI working directory
with a copy of `supabase/config.jsonc` and `supabase/migrations/`. Include
the verified `backups/2026-12-25-dsa/history/20261222000500_coding_accounts.sql`
in that temporary migrations directory. If the ignored copy is unavailable,
obtain the applied version from the authorized development history first.
Exclude the unapplied disable script. Never repair away the historical version.

Pass `--workdir <temporary-directory>` and `--remote=cnpohqjrcsawcsgrwskv`
to the pinned CLI for migration listing and `db push --dry-run --skip-vault`.
The December 26 comparison matched all six versions with zero pending changes.
The main checkout alone will still show the retired migration as remote-only.
