import { componentVariantDefinitions } from './component-variants.js';

const SYSTEM_REFERENCES = Object.freeze({
  material: [{ label: 'Material Design 3', url: 'https://m3.material.io/' }],
  fluent: [{ label: 'Fluent 2 Design System', url: 'https://fluent2.microsoft.design/' }],
  carbon: [{ label: 'Carbon Design System', url: 'https://carbondesignsystem.com/' }],
  ant: [{ label: 'Ant Design specification', url: 'https://ant.design/docs/spec/introduce/' }],
  apple: [{ label: 'Apple Human Interface Guidelines', url: 'https://developer.apple.com/design/human-interface-guidelines/' }],
  spectrum: [{ label: 'Adobe Spectrum', url: 'https://spectrum.adobe.com/' }],
  primer: [{ label: 'GitHub Primer', url: 'https://primer.style/' }]
});

const DETAILS = Object.freeze({
  flat: {
    category: 'Visual style',
    definition: 'Flat design removes most simulated material depth and communicates hierarchy with color, spacing, scale and typography.',
    construction: ['Use solid fills and one-pixel boundaries.', 'Reserve shadows for overlays or exceptional hierarchy.', 'Express pressed and selected states through color and position rather than bevels.'],
    motion: 'Fast fades, color transitions and small translations.',
    bestFor: ['General application UI', 'Responsive interfaces', 'Dense control sets'],
    avoid: ['Removing every boundary when controls become hard to discover', 'Using color as the only state cue']
  },
  outline: {
    category: 'Control treatment',
    definition: 'Outline treatment makes the boundary the dominant visual signal while the interior remains transparent or nearly transparent.',
    construction: ['Use a clear 1–2 px stroke.', 'Match label and icon color to the boundary.', 'Fill the control only on hover, active or selected states.'],
    motion: 'Boundary-to-fill transition with no layout shift.',
    bestFor: ['Secondary actions', 'Toolbars', 'Low-emphasis controls'],
    avoid: ['Low-contrast borders', 'Using outline treatment for the only primary action']
  },
  'pill-outline': {
    category: 'Shape and control treatment',
    definition: 'Pill outline combines capsule geometry with a transparent interior and visible boundary.',
    construction: ['Use a radius at least half the control height.', 'Maintain generous horizontal padding.', 'Keep icons optically centered and avoid multiline labels.'],
    motion: 'Fill, border or slight scale response while preserving capsule geometry.',
    bestFor: ['Filters', 'Chips', 'Compact secondary actions', 'Segmented choices'],
    avoid: ['Long multiline content', 'Very dense data tables', 'Controls whose square geometry carries meaning']
  },
  tonal: {
    category: 'Color treatment',
    definition: 'Tonal design uses a low-saturation surface derived from the accent hue instead of a fully saturated primary fill.',
    construction: ['Mix the accent into the surface at low opacity.', 'Use a darker related foreground.', 'Keep elevation low and rely on tonal contrast.'],
    motion: 'Small tonal shifts and state layers.',
    bestFor: ['Secondary actions', 'Selected filters', 'Quiet emphasis'],
    avoid: ['Insufficient contrast between tonal surface and label', 'Too many unrelated accent families']
  },
  ghost: {
    category: 'Control treatment',
    definition: 'Ghost controls are visually minimal at rest and reveal their hit area through hover, focus or active feedback.',
    construction: ['Use transparent resting surfaces.', 'Keep labels and icons clearly visible.', 'Add a subtle state layer on interaction.'],
    motion: 'Short background fade and focus-ring appearance.',
    bestFor: ['Toolbars', 'Header actions', 'Contextual controls'],
    avoid: ['Touch interfaces without clear grouping', 'Primary actions that must be immediately discoverable']
  },
  material: {
    category: 'Design system',
    definition: 'Material Design is an adaptable system built around components, tokens, state layers, color roles, typography and controlled elevation.',
    construction: ['Use role-based color tokens.', 'Apply standardized shape and elevation levels.', 'Represent interaction through state layers and explicit semantic roles.'],
    motion: 'Purposeful easing that explains spatial and state change.',
    bestFor: ['Cross-platform products', 'Android-oriented interfaces', 'Token-driven systems'],
    avoid: ['Copying only purple colors and rounded corners', 'Mixing arbitrary elevation values']
  },
  fluent: {
    category: 'Design system',
    definition: 'Fluent 2 is Microsoft’s cross-platform design language using adaptive tokens, standardized corners and restrained depth.',
    construction: ['Use Fluent color, size, spacing and corner tokens.', 'Adapt density and behavior to the target platform.', 'Keep surfaces close and hierarchy legible.'],
    motion: 'Subtle, platform-aware transitions with restrained depth changes.',
    bestFor: ['Microsoft ecosystem products', 'Enterprise applications', 'Cross-platform productivity tools'],
    avoid: ['Applying one platform’s details unchanged everywhere', 'Excessive acrylic or glow']
  },
  carbon: {
    category: 'Design system',
    definition: 'Carbon is IBM’s open-source product design system, emphasizing systematic reuse, enterprise density and strong information hierarchy.',
    construction: ['Use the IBM type and spacing logic.', 'Favor square geometry and explicit component boundaries.', 'Use a restrained neutral palette with clear interactive blue roles.'],
    motion: 'Functional transitions with minimal ornament.',
    bestFor: ['Enterprise software', 'Data-heavy tools', 'Operational workflows'],
    avoid: ['Rounding every control', 'Decorative shadows that weaken density']
  },
  ant: {
    category: 'Design system',
    definition: 'Ant Design is an enterprise-oriented design system built for complex products, reusable patterns and predictable workflows.',
    construction: ['Use compact spacing and controlled radii.', 'Maintain a clear blue action hierarchy.', 'Build pages from repeatable enterprise patterns.'],
    motion: 'Brief feedback and continuity transitions.',
    bestFor: ['Admin applications', 'Business platforms', 'Complex form workflows'],
    avoid: ['Oversized decorative controls', 'Breaking established form and table conventions without reason']
  },
  apple: {
    category: 'Platform design guidance',
    definition: 'Apple HIG styling follows platform conventions, content hierarchy, harmonious geometry and system materials.',
    construction: ['Use platform-native roles and familiar symbols.', 'Align component geometry with the target Apple platform.', 'Use materials and translucency to establish hierarchy without obscuring content.'],
    motion: 'Direct manipulation, spring-like continuity and system-consistent transitions.',
    bestFor: ['Apple-platform applications', 'Touch-first controls', 'System-integrated experiences'],
    avoid: ['Treating blur alone as Apple design', 'Ignoring platform-specific behavior']
  },
  spectrum: {
    category: 'Design system',
    definition: 'Spectrum is Adobe’s design system for cohesive creative and productivity applications across platforms and scales.',
    construction: ['Use Spectrum color relationships and object styles.', 'Preserve clear focus, hover and selected states.', 'Adapt scale for desktop and mobile contexts.'],
    motion: 'Precise feedback with minimal distraction from creative content.',
    bestFor: ['Creative software', 'Professional tools', 'Cross-device applications'],
    avoid: ['Decorative color that competes with user content', 'Ignoring platform scale']
  },
  primer: {
    category: 'Design system',
    definition: 'Primer is GitHub’s design system for pragmatic, accessible and responsive product interfaces.',
    construction: ['Use semantic color and spacing tokens.', 'Favor compact borders and modest radii.', 'Design for responsive product workflows and developer content.'],
    motion: 'Minimal state feedback and clear loading transitions.',
    bestFor: ['Developer tools', 'Repository interfaces', 'Content-dense web applications'],
    avoid: ['Large decorative elevation', 'Using GitHub-like colors without Primer behavior and accessibility']
  },
  minimal: {
    category: 'Visual style',
    definition: 'Minimal UI removes nonessential ornament while retaining enough hierarchy, affordance and feedback to remain usable.',
    construction: ['Use a narrow neutral palette.', 'Rely on spacing, type scale and alignment.', 'Keep borders and shadows quiet but not absent when they communicate interaction.'],
    motion: 'Short fades and small positional feedback.',
    bestFor: ['Content-first products', 'Focused tools', 'Premium restrained interfaces'],
    avoid: ['Confusing minimalism with invisible controls', 'Excessively low contrast']
  },
  swiss: {
    category: 'Graphic design style',
    definition: 'Swiss or International Typographic Style emphasizes grid structure, sans-serif typography, objective hierarchy and asymmetric composition.',
    construction: ['Build on a strict grid.', 'Use strong scale contrast and left alignment.', 'Limit color and use it structurally.'],
    motion: 'Usually restrained; transitions reinforce grid and hierarchy.',
    bestFor: ['Typography-led pages', 'Dashboards with strong information hierarchy', 'Documentation'],
    avoid: ['Decorative type effects', 'Breaking the grid without a clear purpose']
  },
  editorial: {
    category: 'Web design practice',
    definition: 'Editorial web design adapts publication hierarchy, pacing and typography to interactive pages; it is a broad practice rather than one vendor design system.',
    construction: ['Use publication-style type hierarchy.', 'Build measured rhythm with rules, columns and whitespace.', 'Treat captions, citations and metadata as first-class elements.'],
    motion: 'Quiet transitions that do not interrupt reading.',
    bestFor: ['Articles', 'Magazines', 'Long-form documentation', 'Storytelling'],
    avoid: ['Applying serif fonts to unrelated application controls', 'Sacrificing scanning and navigation for print imitation']
  },
  'neo-brutal': {
    category: 'Visual style',
    definition: 'Neo-brutal UI uses heavy outlines, flat high-chroma color, blunt geometry and hard offset shadows.',
    construction: ['Use thick dark boundaries.', 'Use flat accent blocks and hard shadows.', 'Represent press by collapsing or translating the shadow.'],
    motion: 'Direct mechanical translations and abrupt state changes.',
    bestFor: ['Expressive products', 'Portfolio sites', 'High-energy marketing'],
    avoid: ['Dense enterprise screens', 'Using hard shadows without consistent geometry']
  },
  glass: {
    category: 'Visual style',
    definition: 'Glassmorphism uses translucent layered surfaces, background blur, luminous borders and depth from overlap.',
    construction: ['Place translucent surfaces over visible context.', 'Use blur and a light inner edge.', 'Maintain sufficient text contrast across changing backgrounds.'],
    motion: 'Soft fades, depth shifts and restrained parallax.',
    bestFor: ['Overlays', 'Media controls', 'Spatial interfaces'],
    avoid: ['Applying blur to every container', 'Unreadable text over complex imagery']
  },
  'soft-ui': {
    category: 'Visual style',
    definition: 'Soft UI or neumorphism creates molded surfaces through paired light and dark shadows on a low-contrast background.',
    construction: ['Match control and page surface colors.', 'Use paired inset or outset shadows.', 'Add explicit focus and state cues because depth alone is ambiguous.'],
    motion: 'Raised-to-inset press transitions.',
    bestFor: ['Small tactile demos', 'Limited control panels', 'Decorative widgets'],
    avoid: ['Accessibility-critical interfaces', 'Large dense applications']
  },
  clay: {
    category: 'Visual style',
    definition: 'Claymorphism uses rounded inflated volumes, pastel color, inner highlights and soft dimensional shadows.',
    construction: ['Use generous rounded geometry.', 'Combine inner highlight with broad soft shadow.', 'Keep palettes playful and moderately saturated.'],
    motion: 'Elastic scale and soft compression.',
    bestFor: ['Onboarding', 'Consumer apps', 'Playful dashboards'],
    avoid: ['Dense data tables', 'Very small controls where depth becomes noise']
  },
  'high-contrast': {
    category: 'Accessibility treatment',
    definition: 'High-contrast design maximizes distinguishability of text, boundaries, focus and state.',
    construction: ['Use strong foreground/background contrast.', 'Make focus and selected states geometrically explicit.', 'Do not rely on color alone.'],
    motion: 'Optional and minimal; state changes must remain clear without animation.',
    bestFor: ['Accessibility modes', 'Public terminals', 'Safety-relevant controls'],
    avoid: ['Using visual intensity without semantic clarity', 'Removing user-agent forced-color compatibility']
  },
  monochrome: {
    category: 'Visual style',
    definition: 'Monochrome UI uses black, white and gray hierarchy without decorative hue.',
    construction: ['Separate roles through value and weight.', 'Use line, texture and spacing for hierarchy.', 'Reserve one optional accent only when required for status.'],
    motion: 'Simple opacity and geometry transitions.',
    bestFor: ['Tools', 'Editorial interfaces', 'Brand-neutral prototypes'],
    avoid: ['Insufficient value contrast', 'Making destructive and positive states indistinguishable']
  },
  terminal: {
    category: 'Interface style',
    definition: 'Terminal styling borrows command-line typography, dark instrument surfaces and diagnostic color conventions.',
    construction: ['Use monospace type and compact rhythm.', 'Use dark surfaces with restrained diagnostic accents.', 'Keep labels literal and state output explicit.'],
    motion: 'Cursor, scan, type or status transitions used sparingly.',
    bestFor: ['Developer tools', 'Operations dashboards', 'Code and command interfaces'],
    avoid: ['Long prose', 'Fake terminal decoration that reduces usability']
  },
  blueprint: {
    category: 'Visual style',
    definition: 'Blueprint styling uses engineering blue, grids, measured linework and annotation-like typography.',
    construction: ['Use a regular technical grid.', 'Favor line drawings and outlined components.', 'Use monospace or technical sans typography.'],
    motion: 'Drawing, scanning and measurement transitions.',
    bestFor: ['Engineering tools', 'Diagrams', 'Technical explainers'],
    avoid: ['Text-heavy content on dense grids', 'Using grid decoration without alignment discipline']
  },
  neon: {
    category: 'Visual style',
    definition: 'Neon UI uses luminous colored edges, dark backgrounds and emitted-light effects.',
    construction: ['Start with a dark low-chroma surface.', 'Use one or two luminous accent hues.', 'Layer border, text and outer glow while protecting readability.'],
    motion: 'Pulse, flicker or glow expansion used with reduced-motion alternatives.',
    bestFor: ['Gaming', 'Music', 'Night-mode entertainment'],
    avoid: ['Long-form reading', 'Multiple competing glow colors']
  },
  luxury: {
    category: 'Visual style',
    definition: 'Luxury UI uses restrained palettes, premium typography, fine boundaries and deliberate whitespace.',
    construction: ['Use black, cream and a controlled metallic accent.', 'Favor high-contrast serif or refined sans typography.', 'Keep ornament sparse and precise.'],
    motion: 'Slow restrained fades and polished material transitions.',
    bestFor: ['Premium commerce', 'Fashion', 'Hospitality'],
    avoid: ['Overusing gold', 'Dense operational interfaces']
  },
  playful: {
    category: 'Visual style',
    definition: 'Playful UI uses vivid color, friendly geometry, illustration-like depth and energetic feedback.',
    construction: ['Use a small coordinated bright palette.', 'Vary radii and shape intentionally.', 'Use expressive but readable typography.'],
    motion: 'Bounce, squash, rotation and celebratory feedback.',
    bestFor: ['Education', 'Social features', 'Children’s products', 'Celebrations'],
    avoid: ['Safety-critical workflows', 'Animating every element continuously']
  },
  retro: {
    category: 'Visual style',
    definition: 'Retro UI references earlier desktop, arcade or hardware interfaces through bevels, limited palettes and period typography.',
    construction: ['Choose one historical reference period.', 'Use bevels, pixel grids or warm plastic consistently.', 'Preserve modern accessibility and semantics underneath.'],
    motion: 'Mechanical press, stepped animation or limited-frame transitions.',
    bestFor: ['Games', 'Nostalgic products', 'Themed media'],
    avoid: ['Mixing unrelated decades', 'Reproducing historical usability limitations']
  },
  gradient: {
    category: 'Color treatment',
    definition: 'Gradient design uses controlled color interpolation to create emphasis, depth or direction.',
    construction: ['Use a limited related palette.', 'Align gradient direction with hierarchy or motion.', 'Keep text contrast valid across the entire surface.'],
    motion: 'Slow background-position or hue movement.',
    bestFor: ['Primary actions', 'Hero areas', 'Creative products'],
    avoid: ['Rainbow gradients without hierarchy', 'Moving gradients behind dense text']
  },
  holographic: {
    category: 'Material style',
    definition: 'Holographic UI simulates iridescent reflective material through shifting spectral color and highlights.',
    construction: ['Use pale cyan, violet, yellow and mint shifts.', 'Add restrained specular edges.', 'Keep surrounding surfaces neutral.'],
    motion: 'Angle-dependent or slow spectral movement.',
    bestFor: ['Collectibles', 'Creative products', 'Special rewards'],
    avoid: ['Large text-heavy surfaces', 'High-frequency animated color shifts']
  },
  skeuomorphic: {
    category: 'Visual style',
    definition: 'Skeuomorphism represents familiar physical materials and controls through texture, bevel, gloss and depth.',
    construction: ['Choose a coherent physical material.', 'Use consistent light direction and surface response.', 'Map visual movement to the represented mechanism.'],
    motion: 'Physical press, rotation, sliding and spring response.',
    bestFor: ['Instrument controls', 'Audio tools', 'Tactile simulations'],
    avoid: ['Unrelated material mixtures', 'Decoration that obscures function']
  },
  organic: {
    category: 'Visual style',
    definition: 'Organic UI uses natural palettes, biomorphic curves, irregular rhythm and material warmth.',
    construction: ['Use earth or botanical colors.', 'Introduce controlled asymmetry and soft curves.', 'Keep interaction geometry predictable despite decorative irregularity.'],
    motion: 'Slow growth, breathing and fluid easing.',
    bestFor: ['Wellness', 'Sustainability', 'Food and nature products'],
    avoid: ['Random blob shapes without hierarchy', 'Irregular hit areas']
  },
  cyber: {
    category: 'Visual style',
    definition: 'Cyber UI uses angular dark instrumentation, technical labels and bright synthetic accents.',
    construction: ['Use clipped or chamfered geometry.', 'Use monospace metadata and compact labels.', 'Limit luminous accent color to active instrumentation.'],
    motion: 'Scan, glitch and targeting transitions with reduced-motion fallbacks.',
    bestFor: ['Science fiction', 'Games', 'Security and monitoring concepts'],
    avoid: ['Dense glitch effects', 'Low-legibility decorative codes']
  },
  pixel: {
    category: 'Visual style',
    definition: 'Pixel UI uses low-resolution geometry, stepped edges and limited arcade-like palettes.',
    construction: ['Align dimensions to a visible pixel unit.', 'Avoid antialiased decorative edges.', 'Use compact bitmap-like typography carefully.'],
    motion: 'Stepped frame animation and discrete position changes.',
    bestFor: ['Games', 'Retro tools', 'Collectible interfaces'],
    avoid: ['Long prose', 'Scaling that blurs the pixel grid']
  },
  bauhaus: {
    category: 'Graphic design style',
    definition: 'Bauhaus-inspired UI uses primary geometry, functional composition and bold flat color.',
    construction: ['Build with circles, rectangles and clear axes.', 'Use primary or limited high-chroma colors.', 'Let function determine composition.'],
    motion: 'Geometric translation, rotation and scale.',
    bestFor: ['Posters', 'Creative tools', 'Expressive landing pages'],
    avoid: ['Decorative geometry that competes with controls', 'Unstructured use of primary colors']
  },
  liquid: {
    category: 'Interaction treatment',
    definition: 'Liquid fill uses an animated fluid shape to indicate hover, activation, progress or state change.',
    construction: ['Clip an oversized rounded pseudo-element inside the component.', 'Animate rotation and vertical fill position.', 'Keep the label above the fluid layer.'],
    motion: 'Continuous slow wave plus state-triggered fill movement.',
    bestFor: ['Primary actions', 'Progress feedback', 'Playful controls'],
    avoid: ['Reduced-motion contexts without fallback', 'Dense control groups']
  },
  'light-sweep': {
    category: 'Interaction treatment',
    definition: 'Light sweep simulates a specular reflection moving over a polished surface.',
    construction: ['Clip a narrow diagonal highlight inside the component.', 'Move the highlight completely across on hover or focus.', 'Use a dark or polished base material.'],
    motion: 'Single controlled highlight pass.',
    bestFor: ['Premium actions', 'Media controls', 'Promotional UI'],
    avoid: ['Continuous looping across many controls', 'Bright sweeps behind labels']
  },
  magnetic: {
    category: 'Interaction treatment',
    definition: 'Magnetic interaction visually attracts a component toward the pointer or focus position.',
    construction: ['Apply bounded pointer-relative translation.', 'Move inner content less than the outer control.', 'Return with spring or eased motion.'],
    motion: 'Pointer-coupled translation with a stable keyboard-focus fallback.',
    bestFor: ['Large desktop CTAs', 'Portfolio interfaces', 'Interactive showcases'],
    avoid: ['Touch-only interfaces', 'Small dense controls', 'Large displacement that harms targeting']
  },
  'depth-3d': {
    category: 'Interaction treatment',
    definition: '3D depth represents physical travel with a thick lower edge, cast shadow and active displacement.',
    construction: ['Build a visible lower edge in a darker related color.', 'Translate the control toward that edge on press.', 'Reduce shadow distance exactly with travel.'],
    motion: 'Fast mechanical press and release.',
    bestFor: ['Game controls', 'Primary actions', 'Tactile interfaces'],
    avoid: ['Subtle text links', 'Inconsistent light direction']
  },
  morphing: {
    category: 'Interaction treatment',
    definition: 'Morphing changes shape, spacing, label or icon arrangement continuously between states.',
    construction: ['Keep start and end states semantically equivalent.', 'Animate properties that interpolate cleanly.', 'Reserve enough space to prevent layout movement.'],
    motion: 'Shape and content interpolation with explicit reduced-motion behavior.',
    bestFor: ['Stateful actions', 'Compact controls', 'Expressive navigation'],
    avoid: ['Changing meaning during the morph', 'Layout shifts around the control']
  }
});

