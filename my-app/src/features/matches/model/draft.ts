import { CURRENT_USER_ID } from '@/features/players';
import { Pitch } from '@/features/pitches';
import { StringKey, tr } from '@/lib/i18n';
import { t } from '@/lib/localized';

import { Audience, Match, SkillLevel } from '../types';

export type MatchDraft = {
  title: string;
  pitch: Pitch | null;
  playersPerSide: number | null;
  dayOffset: number;
  hour: number;
  capacity: number;
  price: string;
  skillLevel: SkillLevel;
  audience: Audience;
};

export const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];

export const INITIAL_DRAFT: MatchDraft = {
  title: '',
  pitch: null,
  playersPerSide: null,
  dayOffset: 1,
  hour: 20,
  capacity: 10,
  price: '',
  skillLevel: 'any',
  audience: 'mixed',
};

export function capacityRange(playersPerSide: number): { min: number; max: number } {
  return { min: playersPerSide * 2, max: playersPerSide * 2 + 10 };
}

export function draftStart(dayOffset: number, hour: number, now: Date = new Date()): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset, hour, 0, 0, 0);
}

export type DraftErrors = Partial<Record<'title' | 'pitch' | 'time' | 'price', StringKey>>;

export function validateDraft(draft: MatchDraft, now: Date = new Date()): DraftErrors {
  const errors: DraftErrors = {};
  if (draft.title.trim().length > 0 && draft.title.trim().length < 3) errors.title = 'error.title';
  if (!draft.pitch || draft.playersPerSide === null) errors.pitch = 'error.pitch';
  if (draftStart(draft.dayOffset, draft.hour, now).getTime() <= now.getTime()) errors.time = 'error.time';
  const price = Number(draft.price);
  if (draft.price.trim() === '' || !Number.isFinite(price) || price < 0 || price > 2000) {
    errors.price = 'error.price';
  }
  return errors;
}

/** Which fields each of the three steps (where, when, who) is responsible for. */
const STEP_FIELDS: (keyof DraftErrors)[][] = [['pitch'], ['time'], ['title', 'price']];

export function stepErrors(draft: MatchDraft, step: number, now: Date = new Date()): DraftErrors {
  const all = validateDraft(draft, now);
  return Object.fromEntries(STEP_FIELDS[step].filter((field) => all[field]).map((field) => [field, all[field]]));
}

/** The earliest step that still has an error, or -1 when the draft can be published. */
export function firstInvalidStep(draft: MatchDraft, now: Date = new Date()): number {
  return STEP_FIELDS.findIndex((_, step) => Object.keys(stepErrors(draft, step, now)).length > 0);
}

export function buildMatch(draft: MatchDraft, id: string, now: Date = new Date()): Match {
  if (!draft.pitch || draft.playersPerSide === null) throw new Error('Draft is not valid');
  const title = draft.title.trim() || tr('create.autoTitle', { n: draft.playersPerSide, pitch: t(draft.pitch.name) });
  return {
    id,
    title: { en: title, ar: title },
    pitchId: draft.pitch.id,
    organizerId: CURRENT_USER_ID,
    startsAt: draftStart(draft.dayOffset, draft.hour, now).toISOString(),
    durationMin: 60,
    playersPerSide: draft.playersPerSide,
    capacity: draft.capacity,
    participantIds: [CURRENT_USER_ID],
    skillLevel: draft.skillLevel,
    audience: draft.audience,
    pricePerPlayer: Number(draft.price),
    joinPolicy: 'auto',
  };
}
