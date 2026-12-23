import { StyleSheet, Text, View } from 'react-native';

import { Page } from '@/components/ui/page';
import { tr } from '@/lib/i18n';
import { radius, spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

const STEPS = ['find', 'join', 'share'] as const;

export default function HowItWorksScreen() {
  const theme = useTheme();

  return (
    <Page>
      {STEPS.map((step, i) => (
        <View key={step} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.number, { color: theme.accent }]}>{i + 1}</Text>
          <View style={styles.text}>
            <Text style={[typography.heading, { color: theme.text }]}>{tr(`how.${step}.title`)}</Text>
            <Text style={[typography.body, { color: theme.textMuted }]}>{tr(`how.${step}.body`)}</Text>
          </View>
        </View>
      ))}
    </Page>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: spacing.md, padding: spacing.md, borderRadius: radius.md, borderWidth: 1 },
  number: { ...typography.title, width: 24 },
  text: { flex: 1, gap: spacing.xs },
});
