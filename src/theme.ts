export const colors = {
  brand: '#0D7052',
  brandDark: '#0A5B42',
  soft: '#EAF1EC',
  mint: '#E3F2EA',
  background: '#F2F6F3',
  surface: '#FFFFFF',
  text: '#16221C',
  muted: '#5A6B61',
  border: '#E4EBE6',
} as const;

export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  heading: 'PlusJakartaSans_800ExtraBold',
} as const;

// Escala compartida para la lectura y las acciones del envío.
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const radii = { control: 12, card: 20, pill: 999 } as const;
export const typeScale = { label: 14, body: 16, heading: 18, title: 24 } as const;
