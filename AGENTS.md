## Before any work

Read `docs/agents/domain.md` first, whatever the task and whether or not a skill is running. It points to the
glossary and the README sections to read, and lists the decisions every change here has to respect.

## Agent skills

### Issue tracker

GitHub Issues on the public repo 5ZYSZ3K/language-trainer, via `gh`. Each issue is worked on its own branch,
`spec/<number>-<slug>`, as Conventional Commits, checked locally because there is no CI, and merged into `main` by pull
request. See `docs/agents/issue-tracker.md`.

### Triage labels

The default label names (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), plus
GitHub's `bug` and `enhancement` as categories. Live scrapes, publishing, licensing and judging Czech are
`ready-for-human`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` at the root holds the domain language. The README holds the spec and the decisions
and `docs/adr/` the reasons of those that needed them. See `docs/agents/domain.md`.
