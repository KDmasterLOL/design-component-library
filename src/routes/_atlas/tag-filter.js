// @ts-check

/**
 * Toggle one tag without mutating the current selection.
 *
 * @param {readonly string[]} selectedTags
 * @param {string} tag
 * @returns {string[]}
 */
export function toggleSelectedTag(selectedTags, tag) {
  return selectedTags.includes(tag)
    ? selectedTags.filter((selectedTag) => selectedTag !== tag)
    : [...selectedTags, tag];
}

/**
 * Match a specimen against every selected tag.
 * An empty selection means that no tag filter is active.
 *
 * @param {readonly string[]} specimenTags
 * @param {readonly string[]} selectedTags
 * @returns {boolean}
 */
export function matchesSelectedTags(specimenTags, selectedTags) {
  return selectedTags.every((selectedTag) => specimenTags.includes(selectedTag));
}
