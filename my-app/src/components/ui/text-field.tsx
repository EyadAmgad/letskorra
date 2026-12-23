import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from 'react-native';

import { radius, spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  error?: string;
};

export function TextField({ label, value, onChangeText, placeholder, keyboardType, error }: Props) {
  const theme = useTheme();

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textMuted}
        keyboardType={keyboardType}
        style={[styles.input, { backgroundColor: theme.surface, color: theme.text, borderColor: error ? theme.accent : theme.border }]}
      />
      {error ? <Text style={{ color: theme.accent }}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  label: typography.label,
  input: { minHeight: 48, borderRadius: radius.md, borderWidth: 1, paddingHorizontal: spacing.md, fontSize: 16 },
});
