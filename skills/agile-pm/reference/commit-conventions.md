# Commit-Konventionen

agile-pm committet nie selbst. Dieses Format gilt, wenn du (oder ein
Agent auf deine ausdrückliche Anfrage) tatsächlich committet — es ist
eine Vorlage, kein Automatismus.

Scope ist immer `backlog`.

| Aktion | Format |
|---|---|
| Idee erfasst | `chore(backlog): capture idea <slug>` |
| Idee zu PBI promotet | `chore(backlog): promote idea <slug> to <id>` |
| Neues PBI (direkt per Capture) | `chore(backlog): add <id>` |
| PBI auf `ready` promotet (Refine) | `chore(backlog): promote <id> to ready` |
| PBI-Felder geändert (ohne Status-/Next-Step-Wechsel) | `chore(backlog): update <id>` |
| Cleanup-Löschung | `chore(backlog): remove <id> (implemented)` bzw. `(obsolete)` |

`<id>` ist der volle Dateiname ohne `.md`, z. B. `story-0004-csv-export-fuer-auswertungen`.
Bei Idee-Aktionen ist `<slug>` der Idee-Dateiname ohne `.md`.
