import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { formatMoney } from '@/lib/format';
import { tr } from '@/lib/i18n';
import { t } from '@/lib/localized';
import { radius, spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { openDirections, openLink } from '../links';
import { Pitch } from '../types';

export function PitchCard({ pitch }: { pitch: Pitch }) {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Text style={[styles.name, { color: theme.text }]}>{t(pitch.name)}</Text>
      <Text style={{ color: theme.textMuted }}>
        {t(pitch.area)} · {tr(`surface.${pitch.surface}`)}
      </Text>
      <Text style={{ color: theme.textMuted }}>{pitch.playersPerSide.map((n) => tr('format', { n })).join(' · ')}</Text>
      <Text style={[styles.price, { color: theme.primary }]}>
        {tr('pitches.perHour', { price: formatMoney(pitch.pricePerHour) })}
      </Text>
      <Text style={{ color: theme.textMuted }}>{pitch.facilities.map((f) => tr(`facility.${f}`)).join(' · ')}</Text>

      <View style={styles.actions}>
        <View style={styles.action}>
          <Button label={tr('pitches.call')} icon="call" variant="secondary" onPress={() => openLink(`tel:${pitch.phone}`)} />
        </View>
        <View style={styles.action}>
          <Button
            label={tr('pitches.whatsapp')}
            icon="chat"
            variant="secondary"
            onPress={() => openLink(`https://wa.me/${pitch.whatsapp.replace('+', '')}`)}
          />
        </View>
        <View style={styles.action}>
          <Button
            label={tr('pitches.directions')}
            icon="directions"
            onPress={() => openDirections(pitch)}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, borderRadius: radius.md, borderWidth: 1, gap: spacing.xs },
  name: typography.heading,
  price: { fontWeight: '700' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.sm },
  action: { flexGrow: 1 },
});
