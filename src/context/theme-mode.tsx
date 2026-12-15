import { createContext, useContext, useState, type ReactNode } from 'react';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ColorMode = 'light' | 'dark';
type ThemeModeValue = {
  colorMode: ColorMode;
  toggleColorMode: () => void;
};

const ThemeModeContext = createContext<ThemeModeValue | null>(null);

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const systemMode = useColorScheme();
  const [chosenMode, setChosenMode] = useState<ColorMode | null>(null);
  const colorMode = chosenMode ?? (systemMode === 'dark' ? 'dark' : 'light');

  const toggleColorMode = () => {
    setChosenMode(colorMode === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeModeContext.Provider value={{ colorMode, toggleColorMode }}>
      {children}
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeModeContext);
  if (!context) throw new Error('useThemeMode must be used within ThemeModeProvider');
  return context;
}
