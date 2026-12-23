import { Screen } from '@/components/ui/screen';
import { tr } from '@/lib/i18n';
import { MyMatchesList } from '@/features/matches';

export default function MyMatchesScreen() {
  return (
    <Screen title={tr('my.title')}>
      <MyMatchesList />
    </Screen>
  );
}
