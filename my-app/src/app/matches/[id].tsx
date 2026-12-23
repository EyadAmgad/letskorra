import { useLocalSearchParams } from 'expo-router';

import { MatchDetails } from '@/features/matches';

export default function MatchDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <MatchDetails matchId={id} />;
}
