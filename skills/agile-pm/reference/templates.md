# Templates

Local items: `docs/backlog/BL-NNNN-<slug>.md`. In an external tracker, use
the equivalent fields.

## Common Frame

```markdown
---
id: BL-NNNN
type: story | spike | chore | task
status: draft
created: YYYY-MM-DD
title: <short title>
---

<type-specific part>

## Open Questions
- None

## Notes
- None
```

Optional fields:

- `next-step: design | plan | direct`, set once `planned`
- `ref: <value or list>`, e.g. a parent item, an external key, or a
  design/plan path

A `draft` may skip the type and the type-specific part. A title plus raw
text in Notes is enough.

## User Story

```markdown
As a <role>, I want <capability>, so that <benefit>.

## Acceptance Criteria
- Given <context>, when <action>, then <observable result>.
```

## Spike

```markdown
Question: <what do we need to find out?>

## Expected Outcome
- <decision, finding, or document>
```

## Chore

```markdown
<What needs to be done, and why.>

## Done When
- <checkable criterion>
```

## Engineering Task

```markdown
<Technical result to achieve.>

## Done When
- <checkable criterion>
```

Bugs are engineering tasks with a `[Bug]` prefix in the title. Quote such
titles in YAML: `title: "[Bug] Login fails"`.
