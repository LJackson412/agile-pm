# Templates

## Idee

Pfad: `docs/backlog/ideas/<slug>.md`. Keine Pflicht-Frontmatter, kein
Status. So minimal wie möglich — das ist der Punkt einer Idee.

```markdown
# <Titel>

<Rohtext: was wurde beobachtet/gesagt, warum könnte es relevant sein>

Quelle: <z. B. "Session vom 2026-12-01, Thema X" oder Dateipfad/Link, oder "Keine">
```

## PBI (vollständiges Backlog-Item)

Pfad: `docs/backlog/items/<typ>-<NNNN>-<slug>.md`.

```markdown
---
type: story|spike|chore|task
status: not-sprint-ready|ready
next-step: design|plan|direct   # nur gesetzt, wenn status: ready
created: YYYY-MM-DD
title: <kurzer Titel>
---

<Kernsatz je Typ, siehe decision-matrix.md>

## Umsetzung
- <konkrete Arbeit, Stichpunkte>

## Akzeptanzkriterien
- <mindestens ein beobachtbares Kriterium, oder bei Spike: erwarteter Output>

## Offene Fragen
- <konkrete Frage, oder "Keine">

## Notizen
- <Kontext, Annahme, Abhängigkeit, Gruppierungs-/Design-Verweis, oder "Keine">
```

### Beispiel: User Story

```markdown
---
type: story
status: not-sprint-ready
created: 2026-12-01
title: CSV-Export für Auswertungen
---

Als Controllerin möchte ich Auswertungen als CSV exportieren können,
damit ich sie in Excel weiterverarbeiten kann.

## Umsetzung
- Export-Button auf der Auswertungsseite
- Serverseitige CSV-Generierung mit UTF-8 BOM für Excel

## Akzeptanzkriterien
- Given eine gefilterte Auswertung, when ich "Als CSV exportieren"
  klicke, then lädt eine CSV mit genau den gefilterten Zeilen herunter.

## Offene Fragen
- Keine

## Notizen
- Keine
```

### Beispiel: Spike

```markdown
---
type: spike
status: not-sprint-ready
created: 2026-12-01
title: Machbarkeit SSO mit Azure AD
---

Fragestellung: Lässt sich der bestehende Login durch Azure-AD-SSO
ersetzen, ohne die Rollenverwaltung neu zu bauen?

## Umsetzung
- Testweise OIDC-Flow gegen eine Azure-AD-Testumgebung durchspielen

## Akzeptanzkriterien
- Output: klare Ja/Nein-Einschätzung inkl. der größten Hürde, falls Nein

## Offene Fragen
- Keine

## Notizen
- Keine
```

### Beispiel: Chore

```markdown
---
type: chore
status: not-sprint-ready
created: 2026-12-01
title: Abhängigkeiten auf Node 22 anheben
---

Ziel: Alle Pakete laufen auf Node 22 LTS.
Notwendigkeit: Node 18 erreicht in 3 Monaten End of Life.

## Umsetzung
- package.json Engines-Feld anpassen, CI-Image aktualisieren, Breaking
  Changes der Kernabhängigkeiten prüfen

## Akzeptanzkriterien
- Done when CI auf Node 22 grün ist und lokal kein Warning mehr auftaucht.

## Offene Fragen
- Keine

## Notizen
- Keine
```

### Beispiel: Engineering Task

```markdown
---
type: task
status: not-sprint-ready
created: 2026-12-01
title: Validierung für CSV-Exportfilter
---

Ziel: Serverseitige Validierung der Exportfilter-Parameter.
Bezug: story-0004-csv-export-fuer-auswertungen

## Umsetzung
- Filterparameter gegen erlaubte Werte prüfen, 400 bei Verstoß

## Akzeptanzkriterien
- Done when ungültige Filterwerte mit 400 und Klartextfehler abgelehnt werden.

## Offene Fragen
- Keine

## Notizen
- Keine
```

## ID-Schema

`<typ>-<NNNN>-<slug>.md`, `typ` ∈ `story|spike|chore|task`. `NNNN` ist
ein **pro Typ unabhängiger**, vierstelliger, fortlaufender Zähler
(nicht global über alle Typen). Nächste Nummer ermitteln: Ordner
`docs/backlog/items/` nach Dateien mit dem Präfix `<typ>-` durchsuchen,
höchste vorhandene Nummer + 1 nehmen. Ideen haben keine Nummer, nur
`<slug>.md`; bei Kollision `-2`, `-3`, … anhängen.
