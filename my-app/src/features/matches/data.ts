import { SAMPLE_PLAYERS } from '../players/data';
import { CURRENT_USER_ID } from '../players/types';
import { Match } from './types';

// Dates are relative to today, so the demo never goes stale.
function inDays(days: number, hour: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

// The next (or previous) given weekday, never today. 0 = Sunday.
function next(weekday: number, hour: number): string {
  return inDays(((weekday - new Date().getDay() + 7) % 7) || 7, hour);
}

function last(weekday: number, hour: number): string {
  return inDays(-(((new Date().getDay() - weekday + 7) % 7) || 7), hour);
}

function players(count: number, offset = 0): string[] {
  return SAMPLE_PLAYERS.slice(offset, offset + count).map((p) => p.id);
}

export const SAMPLE_MATCHES: Match[] = [
  { id: 'm1', title: { en: 'Thursday Night 5s', ar: 'خماسي ليلة الخميس' }, pitchId: 'p1', organizerId: 'u1',
    startsAt: next(4, 21), durationMin: 60, playersPerSide: 5, capacity: 10, participantIds: players(7),
    skillLevel: 'intermediate', audience: 'men', pricePerPlayer: 75, joinPolicy: 'approval',
    notes: { en: 'Bring a dark and a light shirt.', ar: 'أحضر قميصًا غامقًا وآخر فاتحًا.' } },
  { id: 'm2', title: { en: 'Casual 7s, all levels', ar: 'سباعي ودي لكل المستويات' }, pitchId: 'p3', organizerId: 'u2',
    startsAt: inDays(2, 20), durationMin: 90, playersPerSide: 7, capacity: 14, participantIds: players(9, 2),
    skillLevel: 'any', audience: 'mixed', pricePerPlayer: 60, joinPolicy: 'auto' },
  { id: 'm3', title: { en: "Women's 5-a-side", ar: 'خماسي للسيدات' }, pitchId: 'p2', organizerId: 'u11',
    startsAt: inDays(1, 18), durationMin: 60, playersPerSide: 5, capacity: 10, participantIds: players(6, 10),
    skillLevel: 'any', audience: 'women', pricePerPlayer: 80, joinPolicy: 'auto' },
  { id: 'm4', title: { en: 'Friday Morning 11s', ar: 'مباراة 11 صباح الجمعة' }, pitchId: 'p5', organizerId: 'u4',
    startsAt: next(5, 9), durationMin: 120, playersPerSide: 11, capacity: 22, participantIds: players(15, 3),
    skillLevel: 'intermediate', audience: 'men', pricePerPlayer: 40, joinPolicy: 'approval' },
  { id: 'm5', title: { en: 'Beginners welcome 5s', ar: 'خماسي للمبتدئين' }, pitchId: 'p4', organizerId: 'u5',
    startsAt: inDays(3, 19), durationMin: 60, playersPerSide: 5, capacity: 10, participantIds: players(10, 4),
    skillLevel: 'beginner', audience: 'mixed', pricePerPlayer: 70, joinPolicy: 'auto' },
  { id: 'm6', title: { en: 'Advanced 7s', ar: 'سباعي للمحترفين' }, pitchId: 'p9', organizerId: 'u6',
    startsAt: inDays(4, 21), durationMin: 90, playersPerSide: 7, capacity: 14, participantIds: players(5, 5),
    skillLevel: 'advanced', audience: 'men', pricePerPlayer: 90, joinPolicy: 'approval' },
  { id: 'm7', title: { en: 'After-work 5s', ar: 'خماسي بعد الشغل' }, pitchId: 'p1', organizerId: 'u7',
    startsAt: inDays(1, 19), durationMin: 60, playersPerSide: 5, capacity: 10, participantIds: players(8, 6),
    skillLevel: 'intermediate', audience: 'mixed', pricePerPlayer: 75, joinPolicy: 'auto' },
  { id: 'm8', title: { en: 'Sunday 6s', ar: 'سداسي الأحد' }, pitchId: 'p10', organizerId: 'u8',
    startsAt: next(0, 20), durationMin: 75, playersPerSide: 6, capacity: 12, participantIds: players(3, 8),
    skillLevel: 'any', audience: 'mixed', pricePerPlayer: 65, joinPolicy: 'auto' },
  { id: 'm9', title: { en: 'Wednesday Kickabout', ar: 'مباراة الأربعاء' }, pitchId: 'p7', organizerId: 'u3',
    startsAt: last(3, 20), durationMin: 60, playersPerSide: 5, capacity: 10,
    participantIds: [...players(9, 1), CURRENT_USER_ID],
    skillLevel: 'any', audience: 'mixed', pricePerPlayer: 70, joinPolicy: 'auto' },
];
