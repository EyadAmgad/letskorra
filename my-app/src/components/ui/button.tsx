import { Pressable, StyleSheet, Text } from 'react-native';

import { radius, spacing } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { Icon, IconName } from './icon';

type Props = {
  label: string;
  onPress: () => void;
  /** accent: the one red call to action. danger: undoing something, such as leaving. */
  variant?: 'primary' | 'secondary' | 'accent' | 'danger';
  icon?: IconName;
  disabled?: boolean;
};

export function Button({ label, onPress, variant = 'primary', icon, disabled = false }: Props) {
  const theme = useTheme();
  const look = {
    primary: { fill: theme.primary, edge: theme.primary, text: theme.onPrimary },
    accent: { fill: theme.accent, edge: theme.accent, text: theme.onAccent },
    secondary: { fill: theme.surface, edge: theme.border, text: theme.primary },
    danger: { fill: theme.surface, edge: theme.accent, text: theme.accent },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: look.fill, borderColor: look.edge, opacity: disabled ? 0.45 : pressed ? 0.8 : 1 },
      ]}>
      {icon ? <Icon name={icon} color={look.text} size={18} /> : null}
      <Text style={[styles.label, { color: look.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 15, fontWeight: '700' },
});
