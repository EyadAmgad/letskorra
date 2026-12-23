import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/ui/screen';
import { tr } from '@/lib/i18n';
import {
  filterMatches,
  MatchCard,
  MatchFilters,
  MatchFiltersBar,
  NO_FILTERS,
  useMatchesStore,
} from '@/features/matches';
import { getPitch } from '@/features/pitches';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/use-theme';

export default function HomeScreen() {
  const theme = useTheme();
  const [filters, setFilters] = useState<MatchFilters>(NO_FILTERS);
  const allMatches = useMatchesStore((s) => s.matches);
  const matches = useMemo(() => filterMatches(allMatches, filters), [allMatches, filters]);
  const formats = useMemo(
    () => [...new Set(allMatches.map((m) => m.playersPerSide))].sort((a, b) => a - b),
    [allMatches],
  );

  return (
    <Screen title={tr('home.title')}>
      <MatchFiltersBar formats={formats} count={matches.length} value={filters} onChange={setFilters} />
      <FlatList
        data={matches}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => (
          <MatchCard
            match={item}
            pitch={getPitch(item.pitchId)}
            onPress={() => router.push({ pathname: '/matches/[id]', params: { id: item.id } })}
          />
        )}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: theme.textMuted }]}>
            {tr('home.empty')}
          </Text>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { paddingBottom: spacing.lg },
  empty: { textAlign: 'center', marginTop: spacing.xl },
});
