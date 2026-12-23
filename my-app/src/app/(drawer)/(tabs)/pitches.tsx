import { FlatList, StyleSheet, View } from 'react-native';

import { Screen } from '@/components/ui/screen';
import { PitchCard, SAMPLE_PITCHES } from '@/features/pitches';
import { tr } from '@/lib/i18n';
import { spacing } from '@/theme';

export default function PitchesScreen() {
  return (
    <Screen title={tr('pitches.title')}>
      <FlatList
        data={SAMPLE_PITCHES}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => <PitchCard pitch={item} />}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({ list: { paddingBottom: spacing.lg } });
