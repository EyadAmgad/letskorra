import { colors } from '.';
import { useIsDark } from './preference';

export function useTheme() {
  return colors[useIsDark() ? 'dark' : 'light'];
}
