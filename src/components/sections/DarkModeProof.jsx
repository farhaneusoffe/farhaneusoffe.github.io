import { Fragment, useState } from 'react';
import Screen from '../Screen.jsx';

const SCREENS = [
  ['map', 'Map'],
  ['chats', 'Chats'],
  ['feed', 'Feed'],
];

const MODES = [
  ['light', 'Light'],
  ['dark', 'Dark'],
];

export default function DarkModeProof() {
  const [mode, setMode] = useState('light');
  return (
    <section className="section">
      <div className="wrap">
        <div className="narrow center">
          <span className="eyebrow">Proof</span>
          <h3>Dark mode came almost for free</h3>
          <p className="soft">Dark mode is the honest test of a token system. If a colour was typed in by hand, it shows.</p>
          <div className="toggle" role="group" aria-label="Choose light or dark mode" style={{ marginTop: '8px' }}>
            {MODES.map(([value, label], i) => (
              <Fragment key={value}>
                {i > 0 && ' '}
                <button type="button" aria-pressed={mode === value} onClick={() => setMode(value)}>{label}</button>
              </Fragment>
            ))}
          </div>
        </div>
        {MODES.map(([value]) => (
          <div key={value} className="showcase full" style={{ marginTop: '32px' }} data-view={value} hidden={mode !== value}>
            {SCREENS.map(([name, label]) => (
              <Screen
                key={name}
                src={`assets/screens/${value === 'dark' ? `${name}-dark` : name}.jpg`}
                alt={`${label} in ${value} mode`}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
