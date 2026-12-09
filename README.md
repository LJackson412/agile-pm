# agile-pm

Ein schlanker Skill fürs Backlog-Management, angelehnt an Extreme
Programming: User Stories, Spikes, Chores und Engineering Tasks als
leichte Markdown-Dateien unter `docs/backlog/` im jeweiligen Projekt.

agile-pm ist ein **dünner Struktur-Wrapper**. Es schreibt selbst keine
Designs oder Pläne — das machen die Skills, auf die es verweist:

- [`brainstorming`](https://github.com/obra/superpowers) — Design-Dokumente
- [`writing-plans`](https://github.com/obra/superpowers) — Implementierungspläne
- [`domain-modeling`](https://github.com/obra/superpowers) — Glossar/ADRs
- [`executing-plans` / `subagent-driven-development`](https://github.com/obra/superpowers) — Umsetzung
- [`test-driven-development`](https://github.com/obra/superpowers) — direkte Umsetzung ohne Plan
- [`grilling` / `grill-me` / `grill-with-docs`](https://github.com/obra/superpowers) — Refinement-Interviews

Keiner dieser Skills ist eine Voraussetzung. agile-pm funktioniert auch
ohne sie, weist aber darauf hin, wenn einer für den nächsten Schritt
fehlt.

Details zu Modi, Templates und Konventionen: siehe
[`skills/agile-pm/SKILL.md`](skills/agile-pm/SKILL.md) und die Dateien
unter `skills/agile-pm/reference/`.

## Installation

Dieses Repo wird **einmal global geklont** (oder liegt, wie bei dieser
Installation, direkt an seinem Arbeitsort, z. B. `C:\dev\agile-pm`) und
dann pro Ziel-Harness eingebunden. Es gibt keine Projekt-lokale Kopie
des Skills; nur die Backlog-Dateien (`docs/backlog/`) leben im
jeweiligen Projekt-Repo.

### 1. Einmal klonen (falls noch nicht vorhanden)

```powershell
git clone https://github.com/LJackson412/agile-pm.git $env:USERPROFILE\.agents\plugin\agile-pm
```

```bash
git clone https://github.com/LJackson412/agile-pm.git ~/.agents/plugin/agile-pm
```

Ersetze den Zielpfad unten entsprechend, falls du woanders geklont hast.

### 2. Pro Harness verlinken/registrieren

**Kiro** (Junction auf `skills/agile-pm`, verifiziert auf diesem Rechner):

```powershell
New-Item -ItemType Junction `
  -Path "$env:USERPROFILE\.kiro\skills\agile-pm" `
  -Target "<repo>\skills\agile-pm"
```

```bash
ln -s <repo>/skills/agile-pm ~/.kiro/skills/agile-pm
```

**Claude Code** (nutzt denselben Cross-Runtime-Alias wie andere Skills):

```powershell
New-Item -ItemType Junction `
  -Path "$env:USERPROFILE\.agents\skills\agile-pm" `
  -Target "<repo>\skills\agile-pm"
```

```bash
ln -s <repo>/skills/agile-pm ~/.agents/skills/agile-pm
```

**OpenCode** (verifiziert auf diesem Rechner, lokale V2-Directory-Form):
Dieses Repo hat ein `index.js` + `package.json` +
`.opencode/plugins/agile-pm.js`, nach dem Muster von `superpowers`
gebaut, aber ohne dessen Bootstrap-/Tool-Mapping-Logik (die braucht nur
superpowers' Onboarding, nicht ein einzelner Skill). In
`opencode.jsonc` (global z. B. `~/.config/opencode/opencode.jsonc`) den
Repo-Pfad in `plugins` eintragen, neben eventuell bereits vorhandenen
Plugins:

```jsonc
{
  "plugins": [
    "C:/Users/<du>/.agents/plugin/superpowers",
    "<repo-pfad, z. B. C:/dev/agile-pm>"
  ]
}
```

OpenCode danach neu starten; Prüfen mit "use skill tool to list skills".
Bei V1 greift stattdessen der `config`-Hook im selben Plugin — kein
zusätzlicher Schritt nötig.

**Codex:** Dieses Repo liegt bei `.codex-plugin/plugin.json` ein
minimales Plugin-Manifest (`"skills": "./skills/"`) nach dem Muster, das
`superpowers` für Codex verwendet. Binde den Repo-Pfad gemäß der
Codex-Dokumentation zu lokalen Plugin-Verzeichnissen ein. Dieses
Manifest ist nach dem beobachteten `superpowers`-Muster gebaut, aber
nicht gegen ein echtes Codex-Setup getestet — bei Problemen zuerst dort
nachsehen.

### 3. Pro Projekt

Nichts zu installieren. `docs/backlog/` entsteht beim ersten Capture
und wird mit dem Projekt-Repo versioniert. Alternativ verwaltet der Skill
Items in einem externen Tracker (z. B. Jira oder Notion per MCP-Server).
Wo Items landen, legst du in den Projekt-Anweisungen fest (z. B.
`AGENTS.md`), sonst fragt der Agent. Beispiele: `docs/examples/backlog/`.

## Lizenz

Noch nicht festgelegt.
