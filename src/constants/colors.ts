export const colors = {
  cobalt: '#1B5C9E',
  tomato: '#E8421A',
  marigold: '#E8C030',
  cream: '#F2ECD8',
  ink: '#1A1008',
  white: '#FFFFFF',
} as const;

export type ColorName = keyof typeof colors;
