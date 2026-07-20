import { useState } from 'react';
import { ASCII_PRESETS } from '../data/ascii-presets';

interface AsciiArtEditorProps {
  value: string;
  onChange: (art: string) => void;
}

export function AsciiArtEditor({ value, onChange }: AsciiArtEditorProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'presets' | 'custom'>('presets');

  return (
    <div className="ascii-art-editor">
      <div className="ascii-art-header" onClick={() => setOpen(!open)}>
        <span className="ascii-art-label">ASCII Art</span>
        {value && <span className="ascii-art-check">&#10003;</span>}
      </div>
      {open && (
        <div className="ascii-art-body">
          <div className="ascii-art-mode-tabs">
            <button
              className={`ascii-art-tab ${mode === 'presets' ? 'active' : ''}`}
              onClick={() => setMode('presets')}
            >
              Presets
            </button>
            <button
              className={`ascii-art-tab ${mode === 'custom' ? 'active' : ''}`}
              onClick={() => setMode('custom')}
            >
              Custom
            </button>
          </div>
          {mode === 'presets' ? (
            <div className="ascii-art-presets">
              {ASCII_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  className={`ascii-art-preset-card ${value === preset.art ? 'selected' : ''}`}
                  onClick={() => onChange(preset.art)}
                >
                  <pre className="ascii-art-preview">{preset.art}</pre>
                  <span className="ascii-art-preset-label">{preset.label}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="ascii-art-custom">
              <textarea
                className="ascii-art-textarea"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Paste or type your ASCII art here..."
                rows={3}
                spellCheck={false}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
