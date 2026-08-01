/** @typedef {'varied'|'original'|'neo-brutal'|'glassmorphism'|'soft-ui'|'material'|'minimal'|'editorial'|'retro'|'cyber'|'neon'|'gradient'|'holographic'|'claymorphism'|'skeuomorphic'|'blueprint'|'monochrome'|'high-contrast'|'organic'|'luxury'|'playful'} DesignThemeId */
/** @typedef {Exclude<DesignThemeId, 'varied'>} AppliedDesignThemeId */

/**
 * @typedef {object} DesignThemeOption
 * @property {DesignThemeId} id
 * @property {string} label
 * @property {string} description
 * @property {string} swatch
 */

/** @type {readonly DesignThemeOption[]} */
export const designThemes = Object.freeze([
  {
    id: 'varied',
    label: 'Varied',
    description: 'Cycle a different design across neighboring specimens.',
    swatch: 'conic-gradient(from 45deg,#ffef5c,#ff8db3,#8be9ff,#b8ff70,#cbb8ff,#ffef5c)'
  },
  {
    id: 'original',
    label: 'Original',
    description: 'Preserve the source material without design overrides.',
    swatch: 'linear-gradient(135deg,#ffffff 0 50%,#07111f 50%)'
  },
  {
    id: 'neo-brutal',
    label: 'Neo brutal',
    description: 'Heavy outlines, flat color and offset shadows.',
    swatch: 'linear-gradient(135deg,#ffef5c 0 58%,#ff8db3 58%)'
  },
  {
    id: 'glassmorphism',
    label: 'Glassmorphism',
    description: 'Translucent surfaces, blur, glow and light borders.',
    swatch: 'linear-gradient(135deg,#6b5cffaa,#28d7ffaa,#ffffff88)'
  },
  {
    id: 'soft-ui',
    label: 'Soft UI',
    description: 'Low-contrast neumorphic surfaces and soft shadows.',
    swatch: 'linear-gradient(135deg,#ffffff,#cbd5e1)'
  },
  {
    id: 'material',
    label: 'Material',
    description: 'Tonal surfaces, restrained elevation and rounded geometry.',
    swatch: 'linear-gradient(135deg,#6750a4,#eaddff)'
  },
  {
    id: 'minimal',
    label: 'Minimal',
    description: 'Quiet monochrome surfaces and hairline borders.',
    swatch: 'linear-gradient(135deg,#ffffff 0 70%,#111827 70%)'
  },
  {
    id: 'editorial',
    label: 'Editorial',
    description: 'Paper, serif typography and print-like rules.',
    swatch: 'linear-gradient(135deg,#f5eedc,#1d1b17)'
  },
  {
    id: 'retro',
    label: 'Retro',
    description: 'Desktop bevels, warm plastic and pixel-era contrast.',
    swatch: 'linear-gradient(135deg,#f4d35e,#7c5c3b)'
  },
  {
    id: 'cyber',
    label: 'Cyber',
    description: 'Angular dark surfaces with cyan technical accents.',
    swatch: 'linear-gradient(135deg,#071016,#00ffd5)'
  },
  {
    id: 'neon',
    label: 'Neon',
    description: 'Dark backgrounds, luminous borders and glow.',
    swatch: 'linear-gradient(135deg,#13051c,#ff4de1,#38d9ff)'
  },
  {
    id: 'gradient',
    label: 'Gradient',
    description: 'Expressive multicolor surfaces and soft color depth.',
    swatch: 'linear-gradient(135deg,#7957ff,#ff4ca2,#ff9f43)'
  },
  {
    id: 'holographic',
    label: 'Holographic',
    description: 'Iridescent cyan, violet, yellow and mint surfaces.',
    swatch: 'linear-gradient(115deg,#8df5ff,#ddadff,#fff7a3,#9fffd7)'
  },
  {
    id: 'claymorphism',
    label: 'Claymorphism',
    description: 'Inflated pastel volumes with deep inset highlights.',
    swatch: 'linear-gradient(135deg,#a9c8ff,#f5b9df)'
  },
  {
    id: 'skeuomorphic',
    label: 'Skeuomorphic',
    description: 'Gloss, bevels and physical material imitation.',
    swatch: 'linear-gradient(#ffffff,#9ca3af)'
  },
  {
    id: 'blueprint',
    label: 'Blueprint',
    description: 'Engineering blue, grids and technical linework.',
    swatch: 'linear-gradient(135deg,#0f4f91,#9bd5ff)'
  },
  {
    id: 'monochrome',
    label: 'Monochrome',
    description: 'Black, white and gray with no decorative color.',
    swatch: 'linear-gradient(135deg,#050505 0 50%,#f5f5f5 50%)'
  },
  {
    id: 'high-contrast',
    label: 'High contrast',
    description: 'Maximum legibility with thick white and black boundaries.',
    swatch: 'repeating-linear-gradient(135deg,#000 0 10px,#fff 10px 20px)'
  },
  {
    id: 'organic',
    label: 'Organic',
    description: 'Natural colors, rounded shapes and soft irregularity.',
    swatch: 'linear-gradient(135deg,#416f4d,#d8e7c8)'
  },
  {
    id: 'luxury',
    label: 'Luxury',
    description: 'Black, cream, restrained gold and serif detail.',
    swatch: 'linear-gradient(135deg,#0c0b0a,#d9bd76)'
  },
  {
    id: 'playful',
    label: 'Playful',
    description: 'Bright color, asymmetric radii and cartoon-like depth.',
    swatch: 'linear-gradient(135deg,#ff75c8,#ffef5c,#8be9ff)'
  }
]);

const variedThemes = designThemes.filter(
  (theme) => theme.id !== 'varied' && theme.id !== 'original'
);

/**
 * Resolve a selector value to the concrete design applied to one specimen.
 * @param {DesignThemeId} selection
 * @param {number} position
 * @returns {DesignThemeOption & { id: AppliedDesignThemeId }}
 */
export function resolveDesignTheme(selection, position) {
  if (selection !== 'varied') {
    const selected = designThemes.find((theme) => theme.id === selection);
    return /** @type {DesignThemeOption & { id: AppliedDesignThemeId }} */ (
      selected ?? designThemes[1]
    );
  }

  const normalizedPosition = Number.isFinite(position) ? Math.max(0, Math.trunc(position)) : 0;
  return /** @type {DesignThemeOption & { id: AppliedDesignThemeId }} */ (
    variedThemes[normalizedPosition % variedThemes.length]
  );
}

const VISUAL_STYLE_TAGS = new Set([
  'style',
  'surface',
  'expressive',
  'neo brutal',
  'neo brutalism',
  'brutal',
  'brutalist',
  'glass',
  'glassmorphism',
  'frosted',
  'soft ui',
  'neumorphic',
  'neumorphism',
  'material',
  'minimal',
  'editorial',
  'retro',
  'vintage',
  'pixel',
  'cyber',
  'cyberpunk',
  'neon',
  'gradient',
  'holographic',
  'iridescent',
  'clay',
  'claymorphism',
  'skeuomorphic',
  'skeuomorphism',
  'blueprint',
  'monochrome',
  'dark',
  'light',
  'colorful',
  'organic',
  'luxury',
  'playful',
  'decorative'
]);

/**
 * Returns true when a tag describes presentation rather than component meaning.
 * @param {string} value
 * @returns {boolean}
 */
export function isDesignStyleTag(value) {
  return VISUAL_STYLE_TAGS.has(
    String(value)
      .trim()
      .toLowerCase()
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
  );
}
