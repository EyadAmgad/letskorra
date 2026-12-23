import { Alert, Linking } from 'react-native';

import { tr } from '@/lib/i18n';

import { Pitch } from './types';

export function openLink(url: string) {
  Linking.openURL(url).catch(() => Alert.alert(tr('pitches.openFailed')));
}

export function openDirections({ location: { lat, lng } }: Pitch) {
  openLink(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`);
}
