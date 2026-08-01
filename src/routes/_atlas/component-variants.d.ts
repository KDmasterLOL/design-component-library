export type ComponentVariantId =
  | 'original'
  | 'flat'
  | 'outline'
  | 'pill-outline'
  | 'tonal'
  | 'ghost'
  | 'material'
  | 'fluent'
  | 'carbon'
  | 'ant'
  | 'apple'
  | 'spectrum'
  | 'primer'
  | 'minimal'
  | 'swiss'
  | 'editorial'
  | 'neo-brutal'
  | 'glass'
  | 'soft-ui'
  | 'clay'
  | 'high-contrast'
  | 'monochrome'
  | 'terminal'
  | 'blueprint'
  | 'neon'
  | 'luxury'
  | 'playful'
  | 'retro'
  | 'gradient'
  | 'holographic'
  | 'skeuomorphic'
  | 'organic'
  | 'cyber'
  | 'pixel'
  | 'bauhaus'
  | 'liquid'
  | 'light-sweep'
  | 'magnetic'
  | 'depth-3d'
  | 'morphing';

export type ComponentFamily =
  | 'button'
  | 'placement'
  | 'physical'
  | 'code'
  | 'disclosure'
  | 'embed'
  | 'heading'
  | 'typography'
  | 'divider'
  | 'inline-code'
  | 'link'
  | 'popover'
  | 'line';

export type ComponentVariantOption = {
  id: ComponentVariantId;
  label: string;
  description: string;
  swatch: string;
  css: string;
  docId: string;
};

export type ComponentShape = 'free' | 'pill' | 'circle' | 'square';

export function componentFamilyForLibrary(slug: string): ComponentFamily;
export function componentShapeForSpecimen(specimen: {
  title: string;
  tags?: string[];
  html?: string;
}): ComponentShape;
export function sourceDesignForSpecimen(specimen: {
  family: ComponentFamily;
  title: string;
  sourceFile: string;
  tags: string[];
  html?: string;
  css?: string;
}): {
  label: string;
  description: string;
  swatch: string;
  variantId: ComponentVariantId | null;
  docId: string;
};
export function variantsForSpecimen(specimen: {
  family: ComponentFamily;
  title: string;
  sourceFile: string;
  tags: string[];
  html?: string;
  css?: string;
}): ComponentVariantOption[];
export function variantOption(id: ComponentVariantId, family: ComponentFamily): ComponentVariantOption;
export function variantCssFor(family: ComponentFamily, id: ComponentVariantId): string;
export function supportsAvailability(specimen: {
  family: ComponentFamily;
  title: string;
  tags?: string[];
}): boolean;
export function isAvailabilityOnlySpecimen(title: string): boolean;
export function isAvailabilityStateTag(value: string): boolean;
export function isDesignStyleTag(value: string): boolean;
export const componentVariantDefinitions: Readonly<Record<ComponentVariantId, Omit<ComponentVariantOption, 'css'>>>;
