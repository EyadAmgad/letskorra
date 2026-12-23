import { Match } from '../types';

export function spotsLeft(match: Match): number {
  return Math.max(0, match.capacity - match.participantIds.length);
}

export function fillLevel(match: Match): 'open' | 'nearly-full' | 'full' {
  const spots = spotsLeft(match);
  return spots === 0 ? 'full' : spots <= 2 ? 'nearly-full' : 'open';
}
