<#
.SYNOPSIS
    Installs the agile-pm skill globally or into a project.

.DESCRIPTION
    Copies skills/agile-pm into the skill folders of the selected agents.
    Codex, Gemini CLI, and OpenCode share .agents/skills; Claude Code and Kiro
    have their own folders. Existing installs (copies or old links) are replaced.

.EXAMPLE
    ./install.ps1 -Scope Global
.EXAMPLE
    ./install.ps1 -Scope Project -Path C:\dev\my-project -Agents claude,kiro
.EXAMPLE
    ./install.ps1 -Scope Global -Update
.EXAMPLE
    ./install.ps1 -Scope Project -Path . -Uninstall
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [ValidateSet('Global', 'Project')]
    [string]$Scope,

    # Project root. Required for -Scope Project.
    [string]$Path,

    [ValidateSet('claude', 'codex', 'gemini', 'kiro', 'opencode')]
    [string[]]$Agents = @('claude', 'codex', 'gemini', 'kiro', 'opencode'),

    # Run 'git pull' in this repository before installing.
    [switch]$Update,

    [switch]$Uninstall
)

$ErrorActionPreference = 'Stop'
$SkillName = 'agile-pm'
$Source = Join-Path $PSScriptRoot "skills\$SkillName"

# Skill folder per agent, relative to the base directory.
$Folders = @{
    claude   = '.claude\skills'
    kiro     = '.kiro\skills'
    codex    = '.agents\skills'
    gemini   = '.agents\skills'
    opencode = '.agents\skills'
}

if ($Scope -eq 'Project') {
    if (-not $Path) { throw '-Path is required for -Scope Project.' }
    if (-not (Test-Path $Path -PathType Container)) { throw "Project path not found: $Path" }
    $Base = (Resolve-Path $Path).Path
}
else {
    $Base = $HOME
}

function Remove-Skill([string]$Target) {
    if (-not (Test-Path $Target)) { return }
    $item = Get-Item $Target -Force
    if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
        # Remove only the link. Remove-Item -Recurse would delete the link target's content.
        [IO.Directory]::Delete($Target)
        return
    }
    $skillFile = Join-Path $Target 'SKILL.md'
    if (-not (Test-Path $skillFile) -or -not (Select-String -Path $skillFile -Pattern "^name:\s*$SkillName\s*$" -Quiet)) {
        throw "Refusing to remove '$Target': it does not contain the $SkillName skill."
    }
    Remove-Item $Target -Recurse -Force
}

if ($Update) {
    git -C $PSScriptRoot pull --ff-only
    if ($LASTEXITCODE -ne 0) { throw 'git pull failed.' }
}

$targets = $Agents | ForEach-Object { Join-Path (Join-Path $Base $Folders[$_]) $SkillName } | Select-Object -Unique

foreach ($target in $targets) {
    Remove-Skill $target
    if ($Uninstall) {
        Write-Host "Removed   $target"
        continue
    }
    New-Item -ItemType Directory -Path (Split-Path $target) -Force | Out-Null
    Copy-Item $Source $target -Recurse
    Write-Host "Installed $target"
}

if ($Scope -eq 'Project' -and -not $Uninstall) {
    Write-Host "`nCommit the skill folders to share them with your team."
}
