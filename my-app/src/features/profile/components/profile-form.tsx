import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/ui/chip';
import { TextField } from '@/components/ui/text-field';
import { isParticipant, isUpcoming, useMatchesStore } from '@/features/matches';
import { tr } from '@/lib/i18n';
import { radius, spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { PLAYER_LEVELS, POSITIONS, useProfileStore } from '../store';

export function ProfileForm() {
  const theme = useTheme();
  const { name, position, level, update } = useProfileStore();
  const matches = useMatchesStore((s) => s.matches);

  const mine = matches.filter(isParticipant);
  const stats = [
    { label: tr('profile.played'), value: mine.filter((m) => !isUpcoming(m)).length },
    { label: tr('profile.upcoming'), value: mine.filter((m) => isUpcoming(m)).length },
  ];

  return (
    <View style={styles.form}>
      <View style={styles.stats}>
        {stats.map((s) => (
          <View key={s.label} style={[styles.stat, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.value, { color: theme.primary }]}>{s.value}</Text>
            <Text style={{ color: theme.textMuted }}>{s.label}</Text>
          </View>
        ))}
      </View>

      <TextField
        label={tr('profile.name')}
        value={name}
        onChangeText={(value) => update({ name: value })}
        placeholder={tr('profile.namePlaceholder')}
      />

      <Group label={tr('profile.position')}>
        {POSITIONS.map((p) => (
          <Chip key={p} label={tr(`position.${p}`)} selected={position === p} onPress={() => update({ position: p })} />
        ))}
      </Group>

      <Group label={tr('profile.level')}>
        {PLAYER_LEVELS.map((l) => (
          <Chip key={l} label={tr(`level.${l}`)} selected={level === l} onPress={() => update({ level: l })} />
        ))}
      </Group>

      <Text style={{ color: theme.textMuted }}>{tr('profile.saved')}</Text>
    </View>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  const theme = useTheme();
  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      <View style={styles.chips}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg },
  stats: { flexDirection: 'row', gap: spacing.sm },
  stat: { flex: 1, alignItems: 'center', padding: spacing.md, borderRadius: radius.md, borderWidth: 1 },
  value: { fontSize: 28, fontWeight: '800' },
  group: { gap: spacing.sm },
  label: typography.label,
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
