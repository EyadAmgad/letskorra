import { Localized } from '@/lib/localized';

export type SkillLevel = 'any' | 'beginner' | 'intermediate' | 'advanced';

export type Match = {
  id: string;
  title: Localized;
  pitchId: string;
  organizerId: string;
  startsAt: string; // ISO 8601
  durationMin: number;
  playersPerSide: number;
  capacity: number;
  participantIds: string[];
  skillLevel: SkillLevel;
  pricePerPlayer: number; // EGP
  joinPolicy: 'auto' | 'approval';
  notes?: Localized;
};

export type MatchFilters = {
  playersPerSide: number | null;
  onlyWithSpots: boolean;
};
