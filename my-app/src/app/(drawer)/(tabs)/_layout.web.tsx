import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { StyleSheet } from 'react-native';

import { TabButton } from '@/components/ui/tab-button';
import { tr } from '@/lib/i18n';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/use-theme';

/** Phones use the system tab bar (_layout.tsx). The web has none, so this one sits at the bottom too. */
export default function WebTabsLayout() {
  const theme = useTheme();

  return (
    <Tabs style={styles.tabs}>
      <TabSlot style={styles.slot} />
      <TabList style={[styles.bar, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
        <TabTrigger name="index" href="/" asChild>
          <TabButton icon="home" label={tr('tab.home')} />
        </TabTrigger>
        <TabTrigger name="pitches" href="/pitches" asChild>
          <TabButton icon="place" label={tr('tab.pitches')} />
        </TabTrigger>
        <TabTrigger name="create" href="/create" asChild>
          <TabButton icon="addCircle" label={tr('tab.create')} />
        </TabTrigger>
        <TabTrigger name="my-matches" href="/my-matches" asChild>
          <TabButton icon="calendar" label={tr('tab.myMatches')} />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabs: { flex: 1 },
  slot: { flex: 1 },
  bar: { flexDirection: 'row', justifyContent: 'center', borderTopWidth: 1, paddingHorizontal: spacing.sm },
});
