import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Chip } from '@/components/ui/chip';
import { getPitch } from '@/features/pitches';
import { tr } from '@/lib/i18n';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { isOrganizer, isParticipant } from '../model/participation';
import { isUpcoming } from '../model/time';
import { useMatchesStore } from '../store';
import { MatchCard } from './match-card';

export function MyMatchesList() {
  const theme = useTheme();
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const matches = useMatchesStore((s) => s.matches);

  const mine = useMemo(() => {
    const now = new Date();
    const own = matches.filter((m) => isParticipant(m) || isOrganizer(m));
    return tab === 'upcoming'
      ? own.filter((m) => isUpcoming(m, now)).sort((a, b) => a.startsAt.localeCompare(b.startsAt))
      : own.filter((m) => !isUpcoming(m, now)).sort((a, b) => b.startsAt.localeCompare(a.startsAt));
  }, [matches, tab]);

  return (
    <>
      <View style={styles.tabs}>
        <Chip label={tr('my.upcoming')} selected={tab === 'upcoming'} onPress={() => setTab('upcoming')} />
        <Chip label={tr('my.past')} selected={tab === 'past'} onPress={() => setTab('past')} />
      </View>
      <FlatList
        data={mine}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => (
          <MatchCard
            match={item}
            pitch={getPitch(item.pitchId)}
            tag={tr(isOrganizer(item) ? 'my.organizer' : 'my.joined')}
            onPress={() => router.push({ pathname: '/matches/[id]', params: { id: item.id } })}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: theme.textMuted }]}>
            {tr(tab === 'upcoming' ? 'my.emptyUpcoming' : 'my.emptyPast')}
          </Text>
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', gap: spacing.sm },
  list: { paddingBottom: spacing.lg },
  empty: { textAlign: 'center', marginTop: spacing.xl },
});
