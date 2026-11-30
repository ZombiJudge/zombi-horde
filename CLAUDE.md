# Zombi Horde

Self-hosted Discord bot that adds or removes roles for hundreds of members at once, from a local browser panel or `/rolebatch`. Version 1.1.0, Node 24+, no dependencies. It may later fold into zombi.dev (undecided): see `PORTING.md`, and keep `src/core` free of Discord and disk code.

## Commands (PowerShell, Windows 11)
- `npm test`: must pass before any pull request.
- `npm run demo`: panel at http://127.0.0.1:4647 with 900 fake members, no Discord. Use it to check UI changes.
- `npm start`: real bot with the token in `data/.env`. Ask first: only one copy may run per token.
- `npm run check:discord`: ask first. It connects with the real token and prints member usernames. Never pass `--write` without the owner's OK.
- `npm run release` and `gh release create ... --repo ZombiJudge/zombi-horde`: the owner's steps (`docs/setup-guide.html`, section 6). `release.js` needs the `zip` CLI, so it doesn't build on Windows yet.

## Product rules
- Never guess a name, and never apply anything without a preview.
- Keep `members-search` labeled experimental.
- Windows and Mac zips both ship: keep `.gitattributes` line endings and the `.command` exec bit.
- Releases also ship `zombi-roles-*` copies of the update files, and `src/paths.js` moves old `Zombi Roles` data folders. Keep both so copies installed before the rename still update.
- Design and writing rules: `docs/design.md`. Never use the em dash (a test enforces it).

## Secrets and member data
- Never read, print or commit `data/` (token, batches, chats) or `~/.zombi-roles/release-key.pem`. If a task needs one, the owner runs it.
- Never rotate the release key: installed copies would stop accepting updates.
- Public repo: no real member names, IDs or server IDs in code, tests or docs. Use made-up names.

## Git
- One branch per task (`feat/...`, `fix/...`, `docs/...`), PR with `gh pr create`. The owner merges; never merge, force-push or `reset --hard`.

## Working with the owner
- Short replies, lead with the answer. One command per code block, in PowerShell.
- Decisions go in `PORTING.md`, `docs/` or the PR description. There is no status file: GitHub PRs and releases are the record.
