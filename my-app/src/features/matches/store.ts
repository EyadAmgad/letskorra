import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { CURRENT_USER_ID } from '@/features/players';

import { SAMPLE_MATCHES } from './data';
import { buildMatch, MatchDraft } from './model/draft';
import { isOrganizer } from './model/participation';
import { fromSaved, SavedMatches, toSaved } from './model/persistence';
import { spotsLeft } from './model/spots';
import { Match } from './types';

type MatchesState = {
  matches: Match[];
  join: (matchId: string) => void;
  leave: (matchId: string) => void;
  createMatch: (draft: MatchDraft) => string;
};

// Demo only: every join is instant. Approval and waitlists come with the real backend.
export const useMatchesStore = create<MatchesState>()(
  persist(
    (set, get) => ({
      matches: SAMPLE_MATCHES,

      join: (matchId) =>
        set((state) => ({
          matches: state.matches.map((m) =>
            m.id === matchId && !m.participantIds.includes(CURRENT_USER_ID) && spotsLeft(m) > 0
              ? { ...m, participantIds: [...m.participantIds, CURRENT_USER_ID] }
              : m,
          ),
        })),

      leave: (matchId) =>
        set((state) => ({
          matches: state.matches.map((m) =>
            m.id === matchId && !isOrganizer(m)
              ? { ...m, participantIds: m.participantIds.filter((id) => id !== CURRENT_USER_ID) }
              : m,
          ),
        })),

      createMatch: (draft) => {
        const id = `m${Date.now()}`;
        set({ matches: [buildMatch(draft, id), ...get().matches] });
        return id;
      },
    }),
    {
      name: 'letskorra.matches',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => toSaved(state.matches, SAMPLE_MATCHES),
      merge: (saved, current) =>
        saved ? { ...current, matches: fromSaved(saved as SavedMatches, SAMPLE_MATCHES) } : current,
    },
  ),
);
