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

Dieses Repo wird **einmal global geklont** und dann pro Ziel-Harness per
Junction/Symlink eingebunden — genauso wie bei `superpowers`. Es gibt
keine Projekt-lokale Kopie des Skills; nur die Backlog-Dateien
(`docs/backlog/`) leben im jeweiligen Projekt-Repo.

### 1. Einmal klonen

```powershell
git clone https://github.com/LJackson412/agile-pm.git $env:USERPROFILE\.agents\plugin\agile-pm
```

```bash
git clone https://github.com/LJackson412/agile-pm.git ~/.agents/plugin/agile-pm
```

### 2. Pro Harness verlinken

**Kiro** (Junction auf `skills/agile-pm`):

```powershell
New-Item -ItemType Junction `
  -Path "$env:USERPROFILE\.kiro\skills\agile-pm" `
  -Target "$env:USERPROFILE\.agents\plugin\agile-pm\skills\agile-pm"
```

**Claude Code** (nutzt denselben Cross-Runtime-Alias wie andere Skills):

```powershell
New-Item -ItemType Junction `
  -Path "$env:USERPROFILE\.agents\skills\agile-pm" `
  -Target "$env:USERPROFILE\.agents\plugin\agile-pm\skills\agile-pm"
```

Unix (beide Fälle, Pfade entsprechend anpassen):

```bash
ln -s ~/.agents/plugin/agile-pm/skills/agile-pm ~/.kiro/skills/agile-pm
ln -s ~/.agents/plugin/agile-pm/skills/agile-pm ~/.agents/skills/agile-pm
```

**Codex:** Dieses Repo liegt bei `.codex-plugin/plugin.json` ein
minimales Plugin-Manifest (`"skills": "./skills/"`) nach dem Muster, das
`superpowers` für Codex verwendet. Binde den geklonten Repo-Pfad gemäß
der Codex-Dokumentation zu lokalen Plugin-Verzeichnissen ein. Dieses
Manifest ist nach dem beobachteten `superpowers`-Muster gebaut, aber
nicht gegen ein echtes Codex-Setup getestet — bei Problemen zuerst dort
nachsehen.

**OpenCode:** OpenCode lädt Skills je nach Version entweder per
Flat-Folder-Konvention (dann reicht derselbe Junction/Symlink wie oben)
oder über einen JS-Plugin-Loader (siehe `superpowers`' `.opencode/`
als Referenz, falls das bei dir nötig ist). Das ist hier bewusst nicht
vorverkabelt, um nichts Ungetestetes zu behaupten — bei Bedarf gegen die
OpenCode-Doku prüfen und `.opencode/plugins/agile-pm.js` nach dem
`superpowers`-Muster ergänzen.

### 3. Pro Projekt

Nichts zu installieren. `docs/backlog/ideas/` und `docs/backlog/items/`
entstehen automatisch beim ersten Capture in diesem Projekt und werden
normal mit dem Projekt-Repo versioniert.

## Lizenz

Noch nicht festgelegt.
