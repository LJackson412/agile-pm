---
id: BL-0006
type: task
status: draft
created: 2026-12-08
title: "[Bug] Login fails with expired token"
---

Users with an expired token are redirected to the login page instead of
seeing a blank page.

## Done When
- A request with an expired token redirects to /login, covered by a
  regression test.

## Open Questions
- Should the original URL be restored after login?

## Notes
- Found while implementing BL-0005.
