import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { BackHandler, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { TextField } from '@/components/ui/text-field';
import { formatDayChip, formatHour } from '@/lib/format';
import { StringKey, tr } from '@/lib/i18n';
import { Pitch, SAMPLE_PITCHES } from '@/features/pitches';
import { radius, spacing, typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

import { buildMatch, capacityRange, firstInvalidStep, HOURS, INITIAL_DRAFT, MatchDraft, stepErrors, validateDraft } from '../model/draft';
import { Audience, SkillLevel } from '../types';
import { MatchCard } from './match-card';
import { PitchOption } from './pitch-option';

const STEPS: StringKey[] = ['step.where', 'step.when', 'step.who'];
const DAY_OFFSETS = [0, 1, 2, 3, 4, 5, 6];
const LEVELS: SkillLevel[] = ['any', 'beginner', 'intermediate', 'advanced'];
const AUDIENCES: Audience[] = ['mixed', 'men', 'women'];

export function CreateMatchForm({ onSubmit }: { onSubmit: (draft: MatchDraft) => void }) {
  const theme = useTheme();
  const [draft, setDraft] = useState<MatchDraft>(INITIAL_DRAFT);
  const [step, setStep] = useState(0);
  // Steps the user has tried to leave: only those show errors.
  const [tried, setTried] = useState<number[]>([]);
  const errors = tried.includes(step) ? stepErrors(draft, step) : {};
  const last = step === STEPS.length - 1;

  const update = (patch: Partial<MatchDraft>) => setDraft((d) => ({ ...d, ...patch }));

  const choosePitch = (pitch: Pitch) => {
    const format = draft.playersPerSide && pitch.playersPerSide.includes(draft.playersPerSide)
      ? draft.playersPerSide
      : pitch.playersPerSide[0];
    // Picking the same format again keeps the player count the user set.
    const capacity = format === draft.playersPerSide ? draft.capacity : format * 2;
    update({ pitch, playersPerSide: format, capacity });
  };

  // Android's back button goes to the previous step before it leaves the tab.
  useFocusEffect(
    useCallback(() => {
      if (step === 0) return;
      const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
        setStep(step - 1);
        return true;
      });
      return () => subscription.remove();
    }, [step]),
  );

  const markTried = (index: number) => setTried((list) => (list.includes(index) ? list : [...list, index]));

  const next = () => {
    markTried(step);
    if (Object.keys(stepErrors(draft, step)).length === 0) setStep(step + 1);
  };

  const submit = () => {
    // A start time can slip into the past while the form is open, so check every step again.
    const invalid = firstInvalidStep(draft);
    if (invalid >= 0) {
      markTried(invalid);
      setStep(invalid);
      return;
    }
    onSubmit(draft);
    setDraft(INITIAL_DRAFT);
    setStep(0);
    setTried([]);
  };

  const range = draft.playersPerSide ? capacityRange(draft.playersPerSide) : null;

  return (
    <View style={styles.form}>
      <View style={styles.steps}>
        {STEPS.map((key, i) => (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityState={{ selected: i === step, disabled: i > step }}
            disabled={i >= step}
            onPress={() => setStep(i)}
            style={styles.stepTab}>
            <View style={[styles.stepLine, { backgroundColor: i <= step ? theme.primary : theme.border }]} />
            <Text style={[styles.label, { color: i === step ? theme.text : theme.textMuted }]}>
              {i + 1}. {tr(key)}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* The key starts each step at the top. Input lives above, so nothing is lost. */}
      <ScrollView
        key={step}
        style={styles.scroll}
        contentContainerStyle={styles.fields}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets>
        {step === 0 ? (
          SAMPLE_PITCHES.map((p) => (
            <PitchOption key={p.id} pitch={p} selected={draft.pitch?.id === p.id} onPress={() => choosePitch(p)} />
          ))
        ) : null}

        {step === 1 ? (
          <>
            <Group label={tr('create.day')}>
              {DAY_OFFSETS.map((d) => (
                <Chip key={d} label={formatDayChip(d)} selected={draft.dayOffset === d} onPress={() => update({ dayOffset: d })} />
              ))}
            </Group>

            <Group label={tr('create.time')} error={errors.time && tr(errors.time)}>
              {HOURS.map((h) => (
                <Chip key={h} label={formatHour(h)} selected={draft.hour === h} onPress={() => update({ hour: h })} />
              ))}
            </Group>

            <Group label={tr('fact.format')}>
              {draft.pitch?.playersPerSide.map((n) => (
                <Chip
                  key={n}
                  label={tr('format', { n })}
                  selected={draft.playersPerSide === n}
                  onPress={() => {
                    if (n !== draft.playersPerSide) update({ playersPerSide: n, capacity: n * 2 });
                  }}
                />
              ))}
            </Group>
          </>
        ) : null}

        {last ? (
          <>
            <View style={styles.stepperRow}>
              <Text style={[styles.label, { color: theme.text }]}>{tr('create.players')}</Text>
              <View style={styles.stepper}>
                <Step label="-" disabled={!range || draft.capacity <= range.min} onPress={() => update({ capacity: draft.capacity - 1 })} />
                <Text style={[styles.count, { color: theme.text }]}>{draft.capacity}</Text>
                <Step label="+" disabled={!range || draft.capacity >= range.max} onPress={() => update({ capacity: draft.capacity + 1 })} />
              </View>
            </View>

            <TextField
              label={tr('create.price')}
              value={draft.price}
              onChangeText={(price) => update({ price })}
              placeholder={tr('create.pricePlaceholder')}
              keyboardType="numeric"
              error={errors.price && tr(errors.price)}
            />

            <Group label={tr('fact.level')}>
              {LEVELS.map((l) => (
                <Chip key={l} label={tr(`level.${l}`)} selected={draft.skillLevel === l} onPress={() => update({ skillLevel: l })} />
              ))}
            </Group>

            <Group label={tr('create.who')}>
              {AUDIENCES.map((a) => (
                <Chip key={a} label={tr(`audience.${a}`)} selected={draft.audience === a} onPress={() => update({ audience: a })} />
              ))}
            </Group>

            <TextField
              label={tr('create.name')}
              value={draft.title}
              onChangeText={(title) => update({ title })}
              placeholder={tr('create.namePlaceholder')}
              error={errors.title && tr(errors.title)}
            />

            <Preview draft={draft} />
          </>
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: theme.border }]}>
        {errors.pitch ? <Text style={{ color: theme.accent }}>{tr(errors.pitch)}</Text> : null}
        <View style={styles.actions}>
          {step > 0 ? <Button label={tr('create.back')} variant="secondary" onPress={() => setStep(step - 1)} /> : null}
          <View style={styles.main}>
            {last ? (
              <Button label={tr('create.submit')} icon="add" variant="accent" onPress={submit} />
            ) : (
              <Button label={tr('create.next')} onPress={next} />
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

/** The card exactly as it will appear on Home. */
function Preview({ draft }: { draft: MatchDraft }) {
  const theme = useTheme();
  if (!draft.pitch || draft.playersPerSide === null) return null;
  // An empty price would otherwise read as "Free".
  const priceMissing = validateDraft(draft).price !== undefined;

  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: theme.text }]}>{tr('create.preview')}</Text>
      <View pointerEvents="none">
        <MatchCard match={buildMatch(draft, 'preview')} pitch={draft.pitch} priceLabel={priceMissing ? '—' : undefined} />
      </View>
    </View>
  );
}

function Group({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  const theme = useTheme();
  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      <View style={styles.chips}>{children}</View>
      {error ? <Text style={{ color: theme.accent }}>{error}</Text> : null}
    </View>
  );
}

function Step({ label, onPress, disabled }: { label: string; onPress: () => void; disabled: boolean }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={tr(label === '+' ? 'create.addPlayer' : 'create.removePlayer')}
      disabled={disabled}
      onPress={onPress}
      style={[styles.step, { backgroundColor: theme.surface, borderColor: theme.border, opacity: disabled ? 0.4 : 1 }]}>
      <Text style={{ color: theme.text, fontSize: 22, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Cancels the screen's side padding, so the scrollbar sits at the edge and not over the fields.
  form: { flex: 1, gap: spacing.md, marginHorizontal: -spacing.md },
  steps: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.md },
  stepTab: { flex: 1, gap: spacing.xs },
  stepLine: { height: 4, borderRadius: 2 },
  scroll: { flex: 1 },
  fields: { paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: spacing.lg },
  footer: { borderTopWidth: 1, paddingTop: spacing.md, paddingHorizontal: spacing.md, gap: spacing.sm },
  actions: { flexDirection: 'row', gap: spacing.sm },
  main: { flex: 1 },
  group: { gap: spacing.sm },
  label: typography.label,
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  stepperRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  step: { width: 44, height: 44, borderRadius: radius.md, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  count: { fontSize: 20, fontWeight: '700', minWidth: 28, textAlign: 'center' },
});
