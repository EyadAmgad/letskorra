import { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { getDirection } from '@/lib/i18n';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/use-theme';

/** Body of a screen that already has a navigation header with a back button. */
export function Page({ children }: { children: ReactNode }) {
  const theme = useTheme();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={[styles.content, { direction: getDirection() }]}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, paddingBottom: spacing.xl, gap: spacing.md, width: '100%', maxWidth: 640, marginHorizontal: 'auto' },
});
