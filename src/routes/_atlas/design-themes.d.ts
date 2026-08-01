export type DesignThemeId =
  | 'varied'
  | 'original'
  | 'neo-brutal'
  | 'glassmorphism'
  | 'soft-ui'
  | 'material'
  | 'minimal'
  | 'editorial'
  | 'retro'
  | 'cyber'
  | 'neon'
  | 'gradient'
  | 'holographic'
  | 'claymorphism'
  | 'skeuomorphic'
  | 'blueprint'
  | 'monochrome'
  | 'high-contrast'
  | 'organic'
  | 'luxury'
  | 'playful';

export type AppliedDesignThemeId = Exclude<DesignThemeId, 'varied'>;

export type DesignThemeOption = {
  id: DesignThemeId;
  label: string;
  description: string;
  swatch: string;
};

export const designThemes: readonly DesignThemeOption[];

export function resolveDesignTheme(
  selection: DesignThemeId,
  position: number
): DesignThemeOption & { id: AppliedDesignThemeId };

export function isDesignStyleTag(value: string): boolean;
