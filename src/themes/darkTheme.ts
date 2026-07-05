export const darkTheme = {
  colors: {
    // Primary — Fresh Mint (health / freshness)
    primary: '#34D399',
    primaryDark: '#10B981',
    primaryLight: '#6EE7B7',

    // Secondary — Electric Sky (activity / hydration)
    secondary: '#38BDF8',
    secondaryDark: '#0EA5E9',
    secondaryLight: '#7DD3FC',

    // Accent — Sunset Coral (energy / calories)
    accent: '#FB923C',
    accentDark: '#F97316',
    accentLight: '#FDBA74',

    // Extra accents
    purple: '#A78BFA',
    pink: '#F472B6',
    yellow: '#FACC15',

    // Backgrounds — deep blue-charcoal instead of flat black
    background: '#0A0E13',
    backgroundDark: '#06080C',
    backgroundLight: '#11161D',

    // Surfaces
    surface: '#151B23',
    surfaceVariant: '#1C242E',
    surfaceBright: '#232D39',

    // Text
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    textDisabled: '#64748B',
    textOnPrimary: '#052E1C',
    textOnSecondary: '#062A3D',
    textOnAccent: '#3B1704',

    // Status
    success: '#34D399',
    warning: '#FACC15',
    error: '#F87171',
    info: '#38BDF8',

    // Borders
    border: 'rgba(148, 163, 184, 0.12)',
    borderLight: 'rgba(148, 163, 184, 0.24)',

    // Inputs
    inputBackground: '#1C242E',
    inputText: '#F8FAFC',
    inputPlaceholder: '#64748B',

    // Glassmorphism
    glassBackground: 'rgba(21, 27, 35, 0.85)',
    glassBorder: 'rgba(248, 250, 252, 0.08)',
    glassShadow: '0px 8px 32px rgba(0, 0, 0, 0.2)',
  },

  gradients: {
    primary: ['#34D399', '#0EA5E9'] as const,
    sunset: ['#FB923C', '#F472B6'] as const,
    ocean: ['#38BDF8', '#818CF8'] as const,
    card: ['#1C2733', '#12181F'] as const,
    hero: ['#123328', '#0D1F2A'] as const,
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },

  borderRadius: {
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
    pill: 999,
  },

  shadows: {
    sm: '0px 2px 8px rgba(0, 0, 0, 0.15)',
    md: '0px 4px 16px rgba(0, 0, 0, 0.2)',
    lg: '0px 8px 32px rgba(0, 0, 0, 0.25)',
    xl: '0px 12px 48px rgba(0, 0, 0, 0.3)',
  },

  typography: {
    fontFamily: 'System',
    h1: { fontSize: 32, fontWeight: '800' as const, letterSpacing: -0.5 },
    h2: { fontSize: 26, fontWeight: '700' as const, letterSpacing: -0.4 },
    h3: { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.3 },
    h4: { fontSize: 19, fontWeight: '700' as const, letterSpacing: -0.2 },
    h5: { fontSize: 17, fontWeight: '600' as const },
    h6: { fontSize: 15, fontWeight: '600' as const },
    body1: { fontSize: 17, fontWeight: '400' as const },
    body2: { fontSize: 15, fontWeight: '400' as const },
    body3: { fontSize: 13, fontWeight: '400' as const },
    caption: { fontSize: 12, fontWeight: '500' as const, letterSpacing: 0.2 },
    button: { fontSize: 16, fontWeight: '700' as const },
  },
};

export type DarkTheme = typeof darkTheme;
