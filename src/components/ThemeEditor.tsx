import type { ThemeTokens, ThemeMode } from '../types';
import { TOKEN_DEFS } from '../data/tokens';
import { TokenGroup } from './TokenGroup';
import { AsciiArtEditor } from './AsciiArtEditor';
import { PresetSelector } from './PresetSelector';
import { ModeToggle } from './ModeToggle';
import type { ThemePreset } from '../types';

interface ThemeEditorProps {
  tokens: ThemeTokens;
  mode: ThemeMode;
  asciiArt: string;
  onSelectPreset: (preset: ThemePreset) => void;
  onTokensChange: (tokens: ThemeTokens) => void;
  onModeChange: (mode: ThemeMode) => void;
  onAsciiArtChange: (art: string) => void;
  presetName: string;
}

export function ThemeEditor({
  tokens,
  mode,
  asciiArt,
  onSelectPreset,
  onTokensChange,
  onModeChange,
  onAsciiArtChange,
  presetName,
}: ThemeEditorProps) {
  const handleTokenChange = (key: keyof ThemeTokens, value: ThemeTokens[keyof ThemeTokens]) => {
    onTokensChange({ ...tokens, [key]: value });
  };

  const handlePresetSelect = (preset: ThemePreset) => {
    onSelectPreset(preset);
  };

  const uiTokens = TOKEN_DEFS.filter((t) => t.group === 'ui');
  const diffTokens = TOKEN_DEFS.filter((t) => t.group === 'diff');
  const mdTokens = TOKEN_DEFS.filter((t) => t.group === 'markdown');
  const syntaxTokens = TOKEN_DEFS.filter((t) => t.group === 'syntax');

  return (
    <div className="theme-editor">
      <div className="editor-controls">
        <PresetSelector current={presetName} onSelect={handlePresetSelect} />
        <ModeToggle mode={mode} onChange={onModeChange} />
      </div>

      <AsciiArtEditor value={asciiArt} onChange={onAsciiArtChange} />

      <div className="editor-groups">
        <TokenGroup
          label="UI"
          tokens={uiTokens}
          values={tokens}
          mode={mode}
          onChange={handleTokenChange}
        />
        <TokenGroup
          label="Diff"
          tokens={diffTokens}
          values={tokens}
          mode={mode}
          onChange={handleTokenChange}
        />
        <TokenGroup
          label="MD"
          tokens={mdTokens}
          values={tokens}
          mode={mode}
          onChange={handleTokenChange}
        />
        <TokenGroup
          label="Syntax"
          tokens={syntaxTokens}
          values={tokens}
          mode={mode}
          onChange={handleTokenChange}
        />
      </div>
    </div>
  );
}
