/**
 * Impromptu design tokens.
 * Keep in sync with DESIGN.md. Single source of truth for the app.
 */

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
} as const;

export const colors = {
  bg: '#0A1620',
  card: '#084C61',
  primary: '#C94840',
  primaryPressed: '#B33F38',
  mustard: '#E3B505',
  aqua: '#56A3A6',
  muted: '#4F6D7A',
  text: '#EFEAE3',
  border: 'rgba(239, 234, 227, 0.08)',
} as const;

export const type = {
  title: { fontSize: 20, fontWeight: '600' as const, letterSpacing: -0.2, lineHeight: 25 },
  section: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
  sectionSmall: { fontSize: 15, fontWeight: '600' as const, lineHeight: 20 },
  body: { fontSize: 14, fontWeight: '400' as const, lineHeight: 21 },
  button: { fontSize: 14, fontWeight: '500' as const, lineHeight: 18 },
  meta: { fontSize: 11, fontWeight: '400' as const, lineHeight: 15 },
  label: { fontSize: 10, fontWeight: '500' as const, letterSpacing: 1.5, lineHeight: 14 },
  wordmark: { fontSize: 28, fontWeight: '600' as const, letterSpacing: -0.5, lineHeight: 32 },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  card: 16,
  input: 12,
  inCardButton: 10,
  pill: 999,
} as const;

export const icon = {
  tabBar: 22,
  row: 18,
  meta: 14,
  badge: 12,
} as const;

export const button = {
  primaryHeight: 44,
  inCardHeight: 36,
  fabSize: 48,
} as const;
