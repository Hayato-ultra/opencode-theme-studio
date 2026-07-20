import type { ThemeTokens } from '../types';

function tokenToJsonValue(token: { dark: string; light: string }): string | { dark: string; light: string } {
  if (token.dark === token.light) return token.dark;
  return { dark: token.dark, light: token.light };
}

export function generateThemeJson(
  tokens: ThemeTokens,
  asciiArt: string,
): string {
  const theme: Record<string, unknown> = {};
  const entries = Object.entries(tokens) as [string, { dark: string; light: string }][];
  for (const [key, value] of entries) {
    theme[key] = tokenToJsonValue(value);
  }

  const output: Record<string, unknown> = {
    $schema: 'https://opencode.ai/theme.json',
    theme,
  };

  if (asciiArt.trim()) {
    output.ascii_art = asciiArt;
  }

  return JSON.stringify(output, null, 2);
}

export function generateTuiJson(themeName: string): string {
  return JSON.stringify(
    {
      $schema: 'https://opencode.ai/tui.json',
      theme: themeName,
    },
    null,
    2,
  );
}


