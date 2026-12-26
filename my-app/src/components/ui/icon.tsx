import { SymbolView, SymbolViewProps } from 'expo-symbols';

type Names = Exclude<SymbolViewProps['name'], string>;

// SF Symbols on iOS, Material Symbols on Android and web.
const ICONS = {
  home: { ios: 'house', android: 'home', web: 'home' },
  calendar: { ios: 'calendar', android: 'event', web: 'event' },
  addCircle: { ios: 'plus.circle', android: 'add_circle', web: 'add_circle' },
  time: { ios: 'clock', android: 'schedule', web: 'schedule' },
  place: { ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' },
  people: { ios: 'person.2', android: 'group', web: 'group' },
  call: { ios: 'phone', android: 'call', web: 'call' },
  chat: { ios: 'message', android: 'chat', web: 'chat' },
  directions: { ios: 'arrow.triangle.turn.up.right.diamond', android: 'directions', web: 'directions' },
  share: { ios: 'square.and.arrow.up', android: 'share', web: 'share' },
  add: { ios: 'plus', android: 'add', web: 'add' },
  menu: { ios: 'line.3.horizontal', android: 'menu', web: 'menu' },
  person: { ios: 'person', android: 'person', web: 'person' },
  language: { ios: 'globe', android: 'language', web: 'language' },
  dark: { ios: 'moon', android: 'dark_mode', web: 'dark_mode' },
  help: { ios: 'questionmark.circle', android: 'help', web: 'help' },
  info: { ios: 'info.circle', android: 'info', web: 'info' },
} satisfies Record<string, Names>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, color, size = 16 }: { name: IconName; color: string; size?: number }) {
  return <SymbolView name={ICONS[name]} tintColor={color} size={size} />;
}
