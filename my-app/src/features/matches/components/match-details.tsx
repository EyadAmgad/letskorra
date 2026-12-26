import { ReactNode, useState } from 'react';
import { ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { formatClock, formatMatchTime, formatMoney } from '@/lib/format';
import { getDirection, tr } from '@/lib/i18n';
import { t } from '@/lib/localized';
import { getPitch, openDirections } from '@/features/pitches';
import { getPlayerName } from '@/features/players';
import { radius, spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { isOrganizer, isParticipant } from '../model/participation';
import { spotsLeft } from '../model/spots';
import { isUpcoming } from '../model/time';
import { useMatchesStore } from '../store';
import { DateBlock } from './date-block';
import { FillBar } from './fill-bar';

export function MatchDetails({ matchId }: { matchId: string }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const match = useMatchesStore((s) => s.matches.find((m) => m.id === matchId));
  const join = useMatchesStore((s) => s.join);
  const leave = useMatchesStore((s) => s.leave);
  const [askingToLeave, setAskingToLeave] = useState(false);

  if (!match) return <Text style={[styles.message, { color: theme.textMuted }]}>{tr('match.missing')}</Text>;

  const pitch = getPitch(match.pitchId);
  const spots = spotsLeft(match);
  const upcoming = isUpcoming(match);
  const joined = isParticipant(match);
  const organizer = isOrganizer(match);

  const shareMatch = () =>
    Share.share({
      message: [
        t(match.title),
        `${formatMatchTime(match.startsAt)} · ${tr('minutes', { n: match.durationMin })}`,
        pitch ? `${t(pitch.name)}, ${t(pitch.area)}` : '',
        `${tr('spots', { n: spots })} · ${formatMoney(match.pricePerPlayer)}`,
        tr('share.invite'),
      ]
        .filter(Boolean)
        .join('\n'),
    });

  const note = !upcoming ? tr('match.ended') : organizer ? tr('match.organizing') : null;

  const confirmLeave = () => {
    setAskingToLeave(false);
    leave(match.id);
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, direction: getDirection() }]}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <DateBlock iso={match.startsAt} />
          <View style={styles.heroText}>
            <Text style={[styles.title, { color: theme.text }]}>{t(match.title)}</Text>
            <Text style={{ color: theme.textMuted }}>
              {tr('format', { n: match.playersPerSide })} · {tr(`level.${match.skillLevel}`)}
            </Text>
          </View>
        </View>

        <Section title={tr('match.when')}>
          <Text style={[styles.strong, { color: theme.text }]}>{formatMatchTime(match.startsAt)}</Text>
          <Text style={{ color: theme.textMuted }}>{tr('minutes', { n: match.durationMin })}</Text>
        </Section>

        <Section title={tr('match.where')}>
          <Text style={[styles.strong, { color: theme.text }]}>{pitch ? t(pitch.name) : tr('location.unknown')}</Text>
          {pitch ? (
            <>
              <Text style={{ color: theme.textMuted }}>
                {t(pitch.area)} · {tr(`surface.${pitch.surface}`)}
              </Text>
              <View style={styles.inline}>
                <Button label={tr('pitches.directions')} icon="directions" variant="secondary" onPress={() => openDirections(pitch)} />
              </View>
            </>
          ) : null}
        </Section>

        {match.notes ? (
          <Section title={tr('match.notes')}>
            <Text style={{ color: theme.text }}>{t(match.notes)}</Text>
          </Section>
        ) : null}

        <Section title={tr('players.count', { n: match.participantIds.length, max: match.capacity })}>
          <FillBar match={match} ended={!upcoming} />
          {upcoming && spots > 0 ? <Text style={{ color: theme.textMuted }}>{tr('players.open', { n: spots })}</Text> : null}
          <View style={styles.roster}>
            {match.participantIds.map((id) => {
              const leads = id === match.organizerId;
              return (
                <View key={id} style={styles.player}>
                  <View style={[styles.avatar, { backgroundColor: leads ? theme.primary : theme.border }]}>
                    <Text style={{ color: leads ? theme.onPrimary : theme.text, fontWeight: '700' }}>
                      {getPlayerName(id).charAt(0)}
                    </Text>
                  </View>
                  <Text style={{ color: theme.text, fontWeight: '600', flexShrink: 1 }}>{getPlayerName(id)}</Text>
                  {leads ? <Text style={{ color: theme.textMuted, fontSize: 12 }}>{tr('players.organizer')}</Text> : null}
                </View>
              );
            })}
          </View>
        </Section>
      </ScrollView>

      {/* Outside the scroll view, so joining and leaving never need scrolling. */}
      <View
        style={[
          styles.bar,
          { backgroundColor: theme.surface, borderTopColor: theme.border, paddingBottom: Math.max(insets.bottom, spacing.md) },
        ]}>
        <View style={styles.barInner}>
          <View style={styles.summary}>
            <Text style={[styles.price, { color: theme.text }]}>
              {formatMoney(match.pricePerPlayer)}
              {match.pricePerPlayer > 0 ? (
                <Text style={{ color: theme.textMuted, fontSize: 12, fontWeight: '400' }}> {tr('match.perPlayer')}</Text>
              ) : null}
            </Text>
            <Text style={{ color: theme.textMuted, fontSize: 12 }}>
              {formatClock(match.startsAt)} · {tr('spots', { n: spots })}
            </Text>
          </View>
          {note ? <Text style={{ color: theme.textMuted }}>{note}</Text> : null}
          {/* Asked here and not in a system alert, which does nothing on the web. */}
          {askingToLeave ? (
            <>
              <Text accessibilityLiveRegion="polite" style={{ color: theme.text, fontWeight: '600' }}>{tr('match.leaveAsk')}</Text>
              <View style={styles.actions}>
                <Button label={tr('match.leaveYes')} variant="danger" onPress={confirmLeave} />
                <View style={styles.main}>
                  <Button label={tr('match.leaveNo')} onPress={() => setAskingToLeave(false)} />
                </View>
              </View>
            </>
          ) : (
            <View style={styles.actions}>
              <Button label={tr('match.shareShort')} icon="share" variant="secondary" onPress={shareMatch} />
              {note ? null : (
                <View style={styles.main}>
                  {joined ? (
                    <Button label={tr('match.leave')} variant="danger" onPress={() => setAskingToLeave(true)} />
                  ) : (
                    <Button
                      label={tr(spots > 0 ? 'match.join' : 'match.isFull')}
                      variant="accent"
                      disabled={spots === 0}
                      onPress={() => join(match.id)}
                    />
                  )}
                </View>
              )}
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const theme = useTheme();
  return (
    <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>{title}</Text>
      {children}
    </View>
  );
}

const column = { width: '100%', maxWidth: 640, marginHorizontal: 'auto' } as const;

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { flex: 1 },
  content: { ...column, padding: spacing.md, gap: spacing.md },
  message: { textAlign: 'center', marginTop: spacing.xl },
  hero: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  heroText: { flex: 1, minWidth: 0, gap: spacing.xs },
  title: { ...typography.title, alignSelf: 'flex-start' },
  section: { borderRadius: radius.md, borderWidth: 1, padding: spacing.md, gap: spacing.xs },
  sectionTitle: typography.label,
  strong: typography.heading,
  inline: { alignSelf: 'flex-start', marginTop: spacing.sm },
  roster: { gap: spacing.sm, marginTop: spacing.sm },
  player: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  avatar: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  bar: { borderTopWidth: 1, paddingTop: spacing.md, paddingHorizontal: spacing.md },
  barInner: { ...column, gap: spacing.sm },
  summary: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm },
  price: { fontSize: 18, fontWeight: '800' },
  actions: { flexDirection: 'row', gap: spacing.sm },
  main: { flex: 1 },
});
