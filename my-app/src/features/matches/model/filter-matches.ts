import { Match, MatchFilters } from '../types';
import { spotsLeft } from './spots';
import { isUpcoming } from './time';

export const NO_FILTERS: MatchFilters = { playersPerSide: null, onlyWithSpots: false };

export function filterMatches(matches: Match[], filters: MatchFilters, now: Date = new Date()): Match[] {
  return matches
    .filter((m) => isUpcoming(m, now))
    .filter((m) => filters.playersPerSide === null || m.playersPerSide === filters.playersPerSide)
    .filter((m) => !filters.onlyWithSpots || spotsLeft(m) > 0)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}
