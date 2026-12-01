# Entscheidungsmatrix: Backlog-Item-Typen

agile-pm kennt genau vier Typen. Kein `Epic` (zu groß, nie `ready` im
2-Status-Modell — größere Vorhaben sind ein normales Design-Dokument
über `brainstorming`, kein eigener PBI-Typ). Kein `Bug` (ist ein
Engineering Task, siehe unten).

## Wann welcher Typ

| Typ | Entscheidungslogik: nutze diesen Typ, wenn ... |
|---|---|
| **User Story** | Nutzer- oder Stakeholder-Wert als lieferbares Inkrement beschrieben wird. |
| **Spike** | Unsicherheit reduziert werden muss: eine Annahme testen, etwas lernen, eine Fragestellung klären. |
| **Chore** | notwendige interne/technische Arbeit sichtbar gemacht werden soll, ohne direkten nutzersichtbaren Wert zu behaupten. |
| **Engineering Task** | ein bereits bekannter, implementierungsnaher Umsetzungsschritt beschrieben wird — oft aus einer Story oder einem Plan herausgebrochen. |

**Bug ist kein eigener Typ.** Ein Bug wird als Engineering Task
angelegt, optional mit `[Bug]`-Präfix im Titel/Kernsatz, z. B.
`Ziel: [Bug] Login schlägt bei abgelaufenem Token fehl.`

## Kernsatz-Konvention je Typ

Der Kernsatz steht direkt unter der Überschrift, vor den vier
Standard-Blöcken (siehe `templates.md`). Er transportiert die
Typ-Spezifik; der restliche Body ist für alle vier Typen gleich.

| Typ | Kernsatz |
|---|---|
| User Story | „Als `<Rolle>` möchte ich `<Fähigkeit>`, damit `<Nutzen>`." |
| Spike | „Fragestellung: `<Unsicherheit, die geklärt werden soll>`" — **keine Timebox-Pflicht**, falls ein Zeitrahmen relevant ist, gehört er in `Notizen`. |
| Chore | „Ziel: `<internes/technisches Ergebnis>`" + „Notwendigkeit: `<Begründung>`" |
| Engineering Task | „Ziel: `<technisches Ergebnis>`" + optional „Bezug: `<Freitext-Verweis auf übergeordnete Story/Design/Plan>`" |

## Minimalanforderungen pro Typ

Ein Item darf als vollständiges PBI (nicht mehr als Idee) gelten, wenn
mindestens vorhanden ist:

| Typ | Minimalanforderung |
|---|---|
| User Story | Rolle, Fähigkeit, Nutzen, mindestens ein beobachtbares Akzeptanzkriterium. |
| Spike | Fragestellung + erwarteter Output (Entscheidung, Erkenntnis, Dokument). |
| Chore | Ziel + Notwendigkeit + Done-Kriterium. |
| Engineering Task | Technisches Ergebnis + betroffene Komponente/Kontext + Done-Kriterium. |

Fehlt eines davon, bleibt die Information eine **Idee**, kein PBI.

## Next-Step-Defaults

Siehe `SKILL.md` Modus Refine. Kurzform:

| Typ | Default `next-step` | Grund |
|---|---|---|
| Story | `design` | braucht meist Verhaltens-/Domänenklärung über `brainstorming` |
| Spike | `direct` | ist selbst die Untersuchung; kein Skill mit planloser Ausführung existiert, also direkt in der Session klären |
| Chore | `plan` | geht über `writing-plans`, auch wenn der Plan nur eine Aufgabe hat |
| Engineering Task | `plan` | gleicher Grund wie Chore |

Diese Defaults sind frei überschreibbar. Insbesondere können Chores und
Engineering Tasks, die zusammen mit einer oder mehreren Stories
entwickelt werden, stattdessen `next-step: design` bekommen und in
dasselbe Design/denselben Plan einfließen wie die zugehörigen Stories.
