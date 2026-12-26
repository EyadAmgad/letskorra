import Constants from 'expo-constants';
import { Text } from 'react-native';

import { Page } from '@/components/ui/page';
import { tr } from '@/lib/i18n';
import { typography } from '@/theme';
import { useTheme } from '@/theme/use-theme';

export default function AboutScreen() {
  const theme = useTheme();

  return (
    <Page>
      <Text style={[typography.title, { color: theme.text, alignSelf: 'flex-start' }]}>LetsKorra</Text>
      <Text style={[typography.body, { color: theme.text }]}>{tr('about.body')}</Text>
      <Text style={[typography.body, { color: theme.textMuted }]}>{tr('about.demo')}</Text>
      <Text style={[typography.caption, { color: theme.textMuted }]}>
        {tr('about.version', { v: Constants.expoConfig?.version ?? '1.0.0' })}
      </Text>
    </Page>
  );
}
