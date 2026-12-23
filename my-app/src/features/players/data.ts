import { tr } from '@/lib/i18n';
import { Localized, t } from '@/lib/localized';

import { CURRENT_USER_ID, Player } from './types';

const NAMES: Localized[] = [
  { en: 'Karim', ar: 'كريم' },
  { en: 'Omar', ar: 'عمر' },
  { en: 'Youssef', ar: 'يوسف' },
  { en: 'Ahmed', ar: 'أحمد' },
  { en: 'Mostafa', ar: 'مصطفى' },
  { en: 'Hassan', ar: 'حسن' },
  { en: 'Ali', ar: 'علي' },
  { en: 'Mahmoud', ar: 'محمود' },
  { en: 'Tarek', ar: 'طارق' },
  { en: 'Ziad', ar: 'زياد' },
  { en: 'Nour', ar: 'نور' },
  { en: 'Sameh', ar: 'سامح' },
  { en: 'Marwan', ar: 'مروان' },
  { en: 'Hany', ar: 'هاني' },
  { en: 'Fady', ar: 'فادي' },
  { en: 'Loay', ar: 'لؤي' },
  { en: 'Yassin', ar: 'ياسين' },
  { en: 'Seif', ar: 'سيف' },
  { en: 'Ramy', ar: 'رامي' },
  { en: 'Maged', ar: 'ماجد' },
  { en: 'Adam', ar: 'آدم' },
  { en: 'Khaled', ar: 'خالد' },
  { en: 'Amr', ar: 'عمرو' },
  { en: 'Hazem', ar: 'حازم' },
];

export const SAMPLE_PLAYERS: Player[] = NAMES.map((name, i) => ({ id: `u${i + 1}`, name }));

const BY_ID = new Map(SAMPLE_PLAYERS.map((player) => [player.id, player]));

export function getPlayerName(id: string): string {
  if (id === CURRENT_USER_ID) return tr('player.you');
  const player = BY_ID.get(id);
  return player ? t(player.name) : '?';
}
