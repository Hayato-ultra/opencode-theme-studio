import type { ThemeTokens, ThemeMode } from '../types';

export function themeToCssVars(tokens: ThemeTokens, mode: ThemeMode): Record<string, string> {
  const vars: Record<string, string> = {};
  const entries = Object.entries(tokens) as [keyof ThemeTokens, { dark: string; light: string }][];
  for (const [key, value] of entries) {
    const kebab = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    vars[`--oc-${kebab}`] = value[mode];
  }
  return vars;
}

export function applyThemeVars(tokens: ThemeTokens, mode: ThemeMode): void {
  const vars = themeToCssVars(tokens, mode);
  const root = document.documentElement;
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}
