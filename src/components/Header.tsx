import { useState } from 'react';
import type { ThemeTokens } from '../types';
import { generateThemeJson, generateTuiJson } from '../utils/export';

interface HeaderProps {
  tokens: ThemeTokens;
  asciiArt: string;
}

export function Header({ tokens, asciiArt }: HeaderProps) {
  const [showExport, setShowExport] = useState(false);
  const [themeName, setThemeName] = useState('my-custom-theme');
  const [copied, setCopied] = useState<'theme' | 'tui' | null>(null);

  const handleDownloadTheme = () => {
    const json = generateThemeJson(tokens, asciiArt);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${themeName}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExport(false);
  };

  const handleDownloadTui = () => {
    const json = generateTuiJson(themeName);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tui.json';
    a.click();
    URL.revokeObjectURL(url);
    setShowExport(false);
  };

  const handleCopyTheme = () => {
    const json = generateThemeJson(tokens, asciiArt);
    navigator.clipboard.writeText(json).then(() => {
      setCopied('theme');
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const handleCopyTui = () => {
    const json = generateTuiJson(themeName);
    navigator.clipboard.writeText(json).then(() => {
      setCopied('tui');
      setTimeout(() => setCopied(null), 2000);
    });
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <span className="header-logo">
          <span className="header-logo-bracket">[</span>
          OC<span className="header-logo-accent">TS</span>
          <span className="header-logo-bracket">]</span>
        </span>
        <span className="header-title">OpenCode Theme Studio</span>
      </div>
      <div className="header-right">
        <a
          href="https://opencode.ai/docs/themes"
          target="_blank"
          rel="noopener noreferrer"
          className="header-link"
        >
          Docs
        </a>
        <a
          href="https://github.com/anomalyco/opencode"
          target="_blank"
          rel="noopener noreferrer"
          className="header-link"
        >
          GitHub
        </a>
        <div className="export-dropdown-container">
          <button className="export-trigger" onClick={() => setShowExport(!showExport)}>
            &#8595; Export
          </button>
          {showExport && (
            <>
              <div className="export-dropdown-backdrop" onClick={() => setShowExport(false)} />
              <div className="export-dropdown">
                <input
                  className="export-name-input"
                  type="text"
                  value={themeName}
                  onChange={(e) => setThemeName(e.target.value.replace(/[^a-zA-Z0-9_-]/g, '_'))}
                  placeholder="my-custom-theme"
                />
                <button className="export-btn export-btn-primary" onClick={handleDownloadTheme}>
                  &#8595; Download theme.json
                </button>
                <button className="export-btn" onClick={handleCopyTheme}>
                  {copied === 'theme' ? '&#10003; Copied!' : '&#128203; Copy Theme JSON'}
                </button>
                <button className="export-btn export-btn-primary" onClick={handleDownloadTui}>
                  &#8595; Download tui.json
                </button>
                <button className="export-btn" onClick={handleCopyTui}>
                  {copied === 'tui' ? '&#10003; Copied!' : '&#128203; Copy TUI JSON'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
