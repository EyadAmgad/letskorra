import { StyleSheet, Text, View } from 'react-native';

import { formatDateParts } from '@/lib/format';
import { brand, radius, spacing } from '@/theme';

/** Navy calendar block with a red strip, the same in both themes. */
export function DateBlock({ iso }: { iso: string }) {
  const { day, date, month } = formatDateParts(iso);

  return (
    <View style={styles.block}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={styles.day}>
        {day}
      </Text>
      <View style={styles.body}>
        <Text style={styles.date}>{date}</Text>
        <Text numberOfLines={1} style={styles.month}>
          {month}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { width: 68, borderRadius: radius.sm, overflow: 'hidden', backgroundColor: brand.navy, alignSelf: 'flex-start' },
  day: { backgroundColor: brand.red, color: brand.onNavy, fontSize: 11, fontWeight: '700', textAlign: 'center', paddingVertical: 3, paddingHorizontal: 2 },
  body: { alignItems: 'center', paddingVertical: spacing.xs },
  date: { color: brand.onNavy, fontSize: 24, fontWeight: '800' },
  month: { color: brand.onNavyMuted, fontSize: 11 },
});
