/**
 * agile-pm plugin for OpenCode.ai
 *
 * Dual-compatible with OpenCode V1 and V2. Registers the single agile-pm
 * skill so OpenCode's native `skill` tool can discover and load it.
 *
 * Deliberately minimal: unlike superpowers, agile-pm needs no bootstrap
 * injection and no tool-mapping layer — it is just one skill that should
 * show up in `skill` tool listings.
 */

import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillsDir = path.resolve(__dirname, '../../skills');

// Minimal frontmatter extraction — same approach as superpowers' plugin,
// trimmed down since agile-pm only ever has one skill to parse.
const extractFrontmatter = (content) => {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { frontmatter: {}, content };
  const frontmatter = {};
  for (const rawLine of match[1].split('\n')) {
    const line = rawLine.replace(/\r$/, '');
    const colonIdx = line.indexOf(':');
    if (colonIdx > 0) {
      const key = line.slice(0, colonIdx).trim();
      const value = line.slice(colonIdx + 1).trim().replace(/^(["'])([\s\S]*)\1$/, '$2');
      frontmatter[key] = value;
    }
  }
  return { frontmatter, content: match[2] };
};

const readSkills = () => {
  const skills = [];
  if (!fs.existsSync(skillsDir)) return skills;
  for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const skillPath = path.join(skillsDir, entry.name, 'SKILL.md');
    if (!fs.existsSync(skillPath)) continue;
    const { frontmatter, content } = extractFrontmatter(fs.readFileSync(skillPath, 'utf8'));
    skills.push({
      id: entry.name,
      name: frontmatter.name || entry.name,
      ...(frontmatter.description ? { description: frontmatter.description } : {}),
      path: skillPath,
      content,
    });
  }
  return skills;
};

/** V1: discovered via named export, registers skills via the config hook. */
export const AgilePmPlugin = async () => ({
  config: async (config) => {
    if (Array.isArray(config.skills)) return; // V2 shape, setup() handles it
    config.skills = config.skills || {};
    config.skills.paths = config.skills.paths || [];
    if (!config.skills.paths.includes(skillsDir)) {
      config.skills.paths.push(skillsDir);
    }
  },
});

/** V2: discovered via default export { id, setup }, registers via ctx.skill.transform. */
async function setup(ctx) {
  if (!ctx || !ctx.skill || typeof ctx.skill.transform !== 'function') return;
  try {
    const skills = readSkills();
    await ctx.skill.transform((draft) => {
      for (const skill of skills) {
        try {
          draft.add(skill);
        } catch (err) {
          console.error(`[agile-pm] skill "${skill.id}" rejected by host, skipping:`, err);
        }
      }
    });
  } catch (err) {
    console.error('[agile-pm] skill registration failed:', err);
  }
}

export default {
  id: 'agile-pm',
  server: AgilePmPlugin,
  setup,
};
