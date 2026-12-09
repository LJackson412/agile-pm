# agile-pm

An agent skill for lightweight, XP-style backlog management: user stories,
spikes, chores, and engineering tasks. Items live as Markdown files in
`docs/backlog/` or in an external tracker such as Jira or Notion.

- **Modes:** Capture, Refine, Track, Cleanup
- **Statuses:** `draft`, `planned`, `in-progress`, `waiting`, `done`, `archived`
- **Thin wrapper:** design, planning, and interviews are handled by
  [external skills](#external-skills-optional).

Details: [`skills/agile-pm/SKILL.md`](skills/agile-pm/SKILL.md),
templates: [`skills/agile-pm/reference/templates.md`](skills/agile-pm/reference/templates.md),
examples: [`docs/examples/backlog/`](docs/examples/backlog/).

## Install

Clone once, then run `install.ps1`. It copies the skill into the skill
folders of the selected agents.

```powershell
git clone https://github.com/LJackson412/agile-pm.git
cd agile-pm
```

### Global (for you)

```powershell
./install.ps1 -Scope Global
```

### Project (for your team)

```powershell
./install.ps1 -Scope Project -Path C:\dev\my-project
```

Commit the created skill folders in the project. Your team gets the skill
with the repository and installs nothing.

### Options

```powershell
./install.ps1 -Scope Project -Path . -Agents claude,kiro   # selected agents only
./install.ps1 -Scope Global -Update                        # git pull, then reinstall
./install.ps1 -Scope Global -Uninstall
```

Default: all agents. Reinstalling replaces existing copies and old links.

### Skill Folders

| Agent | Global | Project |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Kiro | `~/.kiro/skills/` | `.kiro/skills/` |
| Codex, Gemini CLI, OpenCode | `~/.agents/skills/` | `.agents/skills/` |

## Project Setup

Optional. Tell the agent where backlog items go, e.g. in the project's
`AGENTS.md`:

```markdown
## Backlog
- Target: local (docs/backlog/) | Jira project X | Notion database Y
```

Without this, the agent proposes the local backlog and asks.

## External Skills (optional)

agile-pm names these skills as next steps. They are separate projects with
their own installation instructions. agile-pm works without them.

### [superpowers](https://github.com/obra/superpowers)

- `brainstorming`: design documents
- `writing-plans`: implementation plans
- `executing-plans`, `subagent-driven-development`: plan execution
- `test-driven-development`: direct implementation

Installation: see the [superpowers README](https://github.com/obra/superpowers).

### [mattpocock/skills](https://github.com/mattpocock/skills)

- `grilling`, `grill-me`, `grill-with-docs`: refinement interviews
- `domain-modeling`: glossary and ADRs

Installation: see the [mattpocock/skills README](https://github.com/mattpocock/skills).

## License

Not yet defined.
