export const colors = {
  light: {
    primary: '#1546A0', onPrimary: '#FFFFFF',
    accent: '#C8102E', onAccent: '#FFFFFF',
    background: '#F5F4F0', surface: '#FFFFFF', border: '#DDDCD5',
    text: '#0E1A2B', textMuted: '#56627A',
  },
  dark: {
    primary: '#6C9BEF', onPrimary: '#08132A',
    accent: '#FF5A6E', onAccent: '#23040A',
    background: '#0B121E', surface: '#141E2E', border: '#263248',
    text: '#F1F3F7', textMuted: '#9DA8BC',
  },
} as const;

/** Side menu header: navy in both themes. */
export const brand = { navy: '#0E1A2B', onNavy: '#FFFFFF', onNavyMuted: '#AAB6CC', red: '#C8102E' } as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

export const radius = { sm: 6, md: 10 } as const;

export const typography = {
  title: { fontSize: 26, fontWeight: '800', letterSpacing: -0.3 },
  heading: { fontSize: 17, fontWeight: '700' },
  body: { fontSize: 15 },
  label: { fontSize: 13, fontWeight: '700' },
  caption: { fontSize: 12 },
} as const;
