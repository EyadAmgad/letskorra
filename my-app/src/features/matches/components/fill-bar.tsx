import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme/use-theme';

import { fillLevel } from '../model/spots';
import { Match } from '../types';

/** How full a match is. Red when only a couple of places are left. */
export function FillBar({ match, ended = false }: { match: Match; ended?: boolean }) {
  const theme = useTheme();
  const level = fillLevel(match);
  const color = ended || level === 'full' ? theme.textMuted : level === 'nearly-full' ? theme.accent : theme.primary;
  const share = Math.min(1, match.participantIds.length / match.capacity);

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: match.capacity, now: match.participantIds.length }}
      style={[styles.track, { backgroundColor: theme.border }]}>
      <View style={[styles.fill, { backgroundColor: color, width: `${share * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 6, borderRadius: 3, overflow: 'hidden', flexDirection: 'row' },
  fill: { height: '100%', borderRadius: 3 },
});
