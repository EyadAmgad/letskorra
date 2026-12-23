import { useNavigation } from 'expo-router';
import { ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getDirection, tr } from '@/lib/i18n';
import { radius, spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { Icon } from './icon';

export function Screen({ title, children, scroll = false }: { title: string; children?: ReactNode; scroll?: boolean }) {
  const theme = useTheme();
  const navigation = useNavigation();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background, direction: getDirection() }]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={tr('menu.open')}
          hitSlop={8}
          // The action bubbles up from the tab to the drawer around it.
          onPress={() => navigation.dispatch({ type: 'OPEN_DRAWER' })}
          style={[styles.menu, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Icon name="menu" color={theme.text} size={22} />
        </Pressable>
        <View style={styles.heading}>
          <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
          <View style={[styles.rule, { backgroundColor: theme.accent }]} />
        </View>
      </View>
      {scroll ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
          contentContainerStyle={styles.scrollContent}>
          {children}
        </ScrollView>
      ) : (
        <View style={styles.body}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // On web the tab bar floats over the top of the screen.
  container: { flex: 1, paddingTop: Platform.OS === 'web' ? 72 : spacing.md, paddingBottom: spacing.md, gap: spacing.md, width: '100%', maxWidth: 640, marginHorizontal: 'auto' },
  scrollContent: { paddingHorizontal: spacing.md, paddingBottom: spacing.xl, gap: spacing.md },
  body: { flex: 1, paddingHorizontal: spacing.md, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, gap: spacing.md },
  heading: { flex: 1, gap: spacing.xs },
  menu: { width: 44, height: 44, borderRadius: radius.md, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  title: typography.title,
  rule: { width: 28, height: 4, borderRadius: 2 },
});
