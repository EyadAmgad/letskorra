import { CURRENT_USER_ID } from '@/features/players';

import { Match } from '../types';
import { isParticipant } from './participation';
import { spotsLeft } from './spots';

// Only what the user changed is saved, so sample matches keep their fresh relative dates.
export type SavedMatches = { created: Match[]; joined: Record<string, boolean> };

export function toSaved(matches: Match[], samples: Match[]): SavedMatches {
  const sampleById = new Map(samples.map((m) => [m.id, m]));
  const saved: SavedMatches = { created: [], joined: {} };
  for (const match of matches) {
    const sample = sampleById.get(match.id);
    if (!sample) saved.created.push(match);
    else if (isParticipant(match) !== isParticipant(sample)) saved.joined[match.id] = isParticipant(match);
  }
  return saved;
}

export function fromSaved(saved: SavedMatches, samples: Match[]): Match[] {
  const restored = samples.map((match) => {
    const joined = saved.joined[match.id];
    if (joined === true && !isParticipant(match) && spotsLeft(match) > 0) {
      return { ...match, participantIds: [...match.participantIds, CURRENT_USER_ID] };
    }
    if (joined === false) {
      return { ...match, participantIds: match.participantIds.filter((id) => id !== CURRENT_USER_ID) };
    }
    return match;
  });
  return [...saved.created, ...restored];
}
