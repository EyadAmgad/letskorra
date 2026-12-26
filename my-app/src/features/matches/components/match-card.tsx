import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatClock, formatMoney } from '@/lib/format';
import { tr } from '@/lib/i18n';
import { t } from '@/lib/localized';
import { radius, spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';
import { Pitch } from '@/features/pitches/types';

import { fillLevel, spotsLeft } from '../model/spots';
import { isUpcoming } from '../model/time';
import { Match } from '../types';
import { DateBlock } from './date-block';
import { FillBar } from './fill-bar';

type Props = { match: Match; pitch: Pitch | undefined; onPress?: () => void; tag?: string; priceLabel?: string };

export function MatchCard({ match, pitch, onPress, tag, priceLabel }: Props) {
  const theme = useTheme();
  const spots = spotsLeft(match);
  const ended = !isUpcoming(match);
  const urgent = !ended && fillLevel(match) === 'nearly-full';
  const status = ended ? tr('card.ended') : spots > 0 ? tr('spots', { n: spots }) : tr('full');

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? 0.85 : 1 },
      ]}>
      <View style={styles.top}>
        <DateBlock iso={match.startsAt} />
        <View style={styles.info}>
          <Text numberOfLines={2} style={[styles.title, { color: theme.text }]}>
            {t(match.title)}
          </Text>
          <Text style={[styles.time, { color: theme.primary }]}>
            {formatClock(match.startsAt)}
            {tag ? `  ·  ${tag}` : ''}
          </Text>
          <Text numberOfLines={1} style={{ color: theme.textMuted }}>
            {pitch ? `${t(pitch.name)} · ${t(pitch.area)}` : tr('location.unknown')}
          </Text>
          <Text style={[styles.meta, { color: theme.textMuted }]}>
            {tr('format', { n: match.playersPerSide })} · {tr(`level.${match.skillLevel}`)}
          </Text>
        </View>
      </View>

      <FillBar match={match} ended={ended} />

      <View style={styles.bottom}>
        <Text style={[styles.status, { color: urgent ? theme.accent : theme.textMuted }]}>{status}</Text>
        <Text style={[styles.price, { color: theme.text }]}>{priceLabel ?? formatMoney(match.pricePerPlayer)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, borderRadius: radius.md, borderWidth: 1, gap: spacing.sm },
  top: { flexDirection: 'row', gap: spacing.md },
  // minWidth 0 lets long titles wrap instead of pushing the card wider.
  info: { flex: 1, minWidth: 0, gap: 2 },
  // The box sits at the start side, so a Latin title lines up in Arabic too.
  title: { ...typography.heading, alignSelf: 'flex-start' },
  time: typography.label,
  meta: typography.caption,
  bottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm },
  status: typography.label,
  price: { fontSize: 15, fontWeight: '800' },
});
