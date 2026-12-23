import { router } from 'expo-router';

import { Screen } from '@/components/ui/screen';
import { tr } from '@/lib/i18n';
import { CreateMatchForm, MatchDraft, useMatchesStore } from '@/features/matches';

export default function CreateScreen() {
  const createMatch = useMatchesStore((s) => s.createMatch);

  const handleSubmit = (draft: MatchDraft) => {
    const id = createMatch(draft);
    router.push({ pathname: '/matches/[id]', params: { id } });
  };

  return (
    <Screen title={tr('create.title')}>
      <CreateMatchForm onSubmit={handleSubmit} />
    </Screen>
  );
}
