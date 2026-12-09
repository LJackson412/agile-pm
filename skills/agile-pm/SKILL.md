---
name: agile-pm
description: "Use when the user wants to capture, refine, track, or clean up backlog items such as user stories, spikes, chores, engineering tasks, or ideas ('add a PBI', 'note this idea', 'Idee festhalten', 'Spike anlegen', 'set to done', 'Backlog aufräumen'), or when follow-up work surfaces during an unrelated session that could be recorded as a backlog item. Works with a local backlog or an external tracker such as Jira or Notion."
---

# Agile PM

Manages backlog items. It does not design, plan, or implement. It records
items and names the skill that comes next.

## Core Rule: Propose, Then Write

Never create, change, or delete an item, and never invoke another skill,
without the user's go:

1. Propose the action and the backlog target. Include a draft for new items.
2. Wait for confirmation, per item or as a batch.
3. Execute.

## Backlog Target

Where items live is the user's choice. Follow the project's instructions or
the user's request. Otherwise, propose the local backlog and let the user
confirm or name another target.

- **Local:** `docs/backlog/BL-NNNN-<slug>.md`. `NNNN` is the highest
  existing number + 1. The slug is lowercase and hyphenated.
- **External tracker** (Jira, Notion, ...): use the available tool, e.g. an
  MCP server. Read the tracker's fields first. The tracker's key is the `id`.
  Map type and status to the closest equivalents. Put everything without a
  matching field (including the exact status) into the description.
- Link items, designs, and plans across targets with `ref`.

Item format: `reference/templates.md`.

## Types

| Type | Use when | Default next-step |
|---|---|---|
| `story` | user or stakeholder value as a deliverable increment | `design` |
| `spike` | uncertainty must be reduced: test an assumption, answer a question | `direct` |
| `chore` | necessary internal or technical work without direct user value | `plan` |
| `task` | a known, implementation-level step, often split from a story or plan | `plan` |

Bugs are tasks with a `[Bug]` title prefix. Large initiatives become a
design, not an item type.

## Statuses

| Status | Meaning | Set in |
|---|---|---|
| `draft` | captured, incomplete | Capture |
| `planned` | type-specific part complete, `next-step` set | Refine |
| `in-progress` | work has started | Track |
| `waiting` | blocked, reason in Notes | Track |
| `done` | implemented and merged | Track |
| `archived` | dropped without implementation, reason in Notes | Track |

## Modes

An explicit request selects the mode. Follow-up work that surfaces during
other work only triggers Capture proposals. If the mode is unclear, ask.

### Capture

- Create one `draft` per explicit request.
- During other work, capture only work outside the current task's scope.
  Fix in-scope defects directly. Collect candidates and propose them at the
  end of the current step.
- Check for an existing item covering the same work. If one exists, propose
  updating it instead.
- Fill in what the source provides. Don't invent missing parts. A title
  plus raw text in Notes is enough.
- State the proposed target with a short reason.

### Refine

Turns a `draft` into `planned` ("refine", "make it ready", "sprint-ready"):

1. Interview the user with `grilling`, or `grill-with-docs` when domain
   terms matter, or `grill-me` for a plain interview.
2. Write the results into the same item.
3. Set `status: planned` once the type-specific part is complete. Set
   `next-step` (default per type, the user may override).
4. Name the next skill without invoking it: `design` → `brainstorming`,
   `plan` → `writing-plans`, `direct` → continue in the session
   (`test-driven-development` if code is written).

Several items may share one design or plan. Give them the same `next-step`
and add the document path to `ref`.

### Track

Propose a status change when the work shows it:

- work on the item starts → `in-progress`
- blocked → `waiting`, reason in Notes; unblocked → previous status
- merged → `done`
- dropped → `archived`

### Cleanup

Only on explicit request:

1. List `done` and `archived` items, plus items that look implemented or
   obsolete (commits mentioning the ID, code matching the item). Give a
   reason for each.
2. Report references in other items that would point to deleted items.
3. Delete after confirmation. Locally, git keeps the history. In an external
   tracker, close or archive instead of deleting.

## Versioning

Commit local backlog changes following the project's commit and branch
conventions. If there are none, propose a commit message and leave the
commit to the user.

## Missing Skills

If a referenced skill is not available, name it, say what it would do, and
offer to continue without it (e.g. direct questions instead of an interview).
