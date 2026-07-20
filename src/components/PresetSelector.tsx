import { PRESETS } from '../data/presets';
import type { ThemePreset } from '../types';

interface PresetSelectorProps {
  current: string;
  onSelect: (preset: ThemePreset) => void;
}

export function PresetSelector({ current, onSelect }: PresetSelectorProps) {
  return (
    <div className="preset-selector">
      <label className="preset-label">Theme Preset</label>
      <select
        className="preset-select"
        value={current}
        onChange={(e) => {
          const preset = PRESETS.find((p) => p.name === e.target.value);
          if (preset) onSelect(preset);
        }}
      >
        {PRESETS.map((preset) => (
          <option key={preset.name} value={preset.name}>
            {preset.label}
          </option>
        ))}
      </select>
    </div>
  );
}
