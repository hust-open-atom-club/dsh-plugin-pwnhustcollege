/**
 * DeepSeek Harness plugin for the pwn.hust.college skill.
 *
 * The skill body and its scripts/references live under ./assets/pwnhustcollege,
 * which is also registered as the skill's resource base, so paths such as
 * `scripts/platform_api.sh` and `references/platform-api.md` resolve for the
 * model.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/** Loader row id; a profile patch targets this id to change the plugin. */
export const name = 'pwnhustcollege'

/** The skill registry must exist before this plugin can register its skill. */
export const inject = ['skills']

const SKILL_NAME = 'pwnhustcollege'
const SKILL_DIR = new URL('./assets/pwnhustcollege/', import.meta.url)
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/

/**
 * Read the shipped SKILL.md and split its YAML frontmatter from the body.
 * The body is what the model receives; the description becomes the catalog
 * summary.
 *
 * @returns {{ description: string, content: string }} the skill summary and body.
 */
function readSkill() {
  const markdown = readFileSync(new URL('SKILL.md', SKILL_DIR), 'utf8')
  const match = FRONTMATTER.exec(markdown)
  const line = match === null ? null : /^description:\s*(.+?)\s*$/m.exec(match[1])
  const description = line === null ? undefined : line[1].replace(/^['"]|['"]$/g, '')
  return {
    description: description ?? 'pwn.hust.college skill',
    content: (match === null ? markdown : markdown.slice(match[0].length)).trimStart(),
  }
}

/**
 * Register the bundled skill on the skill registry.
 *
 * @param {import('@deepseek-ai/cordis').Context} ctx - plugin context.
 */
export function apply(ctx) {
  const { description, content } = readSkill()
  const register = () =>
    ctx.skills.register({
      name: SKILL_NAME,
      description,
      source: 'bundled',
      content,
      resourceBase: { kind: 'directory', path: fileURLToPath(SKILL_DIR) },
    })
  if (typeof ctx.effect === 'function') {
    ctx.effect(register)
  } else {
    register()
  }
}
