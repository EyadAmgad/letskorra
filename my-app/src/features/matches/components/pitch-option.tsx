import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatMoney } from '@/lib/format';
import { tr } from '@/lib/i18n';
import { t } from '@/lib/localized';
import { Pitch } from '@/features/pitches';
import { radius, spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

type Props = { pitch: Pitch; selected: boolean; onPress: () => void };

export function PitchOption({ pitch, selected, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.card, { backgroundColor: theme.surface, borderColor: selected ? theme.primary : theme.border }]}>
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.text }]}>{t(pitch.name)}</Text>
        <Text style={{ color: theme.textMuted }}>
          {t(pitch.area)} · {tr(`surface.${pitch.surface}`)}
        </Text>
        <Text style={[styles.price, { color: theme.primary }]}>
          {tr('pitches.perHour', { price: formatMoney(pitch.pricePerHour) })}
        </Text>
      </View>
      <View style={[styles.radio, { borderColor: selected ? theme.primary : theme.border }]}>
        {selected ? <View style={[styles.dot, { backgroundColor: theme.primary }]} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // The border is always 2 wide, so selecting a card does not move the others.
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.md, borderWidth: 2 },
  info: { flex: 1, minWidth: 0, gap: 2 },
  name: typography.heading,
  price: typography.label,
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 10, height: 10, borderRadius: 5 },
});
