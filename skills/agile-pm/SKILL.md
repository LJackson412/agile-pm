---
name: agile-pm
description: "Verwaltet ein XP-angelehntes Backlog aus User Stories, Spikes, Chores und Engineering Tasks unter docs/backlog/. Use when the user wants to capture, refine, or clean up backlog items ('PBI anlegen', 'Backlog-Item', 'Spike', 'Chore', 'User Story', 'Engineering Task', 'Idee festhalten', 'Backlog aufraeumen') - or wenn wahrend einer sonst unabhangigen Session erkennbare Folgearbeit auftaucht, die als Idee oder PBI festgehalten werden konnte."
---

# Agile PM

Dünner Struktur-Wrapper über bereits etablierte Skills. agile-pm selbst
führt keine Interviews, keine Designs und keine Pläne aus — das machen
`brainstorming`, `writing-plans`, `domain-modeling`, `grilling` /
`grill-me` / `grill-with-docs` und `test-driven-development`. agile-pm
verwaltet nur die Backlog-Artefakte (Ideen, PBIs) und sagt, wann welcher
dieser Skills als Nächstes dran ist.

## Grundregel: Vorschlagen vor Schreiben, nie automatisch

agile-pm schreibt nie eine Datei, löscht nie eine Datei, committet nie
und ruft nie einen anderen Skill automatisch auf. Jede Aktion läuft so:

1. **Vorschlagen** — kurz beschreiben, was angelegt / geändert / gelöscht
   werden würde (inkl. Entwurf bei neuen Dateien).
2. **Bestätigen lassen** — auf ein Go warten.
3. **Ausführen** — erst dann schreiben/löschen.

Das gilt unabhängig davon, ob die Anfrage explizit kam oder agile-pm
selbst proaktiv auf Folgearbeit hingewiesen hat (siehe Modus-Erkennung).

## Referenzierte Skills

| Skill | Wofür | Wenn nicht installiert |
|---|---|---|
| `brainstorming` | Design-Doc für Items mit `next-step: design` | Hinweis geben, Design-Schritt kann nicht automatisch vorbereitet werden |
| `writing-plans` | Plan für Items mit `next-step: plan` | Hinweis geben |
| `domain-modeling` | Falls ein Item Domänen-/Glossar-Fragen aufwirft | Hinweis geben, optional |
| `executing-plans` / `subagent-driven-development` | Umsetzung eines Plans | Hinweis geben |
| `test-driven-development` | Direkte Umsetzung bei `next-step: direct` | Hinweis geben |
| `grilling`, `grill-me`, `grill-with-docs` | Refinement-Interview im Modus Refine | Hinweis geben, dann einfache Rückfragen statt des Interviews stellen |

Vor jeder Übergabe an einen dieser Skills: versuchen, ihn zu laden/aufzurufen
(z. B. per `load_resource`/Skill-Tool, je nach Harness). Schlägt das fehl,
den Skill beim Namen nennen, kurz sagen wofür er gebraucht würde, und
anbieten, reduziert ohne ihn weiterzumachen.

## Modus-Erkennung

Drei Modi. Explizite Trigger wählen den Modus direkt. Ambiente Erkennung
(Folgearbeit taucht in einer sonst unabhängigen Session auf) löst immer
nur den Capture-Vorschlag aus — nie Refine oder Cleanup.

| Modus | Explizite Trigger (Beispiele) | Ambient? |
|---|---|---|
| **Capture** | "halt das als Idee/PBI fest", "lege einen Spike/Chore/eine Story/einen Task an" | Ja — schlägt proaktiv vor, wenn Folgearbeit erkennbar wird |
| **Refine** | "mach `<id>` sprint-ready", "refine dieses Item" | Nein |
| **Cleanup** | "räum den Backlog auf", "lösch alte/erledigte PBIs" | Nein |

Bei Unklarheit nachfragen, welcher Modus gemeint ist.

## Modus: Capture

Ziel ist immer entweder eine **Idee** oder ein vollständiges **PBI** —
nie ein Zwischending. Welches Ziel passt, entscheidet sich an der
Informationsdichte der Quelle (Konversation, Dokument, Session-Kontext):

- **Idee** (`docs/backlog/ideas/<slug>.md`): reicht die Information nur
  für einen Titel + Rohtext/Quelle, ohne dass Typ, Kernsatz oder
  Akzeptanzkriterien schon feststehen. Keine Statusfelder.
- **PBI** (`docs/backlog/items/<typ>-<NNNN>-<slug>.md`): die Quelle
  liefert bereits genug für das Minimal-Template (siehe
  `reference/templates.md`) — dann **direkt** als PBI anlegen, der Umweg
  über eine Idee ist nicht nötig. Status ist in diesem Fall immer
  `not-sprint-ready`, unabhängig davon wie detailliert die Quelle war.

Eine bereits bestehende Idee kann später zu einem PBI **promotet**
werden (Datei wird nach `docs/backlog/items/` verschoben und umbenannt,
Inhalt ins Template überführt — kein Löschen+Neuanlegen, damit Git das
als Rename zeigt). Das ist ein zusätzlicher Weg zu einem PBI, nicht der
einzige.

