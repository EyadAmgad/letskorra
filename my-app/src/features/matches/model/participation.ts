import { CURRENT_USER_ID } from '@/features/players';

import { Match } from '../types';

export function isParticipant(match: Match): boolean {
  return match.participantIds.includes(CURRENT_USER_ID);
}

export function isOrganizer(match: Match): boolean {
  return match.organizerId === CURRENT_USER_ID;
}
