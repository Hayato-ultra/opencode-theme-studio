import type { ThemeMode } from '../types';

interface ModeToggleProps {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}

export function ModeToggle({ mode, onChange }: ModeToggleProps) {
  return (
    <div className="mode-toggle">
      <button
        className={`mode-btn ${mode === 'dark' ? 'active' : ''}`}
        onClick={() => onChange('dark')}
      >
        &#9790; Dark
      </button>
      <button
        className={`mode-btn ${mode === 'light' ? 'active' : ''}`}
        onClick={() => onChange('light')}
      >
        &#9728; Light
      </button>
    </div>
  );
}
