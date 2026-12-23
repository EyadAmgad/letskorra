import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const POSITIONS = ['goalkeeper', 'defender', 'midfielder', 'forward'] as const;
export const PLAYER_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;

type Profile = {
  name: string;
  position: (typeof POSITIONS)[number];
  level: (typeof PLAYER_LEVELS)[number];
};

type ProfileState = Profile & { update: (patch: Partial<Profile>) => void };

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      name: '',
      position: 'midfielder',
      level: 'intermediate',
      update: (patch) => set(patch),
    }),
    { name: 'letskorra.profile', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
