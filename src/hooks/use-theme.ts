import { Colors } from '@/constants/theme';
import { useThemeMode } from '@/context/theme-mode';

export function useTheme() {
  const { colorMode } = useThemeMode();
  return Colors[colorMode];
}
