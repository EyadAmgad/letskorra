import { Href, router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chip } from '@/components/ui/chip';
import { Icon, IconName } from '@/components/ui/icon';
import { isParticipant, isUpcoming, useMatchesStore } from '@/features/matches';
import { useProfileStore } from '@/features/profile';
import { getDirection, tr, useLanguageStore } from '@/lib/i18n';
import { brand, spacing, typography } from '@/theme';
import { useIsDark, useThemeStore } from '@/theme/preference';
import { useTheme } from '@/theme/use-theme';

export function SideMenu({ onClose }: { onClose: () => void }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { name, position } = useProfileStore();
  const played = useMatchesStore((s) => s.matches.filter((m) => isParticipant(m) && !isUpcoming(m)).length);
  const { language, setLanguage } = useLanguageStore();
  const setDark = useThemeStore((s) => s.setDark);
  const dark = useIsDark();

  const go = (href: Href) => {
    onClose();
    router.push(href);
  };

  return (
    <ScrollView style={{ direction: getDirection() }} contentContainerStyle={{ paddingBottom: insets.bottom + spacing.lg }}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
        <Text style={styles.name}>{name.trim() || tr('menu.guest')}</Text>
        <Text style={styles.detail}>{tr(`position.${position}`)}</Text>
        <Text style={styles.detail}>{tr('menu.played', { n: played })}</Text>
        <View style={styles.rule} />
      </View>

      <Item icon="person" label={tr('profile.title')} onPress={() => go('/profile')} />

      <Row icon="language" label={tr('profile.language')} />
      <View style={styles.languages}>
        <Chip label="English" selected={language === 'en'} onPress={() => setLanguage('en')} />
        <Chip label="العربية" selected={language === 'ar'} onPress={() => setLanguage('ar')} />
      </View>

      <Row icon="dark" label={tr('menu.darkMode')}>
        <Switch
          accessibilityLabel={tr('menu.darkMode')}
          value={dark}
          onValueChange={setDark}
          trackColor={{ true: theme.primary, false: theme.border }}
        />
      </Row>

      <Item icon="help" label={tr('menu.howItWorks')} onPress={() => go('/how-it-works')} />
      <Item icon="info" label={tr('menu.about')} onPress={() => go('/about')} />
    </ScrollView>
  );
}

function Row({ icon, label, children }: { icon: IconName; label: string; children?: React.ReactNode }) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <Icon name={icon} color={theme.textMuted} size={20} />
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      {children}
    </View>
  );
}

function Item({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
      <Row icon={icon} label={label} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: brand.navy, padding: spacing.lg, gap: spacing.xs, marginBottom: spacing.sm },
  // The box sits at the start side, so a Latin name lines up in Arabic too.
  name: { ...typography.title, alignSelf: 'flex-start', color: brand.onNavy },
  detail: { ...typography.body, color: brand.onNavyMuted },
  rule: { width: 28, height: 4, borderRadius: 2, backgroundColor: brand.red, marginTop: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 52, paddingHorizontal: spacing.lg },
  label: { ...typography.body, fontWeight: '600', flex: 1 },
  languages: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
});
