import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { tr } from '@/lib/i18n';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { Icon } from './icon';

/** Stands in for the back button when a screen was opened from a link, so there is nothing to go back to. */
export function HomeButton() {
  const theme = useTheme();

  return (
    <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={styles.button}>
      <Icon name="home" color={theme.primary} size={20} />
      <Text style={[styles.label, { color: theme.primary }]}>{tr('tab.home')}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, minHeight: 44, paddingHorizontal: spacing.md },
  label: { fontSize: 15, fontWeight: '700' },
});
