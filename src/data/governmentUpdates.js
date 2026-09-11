/**
 * Government & property procedure updates for Delhi (DDA, L&DO, Sub-Registrar,
 * circle rates, mutation). Entries must cite a real, verifiable official
 * source — this file starts empty rather than carrying invented notices; see
 * the project plan for how entries are sourced before publishing.
 *
 * Shape per update:
 * {
 *   slug, category, title, date (ISO), summary, body: [paragraphs],
 *   officialSource: { label, url },
 *   seo: { title, description },
 * }
 */
export const governmentUpdates = [];

export const getUpdate = (slug) => governmentUpdates.find((u) => u.slug === slug);
