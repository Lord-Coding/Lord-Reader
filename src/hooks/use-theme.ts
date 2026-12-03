import {
  useAppTheme,
  useThemeMode as useThemeModeContext,
} from "@/contexts/themeContext";

export function useTheme() {
  return useAppTheme();
}

export function useThemeMode() {
  return useThemeModeContext();
}
