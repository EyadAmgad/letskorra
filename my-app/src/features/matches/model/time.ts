import { Match } from '../types';

export function endsAt(match: Match): number {
  return new Date(match.startsAt).getTime() + match.durationMin * 60_000;
}

export function isUpcoming(match: Match, now: Date = new Date()): boolean {
  return endsAt(match) > now.getTime();
}
