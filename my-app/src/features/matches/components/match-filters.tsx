import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/ui/chip';
import { tr } from '@/lib/i18n';
import { spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { MatchFilters } from '../types';

type Props = {
  formats: number[];
  count: number;
  value: MatchFilters;
  onChange: (next: MatchFilters) => void;
};

export function MatchFiltersBar({ formats, count, value, onChange }: Props) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bar} contentContainerStyle={styles.row}>
        <Chip label={tr('filter.all')} selected={value.playersPerSide === null} onPress={() => onChange({ ...value, playersPerSide: null })} />
        {formats.map((n) => (
          <Chip
            key={n}
            label={tr('format', { n })}
            selected={value.playersPerSide === n}
            onPress={() => onChange({ ...value, playersPerSide: value.playersPerSide === n ? null : n })}
          />
        ))}
      </ScrollView>
      <View style={[styles.summary, { borderTopColor: theme.border }]}>
        <Text style={[styles.count, { color: theme.textMuted }]}>{tr('home.count', { n: count })}</Text>
        <Chip
          label={tr('filter.spots')}
          selected={value.onlyWithSpots}
          onPress={() => onChange({ ...value, onlyWithSpots: !value.onlyWithSpots })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  bar: { flexGrow: 0, flexShrink: 0 },
  row: { gap: spacing.sm },
  summary: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, paddingTop: spacing.sm },
  count: typography.label,
});
