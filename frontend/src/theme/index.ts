/** Traccoon Design Tokens — Deep Espresso / Warm Brown palette */

export const colors = {
  // ── Primary scale (Deep Espresso Brown) ──
  primary50: '#F0EBE6',
  primary100: '#D9CFC4',
  primary200: '#BFA98F',
  primary300: '#9C7B5C',
  primary400: '#7D5A3B',
  primary500: '#5C3D2E',
  primary600: '#4E3326',
  primary700: '#3E281E',
  primary800: '#2E1E16',
  primary: '#5C3D2E',
  primaryLight: '#7D5A3B',
  primaryDark: '#3E281E',

  // ── Secondary scale (Rich Warm Brown) ──
  secondary50: '#EDE6DC',
  secondary100: '#D4C4A8',
  secondary200: '#B99E72',
  secondary300: '#A07E4F',
  secondary400: '#8B6A3E',
  secondary500: '#755430',
  secondary600: '#604326',
  secondary700: '#4A331D',
  secondary800: '#362514',
  secondary: '#755430',
  secondaryLight: '#A07E4F',
  secondaryDark: '#604326',

  // ── Tertiary scale (Charcoal) ──
  tertiary50: '#6B6B6B',
  tertiary100: '#5A5A5A',
  tertiary200: '#4A4A4A',
  tertiary300: '#3D3D3D',
  tertiary400: '#333333',
  tertiary500: '#2D2D2D',
  tertiary600: '#242424',
  tertiary700: '#1A1A1A',
  tertiary800: '#111111',
  tertiary: '#2D2D2D',
  tertiaryLight: '#4A4A4A',
  tertiaryDark: '#1A1A1A',

  // ── Neutral ──
  neutral: '#FAF7F2',

  // ── Semantic aliases ──
  accent: '#8B6A3E',
  accentLight: '#A07E4F',
  accentDark: '#604326',

  // ── Backgrounds ──
  background: '#FAF7F2',       // warm off-white — page bg
  surface: '#FFFFFF',          // pure white — cards
  surfaceElevated: '#F0EBE6',  // warm tinted — inputs, inner sections
  surfaceDark: '#2E1E16',      // deepest brown — inverted cards

  // ── Borders ──
  border: '#BFA98F',           // warm mid-brown — strong borders
  borderLight: '#D9CFC4',      // warm light — subtle dividers

  // ── Text ──
  textPrimary: '#2E1E16',      // deepest brown — headings, body
  textSecondary: '#604326',    // secondary600 — labels
  textMuted: '#8B6A3E',        // warm muted brown — placeholders
  textInverse: '#FAF7F2',      // lightest warm — text on dark
  textOnDark: '#FAF7F2',

  // ── Button variants ──
  btnPrimary: '#5C3D2E',
  btnPrimaryText: '#FAF7F2',
  btnSecondary: '#F0EBE6',
  btnSecondaryText: '#5C3D2E',
  btnInverted: '#2E1E16',
  btnInvertedText: '#FAF7F2',
  btnOutlined: 'transparent',
  btnOutlinedBorder: '#5C3D2E',
  btnOutlinedText: '#5C3D2E',

  // ── Semantic states ──
  success: '#00895E',
  warning: '#C98A00',
  danger: '#C0392B',
  info: '#2980B9',

  // ── Misc ──
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  overlay: 'rgba(46, 30, 22, 0.65)',
} as const;

// ── Spacing ──
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

// ── Border radius ──
export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

// ── Typography ──
export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 26,
  hero: 34,
} as const;

export const fontWeight = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const lineHeight = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
} as const;

// ── Shadows ──
export const shadow = {
  sm: {
    shadowColor: '#2D2D2D',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#2D2D2D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#2D2D2D',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

// ── Convenience theme object ──
export const theme = {
  colors,
  spacing,
  radius,
  fontSize,
  fontWeight,
  fontFamily,
  lineHeight,
  shadow,
} as const;

export default theme;