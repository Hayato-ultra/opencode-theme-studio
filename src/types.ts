export interface ThemeColor {
  dark: string;
  light: string;
}

export interface ThemeTokens {
  primary: ThemeColor;
  secondary: ThemeColor;
  accent: ThemeColor;
  error: ThemeColor;
  warning: ThemeColor;
  success: ThemeColor;
  info: ThemeColor;
  text: ThemeColor;
  textMuted: ThemeColor;
  background: ThemeColor;
  backgroundPanel: ThemeColor;
  backgroundElement: ThemeColor;
  border: ThemeColor;
  borderActive: ThemeColor;
  borderSubtle: ThemeColor;
  diffAdded: ThemeColor;
  diffRemoved: ThemeColor;
  diffContext: ThemeColor;
  diffHunkHeader: ThemeColor;
  diffHighlightAdded: ThemeColor;
  diffHighlightRemoved: ThemeColor;
  diffAddedBg: ThemeColor;
  diffRemovedBg: ThemeColor;
  diffContextBg: ThemeColor;
  diffLineNumber: ThemeColor;
  diffAddedLineNumberBg: ThemeColor;
  diffRemovedLineNumberBg: ThemeColor;
  markdownText: ThemeColor;
  markdownHeading: ThemeColor;
  markdownLink: ThemeColor;
  markdownLinkText: ThemeColor;
  markdownCode: ThemeColor;
  markdownBlockQuote: ThemeColor;
  markdownEmph: ThemeColor;
  markdownStrong: ThemeColor;
  markdownHorizontalRule: ThemeColor;
  markdownListItem: ThemeColor;
  markdownListEnumeration: ThemeColor;
  markdownImage: ThemeColor;
  markdownImageText: ThemeColor;
  markdownCodeBlock: ThemeColor;
  syntaxComment: ThemeColor;
  syntaxKeyword: ThemeColor;
  syntaxFunction: ThemeColor;
  syntaxVariable: ThemeColor;
  syntaxString: ThemeColor;
  syntaxNumber: ThemeColor;
  syntaxType: ThemeColor;
  syntaxOperator: ThemeColor;
  syntaxPunctuation: ThemeColor;
}

export interface TokenDef {
  key: keyof ThemeTokens;
  label: string;
  description: string;
  group: 'ui' | 'diff' | 'markdown' | 'syntax';
}

export type ThemeMode = 'dark' | 'light';

export interface ThemePreset {
  name: string;
  label: string;
  tokens: ThemeTokens;
}

export interface AsciiArtPreset {
  id: string;
  label: string;
  art: string;
}
