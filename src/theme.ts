import { create } from 'zustand';
import type { ViewStyle } from 'react-native';

export type ThemePreference = 'system' | 'day' | 'night';
export type ResolvedTheme = 'day' | 'night';

export const fontFamilies = {
  display800: 'BigShouldersDisplay-800',
  display900: 'BigShouldersDisplay-900',
  mono500: 'IBMPlexMono-500',
  mono600: 'IBMPlexMono-600',
  sans400: 'IBMPlexSans-400',
  sans500: 'IBMPlexSans-500',
  sans600: 'IBMPlexSans-600',
  sans700: 'IBMPlexSans-700',
};

export type ThemeColors = {
  page: string;
  white: string;
  ink: string;
  muted: string;
  lime: string;
  limeInk: string;
  soft: string;
  surfaceSoft: string;
  border: string;
  red: string;
  shadow: string;
};

export const lightColors: ThemeColors = {
  page: '#F2F4EA',
  white: '#FFFFFF',
  ink: '#0B0B0B',
  muted: '#4B5338',
  lime: '#C7FF2E',
  limeInk: '#0B0B0B',
  soft: '#E3E8D3',
  surfaceSoft: '#D3D6CB',
  border: '#0B0B0B',
  red: '#D6262F',
  shadow: '#0B0B0B',
};

export const nightColors: ThemeColors = {
  page: '#11140F',
  white: '#1B2018',
  ink: '#EDF1E6',
  muted: '#B8BFAD',
  lime: '#C7FF2E',
  limeInk: '#0B0B0B',
  soft: '#272D22',
  surfaceSoft: '#343A2D',
  border: '#DFE6D2',
  red: '#D6262F',
  shadow: '#070807',
};

export function hardShadow(color: string, size: number): ViewStyle {
  return {
    shadowColor: color,
    shadowOffset: { width: size, height: size },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: size,
  };
}

type ThemeStore = {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
  setSystemDark: (isDark: boolean) => void;
};

export const useThemeStore = create<ThemeStore>((set, get) => ({
  preference: 'day',
  resolved: 'day',
  setPreference: preference => {
    const resolved =
      preference === 'system'
        ? get().resolved
        : preference === 'night'
          ? 'night'
          : 'day';
    set({ preference, resolved });
  },
  setSystemDark: isDark => {
    if (get().preference === 'system') {
      set({ resolved: isDark ? 'night' : 'day' });
    }
  },
}));

export function useThemeColors(): ThemeColors {
  const resolved = useThemeStore(state => state.resolved);
  return resolved === 'night' ? nightColors : lightColors;
}

export const colors = lightColors;
