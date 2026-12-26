import { TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';

import { spacing } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { Icon, IconName } from './icon';

type Props = Omit<TabTriggerSlotProps, 'ref'> & { icon: IconName; label: string };

export function TabButton({ icon, label, isFocused = false, ...props }: Props) {
  const theme = useTheme();
  const color = isFocused ? theme.primary : theme.textMuted;

  return (
    <Pressable {...props} accessibilityRole="tab" accessibilityState={{ selected: isFocused }} style={styles.tab}>
      <Icon name={icon} color={color} size={24} />
      <Text numberOfLines={1} style={[styles.label, { color, fontWeight: isFocused ? '700' : '500' }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tab: { flex: 1, maxWidth: 160, minHeight: 56, alignItems: 'center', justifyContent: 'center', gap: 2, paddingVertical: spacing.xs },
  label: { fontSize: 12 },
});
