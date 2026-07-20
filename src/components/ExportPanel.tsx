import { useState } from 'react';
import type { ThemeTokens } from '../types';
import { generateThemeJson, generateTuiJson } from '../utils/export';

interface ExportPanelProps {
  tokens: ThemeTokens;
  asciiArt: string;
}

export function ExportPanel({ tokens, asciiArt }: ExportPanelProps) {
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
    <div className="export-panel">
      <h3 className="export-title">Export</h3>

      <div className="export-name-row">
        <label className="export-label">Theme Name</label>
        <input
          className="export-name-input"
          type="text"
          value={themeName}
          onChange={(e) => setThemeName(e.target.value.replace(/[^a-zA-Z0-9_-]/g, '_'))}
          placeholder="my-custom-theme"
        />
      </div>

      <div className="export-buttons">
        <button className="export-btn export-btn-primary" onClick={handleDownloadTheme}>
          &#8595; Download theme.json
        </button>
        <button className="export-btn" onClick={handleCopyTheme}>
          {copied === 'theme' ? '&#10003; Copied!' : '&#128203; Copy JSON'}
        </button>
        <button className="export-btn export-btn-primary" onClick={handleDownloadTui}>
          &#8595; Download tui.json
        </button>
        <button className="export-btn" onClick={handleCopyTui}>
          {copied === 'tui' ? '&#10003; Copied!' : '&#128203; Copy JSON'}
        </button>
      </div>

      <div className="export-instructions">
        <h4 className="export-instructions-title">Setup Guide</h4>
        <ol className="export-instructions-list">
          <li>
            <strong>Save the theme file</strong> to{' '}
            <code className="inline-code">~/.config/opencode/themes/{themeName}.json</code>
          </li>
          <li>
            <strong>Set the theme in tui.json</strong> — either download the pre-configured file
            above, or add <code className="inline-code">{'"theme": "' + themeName + '"'}</code> to your{' '}
            <code className="inline-code">~/.config/opencode/tui.json</code>
          </li>
          <li>
            <strong>Apply it in OpenCode</strong> — run <code className="inline-code">/themes</code>{' '}
            in the TUI and select your theme, or restart opencode
          </li>
          {asciiArt && (
            <li>
              <strong>Note:</strong> The ASCII art was exported as an{' '}
              <code className="inline-code">ascii_art</code> field in your theme file. OpenCode
              ignores unknown fields, so this works as a custom extension.
            </li>
          )}
        </ol>
      </div>
    </div>
  );
}
