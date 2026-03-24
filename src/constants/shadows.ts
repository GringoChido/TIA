import { colors } from './colors';

export const shadows = {
  standard: { x: 4, y: 4, color: colors.ink },
  featured: { x: 8, y: 8, color: colors.ink },
  hero: { x: 12, y: 12, color: colors.tomato },
  accent: { x: 6, y: 6, color: colors.cobalt },
} as const;

export type ShadowVariant = keyof typeof shadows;
