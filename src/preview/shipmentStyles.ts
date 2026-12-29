import { StyleSheet } from 'react-native';
import { colors, fonts, spacing, radii, typeScale } from '../theme';

export const shipmentStyles = StyleSheet.create({
  screen: { gap: spacing.md },
  heading: { fontFamily: fonts.bold, color: colors.text, fontSize: typeScale.title, lineHeight: 34 },
  header: { gap: spacing.md, paddingVertical: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.border },
  code: { fontFamily: fonts.bold, color: colors.text, fontSize: typeScale.body, lineHeight: 24, flexShrink: 1 },
  card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderLeftWidth: 3, borderLeftColor: colors.brand, borderRadius: radii.control, padding: spacing.md, gap: spacing.sm },
  status: { alignSelf: 'flex-start', borderRadius: radii.pill, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, color: colors.brandDark, backgroundColor: colors.soft, fontSize: typeScale.label, fontFamily: fonts.semibold, flexShrink: 1 },
  route: { padding: spacing.lg, borderRadius: radii.control, backgroundColor: colors.soft, gap: spacing.md },
  address: { gap: spacing.xs },
  meta: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.sm },
});

export const shipmentStatusColors: Record<string, { color: string; backgroundColor: string }> = {
  PENDING: { color: '#805400', backgroundColor: '#fff3cd' },
  IN_ROUTE: { color: '#17569b', backgroundColor: '#e5efff' },
  DELIVERED: { color: '#0a5b42', backgroundColor: '#e3f2ea' },
  NOT_DELIVERED: { color: '#94332d', backgroundColor: '#fcecea' },
  CANCELED: { color: '#94332d', backgroundColor: '#fcecea' },
  RESCHEDULED: { color: '#735018', backgroundColor: '#fff3d6' },
};