const PHYSICAL_DOCS = Object.freeze({
  industrial: ['Industrial control', 'Physical control design prioritizing safety, explicit state and reliable actuation in operational environments.'],
  controller: ['Game controller', 'Physical input design organized around reach, muscle memory, tactile differentiation and rapid repeated action.'],
  transport: ['Automotive control', 'Vehicle and cockpit control design optimized for constrained attention, rapid recognition and environmental durability.'],
  appliance: ['Appliance control', 'Domestic device control design combining durable hardware, compact labeling and clear operating state.'],
  architectural: ['Architectural control', 'Fixed building control design for shared spaces, public accessibility and long service life.'],
  accessible: ['Accessible control', 'Assistive physical control design with generous targets, explicit feedback and multiple modes of operation.'],
  tactile: ['Tactile control', 'General physical control design where shape, travel, resistance and feedback communicate operation.']
});

const DEFAULT_DETAIL = Object.freeze({
  category: 'Visual style',
  definition: 'A visual system applied consistently across component structure, state and interaction.',
  construction: ['Define reusable color, typography, shape and elevation tokens.', 'Adapt the style to each component family.', 'Preserve semantic state and accessible interaction.'],
  motion: 'Use motion only to explain state, hierarchy or direct manipulation.',
  bestFor: ['Interfaces where the style supports product purpose'],
  avoid: ['Applying only a color palette without the style’s structural rules']
});

