import { StringKey, tr } from './i18n';

const dayName = (day: number) => tr(`day.${day}` as StringKey);

export function formatHour(hour: number, minutes?: number): string {
  const clock = `${hour % 12 === 0 ? 12 : hour % 12}${minutes === undefined ? '' : `:${String(minutes).padStart(2, '0')}`}`;
  return `${clock} ${tr(hour < 12 ? 'am' : 'pm')}`;
}

/** The three lines of a calendar block: day, date number and month. */
export function formatDateParts(iso: string, now: Date = new Date()): { day: string; date: string; month: string } {
  const d = new Date(iso);
  const startOfDay = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const daysAway = Math.round((startOfDay(d) - startOfDay(now)) / 86_400_000);
  const day = daysAway === 0 ? tr('today') : daysAway === 1 ? tr('tomorrow') : dayName(d.getDay());

  return { day, date: String(d.getDate()), month: tr(`month.${d.getMonth()}` as StringKey) };
}

export function formatClock(iso: string): string {
  const d = new Date(iso);
  return formatHour(d.getHours(), d.getMinutes());
}

export function formatMatchTime(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  const startOfDay = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const daysAway = Math.round((startOfDay(d) - startOfDay(now)) / 86_400_000);
  const day = daysAway === 0 ? tr('today') : daysAway === 1 ? tr('tomorrow') : dayName(d.getDay());

  return `${day} · ${formatHour(d.getHours(), d.getMinutes())}`;
}

export function formatMoney(amount: number): string {
  return amount === 0 ? tr('free') : `${amount} ${tr('currency')}`;
}

export function formatDayChip(offset: number, now: Date = new Date()): string {
  if (offset === 0) return tr('today');
  if (offset === 1) return tr('tomorrow');
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
  return `${dayName(d.getDay())} ${d.getDate()}`;
}
