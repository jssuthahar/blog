import { SITE, AUTHOR } from '../config';
import { ATTACK_SIMULATIONS, type AttackStep } from './attack-simulations';
import { SETTINGS_SIMULATIONS } from './settings-simulations';
import { CATEGORIES, postUrl, stripAuthorNotes, type Post } from './posts';

/**
 * Components whose words live outside the post body, written out as text.
 * Without this an assistant reading the Markdown sees an empty tag where the
 * page shows twelve attacks and their solutions.
 */
function expandComponents(body: string): string {
  const steps = (list: AttackStep[]) =>
    list.map((s, i) => `${i + 1}. "${s.screen.join(' / ')}": ${s.behind}`).join('\n');
  const attacks = () =>
    ATTACK_SIMULATIONS.map(
      (a) => `### ${a.name}\n\n**The attack**\n\n${steps(a.attack)}\n\n**The solution**\n\n${steps(a.solution)}\n\n**Remember:** ${a.rule}`,
    ).join('\n\n');
  const settings = (tag: string, set: string) => {
    const sim = SETTINGS_SIMULATIONS[set as keyof typeof SETTINGS_SIMULATIONS];
    if (!sim) return tag;
    return sim.tasks.map((t) => `- **${sim.label}, ${t.name}:** ${t.screens.map((s) => s.tap).join(' > ')}. ${t.done}`).join('\n');
  };
  return body
    // Imports only ever sit above the first line of prose in an MDX post.
    .replace(/^(?:\s*import .+ from .+;[ \t]*\n)+/, '')
    .replace(/^<SettingsSimulator set="(\w+)" \/>$/gm, settings)
    .replace(/^<AttackSimulator\b[^>]*\/>$/gm, attacks).replace(/^<VideoSchema\b[\s\S]*?^\/>$/gm, '');
}

/**
 * A post as clean Markdown: title, metadata, highlight, body and FAQ.
 *
 * Shared by the per-post twin (/blog/<slug>.md) and /llms-full.txt, so the
 * two can never describe the same article differently.
 */
export function postMarkdown(post: Post): string {
  const { data } = post;
  const url = new URL(postUrl(post), SITE.url).href;

  const frontmatter = [
    `# ${data.title}`,
    '',
    `> ${data.description}`,
    '',
    `- **Author:** ${AUTHOR.name} (${AUTHOR.alternateName})`,
    `- **Published:** ${data.publishedAt.toISOString().slice(0, 10)}`,
    data.updatedAt ? `- **Updated:** ${data.updatedAt.toISOString().slice(0, 10)}` : null,
    `- **Category:** ${CATEGORIES[data.category].label}`,
    data.tags.length ? `- **Tags:** ${data.tags.join(', ')}` : null,
    `- **Canonical URL:** ${url}`,
    '',
    '---',
    '',
    // The highlight is the passage most often quoted, and it no longer lives
    // in the body — emit it so the Markdown twin is not missing the summary.
    `**Highlight:** ${data.highlight ?? data.description}`,
    '',
    '',
  ]
    .filter((line) => line !== null)
    .join('\n');

  const faq = data.faq.length
    ? '\n\n---\n\n## Frequently asked questions\n\n' +
      data.faq.map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')
    : '';

  return `${frontmatter}${expandComponents(stripAuthorNotes(post.body ?? ''))}${faq}\n`;
}