/**
 * @param {string} id
 * @param {{label:string, description:string, swatch:string}} definition
 */
function makeDoc(id, definition) {
  const details = /** @type {any} */ (DETAILS)[id] ?? DEFAULT_DETAIL;
  return Object.freeze({
    id,
    label: definition.label,
    summary: definition.description,
    swatch: definition.swatch,
    category: details.category,
    definition: details.definition,
    construction: details.construction,
    motion: details.motion,
    bestFor: details.bestFor,
    avoid: details.avoid,
    references: /** @type {any} */ (SYSTEM_REFERENCES)[id] ?? []
  });
}

const visualDocs = Object.entries(componentVariantDefinitions)
  .filter(([id]) => id !== 'original')
  .map(([id, definition]) => makeDoc(id, definition));

const physicalDocs = Object.entries(PHYSICAL_DOCS).map(([id, [label, summary]]) => Object.freeze({
  id,
  label,
  summary,
  swatch: id === 'industrial' ? 'linear-gradient(135deg,#f0b429 0 50%,#30343a 50%)' : 'linear-gradient(135deg,#e5e7eb,#334155)',
  category: 'Physical control domain',
  definition: summary,
  construction: ['Design the mechanism before decoration.', 'Differentiate controls through shape, position, travel and feedback.', 'Account for environment, reach, safety and maintenance.'],
  motion: 'Physical travel, illumination, sound or haptic feedback should correspond directly to actuation.',
  bestFor: ['Real-world control panels', 'Hardware interfaces', 'Simulation references'],
  avoid: ['Applying web-only visual effects that obscure the physical mechanism'],
  references: []
}));

export const designVariantDocs = Object.freeze([...visualDocs, ...physicalDocs]);

/** @param {string} id */
export function getDesignVariantDoc(id) {
  return designVariantDocs.find((doc) => doc.id === id) ?? null;
}