**Dateinamen/IDs:** `<typ>-<NNNN>-<slug>.md` mit `typ` ∈
`story|spike|chore|task`, `NNNN` als pro-Typ fortlaufender Zähler
(höchste vorhandene Nummer dieses Typs + 1; Ordner dafür listen). Ideen
heißen einfach `<slug>.md`; bei Slug-Kollision `-2`, `-3`, … anhängen.

**Pro explizitem Aufruf entsteht genau ein Artefakt.** Löst Capture
ambient aus (Folgearbeit während einer anderen Aufgabe erkannt), dürfen
mehrere Kandidaten gleichzeitig vorgeschlagen werden (z. B. drei
Folge-Ideen) — geschrieben wird trotzdem nur, was einzeln oder im Batch
bestätigt wurde. Es gibt dafür keinen eigenen Tabellen-/Batch-Modus;
es ist einfach dieselbe Capture-Logik, die mehrfach feuert.

Nutze für Typwahl, Kernsatz-Konvention und Minimalanforderungen
`reference/decision-matrix.md`.

## Modus: Refine

Macht aus einem `not-sprint-ready`-Item (Idee oder PBI) ein `ready`-PBI:

1. Lade `grilling` direkt, oder `grill-with-docs` wenn zusätzlich
   Domänenfragen/Glossar relevant sind, oder `grill-me` für ein reines
   Interview. Fehlen alle drei: einfache, direkte Rückfragen stellen
   (Lücken aus `reference/decision-matrix.md` als Leitfaden) und das als
   reduzierten Ersatz klar benennen.
2. Ergebnis fließt **in dieselbe Datei** (gleiche ID/Dateiname) — kein
   Versionieren, kein Duplikat.
3. Am Ende: `status: ready` setzen und `next-step` bestimmen
   (`design|plan|direct`, siehe unten). Nur dieser Schritt darf den
   Status auf `ready` heben — Capture tut das nie.

**`next-step` ist ein Default pro Typ, kein Zwang:**

| Typ | Default `next-step` |
|---|---|
| Story | `design` |
| Spike | `direct` |
| Chore | `plan` |
| Engineering Task | `plan` |

Mehrere Items — auch unterschiedlichen Typs — können bewusst in **ein
gemeinsames** Design bzw. einen gemeinsamen Plan fließen (z. B. ein
Chore, der zusammen mit 1-n Stories entwickelt wird); in dem Fall
bekommen alle beteiligten Items denselben `next-step` und einen
Freitext-Verweis im `Notizen`-Block (z. B. `Design: docs/superpowers/
specs/2026-...-design.md (gemeinsam mit story-0002, chore-0005)`).
Dafür gibt es kein eigenes Strukturfeld — reiner Freitext.

## Nächster Schritt — nur Empfehlung, kein Auto-Invoke

Sobald ein Item `ready` ist, einmal klar benennen, welcher Skill als
Nächstes dran wäre:

- `design` → `brainstorming`
- `plan` → `writing-plans`
- `direct` → kein Skill-Handoff; einfach in der laufenden Arbeit
  weitermachen (ggf. mit `test-driven-development`, wenn dabei Code
  entsteht)

agile-pm ruft diesen Skill **nie selbst auf** — das entscheidet immer
der Mensch. Ist der empfohlene Skill nicht installiert, das beim Nennen
dazusagen.

## Modus: Cleanup

Läuft ausschließlich auf explizite Anfrage, nie als Hintergrund-Scan:

1. Items/Ideen durchsehen, die als "wahrscheinlich erledigt" oder
   "obsolet" gelten könnten. Es gibt kein Status-Feld dafür — die
   Einschätzung ist immer eine Heuristik: Git-Historie prüfen (gibt es
   Commits, die auf die ID verweisen und abgeschlossen wirken?),
   vorhandenen Code/Feature gegen das Item abgleichen, oder einfach den
   Hinweis des Nutzers übernehmen.
2. Kandidaten mit kurzer Begründung auflisten.
3. Erst nach expliziter Bestätigung (pro Item oder als Batch) löschen.
4. Für den Löschcommit (falls committet wird) die Konvention aus
   `reference/commit-conventions.md` nennen — agile-pm committet nicht
   selbst.

## Ordnerstruktur

```
docs/backlog/ideas/<slug>.md
docs/backlog/items/<typ>-<NNNN>-<slug>.md
```

Liegt als Geschwister von `docs/adr/`, bewusst außerhalb von
`docs/superpowers/`. Designs (`docs/superpowers/specs/...`) und Pläne
(`docs/superpowers/plans/...`) bleiben vollständig im Besitz von
`brainstorming`/`writing-plans` — agile-pm legt dort nichts an und
verwaltet nichts dort, verweist nur per Freitext darauf.

## Git-Konventionen

agile-pm committet nie automatisch. Format für wenn committet wird:
siehe `reference/commit-conventions.md`.

## Supporting Files

- `reference/decision-matrix.md` — Typwahl, Kernsatz-Konvention,
  Minimalanforderungen pro Typ.
- `reference/templates.md` — Idee- und PBI-Template mit Beispielen,
  ID-Schema.
- `reference/commit-conventions.md` — Commit-Message-Format je Aktion.
