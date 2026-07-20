import type { ThemeColor } from '../types';

interface ColorInputProps {
  label: string;
  description: string;
  value: ThemeColor;
  mode: 'dark' | 'light';
  onChange: (value: ThemeColor) => void;
}

export function ColorInput({ label, description, value, mode, onChange }: ColorInputProps) {
  const current = value[mode];
  const other = mode === 'dark' ? 'light' : 'dark';

  const handleHexChange = (newHex: string, targetMode: 'dark' | 'light') => {
    const sanitized = newHex.startsWith('#') ? newHex : `#${newHex}`;
    if (/^#[0-9a-fA-F]{6}$/.test(sanitized)) {
      onChange({ ...value, [targetMode]: sanitized });
    }
  };

  return (
    <div className="color-input">
      <div className="color-input-info">
        <span className="color-input-label" title={description}>{label}</span>
      </div>
      <div className="color-input-fields">
        <div className="color-field">
          <input
            type="color"
            value={current}
            onChange={(e) => onChange({ ...value, [mode]: e.target.value })}
            className="color-swatch"
          />
          <input
            type="text"
            value={current}
            onChange={(e) => handleHexChange(e.target.value, mode)}
            className="color-hex"
            spellCheck={false}
          />
        </div>
        <div className="color-field color-field-light">
          <span className="color-mode-label">{other}</span>
          <input
            type="color"
            value={value[other]}
            onChange={(e) => onChange({ ...value, [other]: e.target.value })}
            className="color-swatch"
          />
          <input
            type="text"
            value={value[other]}
            onChange={(e) => handleHexChange(e.target.value, other)}
            className="color-hex"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
