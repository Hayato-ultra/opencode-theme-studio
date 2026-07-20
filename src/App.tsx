import { useState, useEffect } from 'react';
import type { ThemeTokens, ThemeMode } from './types';
import { PRESETS } from './data/presets';
import { applyThemeVars } from './utils/theme-to-css';
import { Header } from './components/Header';
import { TuiPreview } from './components/TuiPreview';
import { ThemeEditor } from './components/ThemeEditor';
import './styles/global.css';

function App() {
  const [presetName, setPresetName] = useState('opencode');
  const [mode, setMode] = useState<ThemeMode>('dark');
  const [tokens, setTokens] = useState<ThemeTokens>(PRESETS[0].tokens);
  const [asciiArt, setAsciiArt] = useState('');

  useEffect(() => {
    applyThemeVars(tokens, mode);
  }, [tokens, mode]);

  const handleTokensChange = (newTokens: ThemeTokens) => {
    setTokens(newTokens);
    setPresetName('custom');
  };

  const handleSelectPreset = (preset: (typeof PRESETS)[number]) => {
    setTokens(preset.tokens);
    setPresetName(preset.name);
  };

  return (
    <div className="app" data-theme-mode={mode}>
      <Header tokens={tokens} asciiArt={asciiArt} />
      <div className="app-body">
        <div className="app-preview">
          <TuiPreview tokens={tokens} mode={mode} asciiArt={asciiArt} />
        </div>
        <div className="app-sidebar">
          <ThemeEditor
            tokens={tokens}
            mode={mode}
            asciiArt={asciiArt}
            onSelectPreset={handleSelectPreset}
            onTokensChange={handleTokensChange}
            onModeChange={setMode}
            onAsciiArtChange={setAsciiArt}
            presetName={presetName}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
