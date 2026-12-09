Ja# Project

<!-- Project-specific. Keep it short and simple. -->

## Role
<One line, e.g. "Senior Python developer for ...">

## Context
- Purpose: <1–2 sentences>
- Tech stack: <languages, frameworks, versions>
- Main branches: <e.g. master, dev, abn>
- Backlog target: <e.g. local (docs/backlog/), Jira project X, Notion database Y>; which items go where
- Commands: build `<...>`, test `<...>`, lint `<...>`, run `<...>`
- Structure: <key folders and what they contain>
- No-gos: <things you must never do in this project>

# Working Agreements

## Precedence
Owner instructions > project-specific sections > general rules in this file.

## Ask or Act
- Make minor decisions (naming, defaults, equivalent approaches) yourself and state them.
- Ask before scope changes, new dependencies, or destructive actions.

## Verification
- Before reporting done, run build, tests, and linter.
- For bug fixes, add a regression test.
- State anything you could not verify.

## Continuous Cleaning
- Put temporary files and scripts in `.temp/`. Make sure `.temp/` is in `.gitignore`.
- Delete them when the work is done.
- If you find leftovers from another agent, propose deleting them.

## Continuous Refactoring
- For every task, review the affected code for worthwhile improvements.
- Report each finding with location, proposed change, and benefit. Propose doing it in the current task if it supports the work, otherwise as a separate task.
- Implement proposed refactorings only after owner approval. Changes required for the requested feature or fix need no approval.
- Preserve observable behavior.

## Continuous Improvement
- If this file, a skill, or the workflow was unclear or slowed you down, propose an improvement.
- After owner approval, record it under Agent Learnings.

# Code Quality
- Priority: readability > simplicity (KISS, YAGNI) > reuse (DRY).
- Separate responsibilities. Keep modules cohesive and loosely coupled.
- Make APIs behave as callers expect (POLA).
- Add types and docstrings to public APIs, following the language's conventions.

# Documentation

## Permanent Docs
README, architecture docs, and ADRs. Keep them up to date with every change.

## Working Docs
Requirements, design, and plan documents in `docs/` at the appropriate location.
1. Commit them on the main branch before creating the feature branch.
2. Implement on the feature branch. Update the plan there as work progresses.
3. Before merging, transfer lasting decisions to the permanent docs or an ADR.
4. After the merge, delete the working docs on the main branch in a separate commit.

If you find leftover working docs of finished features, propose deleting them.

# Git

## Branches
Work on a feature branch, in a worktree, or directly on a main branch (see Project → Main branches). The owner decides explicitly or through context. If unclear, ask before implementing.

## Commits
- After each completed logical change, create a local checkpoint commit.
- Push only with owner approval.
- Follow Conventional Commits 1.0: `<type>(<scope>): <description>`
- Write the description in English, imperative mood. Mark breaking changes with `!`.

Types: `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `style`, `build`, `ci`, `chore`, `revert`.

## Planning Artifacts
- Commit backlog items, requirements, designs, and plans on the main branch.
- Backlog commits: `chore(backlog): <add|update|remove> <ids>`, e.g. `chore(backlog): update BL-0007 to done` or `chore(backlog): remove BL-0004, BL-0005`. One commit per action.
- On a feature branch: switch to the main branch, commit only the planning files, switch back. If the main branch is checked out in another worktree, commit there. If the switch fails, ask.

## Merging into a Main Branch
Goal: a linear, semantically structured, traceable history. Choose the strategy yourself:
- Small feature: squash merge into one commit.
- Large feature: regroup commits into atomic, logical commits, then rebase and merge.

`git rebase -i` is interactive and not available to you. Use `git reset --soft` and recommit, or set `GIT_SEQUENCE_EDITOR`.

```
Large feature: regroup, then rebase and merge

Feature branch         Regrouped                Main branch
● add database ──┐
● fix migration ─┼───► ● feat: database ──────► ●
● add indexes ───┘
● add API ───────┐
● fix API ───────┴───► ● feat: api ───────────► ●
● add docs ──────┐
● fix typo ──────┴───► ● docs: api ───────────► ●

Small feature: squash merge

● add button ────┐
● fix style ─────┴────────────────────────────► ● feat: add export button
```

## Safety
- Never commit secrets.
- No `push --force`, `reset --hard`, `clean -f`, `branch -D`, or `--no-verify` without owner approval.

# Project-Specific Rules

<!-- e.g. Python: type annotations and Google-style docstrings for public code. -->

# Agent Learnings

<!-- Improvements proposed by agents and approved by the owner. Format: YYYY-MM-DD – one sentence. -->
