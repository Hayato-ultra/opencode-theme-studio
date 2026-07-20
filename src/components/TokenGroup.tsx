import { useState } from 'react';
import type { ThemeTokens, ThemeMode, TokenDef } from '../types';
import { ColorInput } from './ColorInput';

interface TokenGroupProps {
  label: string;
  tokens: TokenDef[];
  values: ThemeTokens;
  mode: ThemeMode;
  onChange: (key: keyof ThemeTokens, value: ThemeTokens[keyof ThemeTokens]) => void;
}

export function TokenGroup({ label, tokens, values, mode, onChange }: TokenGroupProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string>(tokens[0]?.key ?? '');

  const currentDef = tokens.find((t) => t.key === selected);

  return (
    <div className="token-group">
      <div className="token-group-header" onClick={() => setOpen(!open)}>
        <span className={`token-group-arrow ${open ? 'open' : ''}`}>&#9654;</span>
        <span className="token-group-label">{label}</span>
        <span
          className="token-group-header-select"
          onClick={(e) => e.stopPropagation()}
        >
          <select
            className="token-group-select"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            {tokens.map((def) => (
              <option key={def.key} value={def.key}>
                {def.label}
              </option>
            ))}
          </select>
        </span>
      </div>
      {open && currentDef && (
        <div className="token-group-body">
          <ColorInput
            label={currentDef.label}
            description={currentDef.description}
            value={values[currentDef.key]}
            mode={mode}
            onChange={(val) => onChange(currentDef.key, val)}
          />
        </div>
      )}
    </div>
  );
}
