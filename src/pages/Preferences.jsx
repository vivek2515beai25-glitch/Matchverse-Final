import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { INTERESTS } from '../utils/validation.js';

export default function Preferences() {
  const { user } = useAuth();
  const key = `matchverse_preferences_${user.id}`;
  const [prefs, setPrefs] = useState(() => { try { return { minAge: 18, maxAge: 35, city: '', interests: [], ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch { return { minAge: 18, maxAge: 35, city: '', interests: [] }; } });
  const [saved, setSaved] = useState(false);
  function update(k, v) { setPrefs((p) => ({ ...p, [k]: v })); setSaved(false); }
  function toggle(i) { update('interests', prefs.interests.includes(i) ? prefs.interests.filter((x) => x !== i) : [...prefs.interests, i]); }
  function save(e) { e.preventDefault(); localStorage.setItem(key, JSON.stringify(prefs)); setSaved(true); }
  return <div className="bg-flow"><div className="container feature-page"><div className="feature-heading"><div><span className="eyebrow">MAKE IT YOURS</span><h1>Discovery preferences</h1><p className="lead">Choose what matters when you're exploring profiles.</p></div></div><form className="panel preferences-panel" onSubmit={save}><div className="grid2"><div className="field"><label htmlFor="minAge">Minimum age</label><input id="minAge" type="number" min="18" max="99" value={prefs.minAge} onChange={(e) => update('minAge', Number(e.target.value))}/></div><div className="field"><label htmlFor="maxAge">Maximum age</label><input id="maxAge" type="number" min="18" max="99" value={prefs.maxAge} onChange={(e) => update('maxAge', Number(e.target.value))}/></div></div><div className="field"><label htmlFor="prefCity">Preferred city</label><input id="prefCity" value={prefs.city} onChange={(e) => update('city', e.target.value)} placeholder="Any city"/></div><div className="field"><span className="label">Interests to discover</span><div className="tags">{INTERESTS.map((i) => <button type="button" className={`tag ${prefs.interests.includes(i) ? 'on' : ''}`} key={i} onClick={() => toggle(i)}>{i}</button>)}</div></div>{prefs.minAge > prefs.maxAge && <p className="err">Minimum age cannot be greater than maximum age.</p>}<button className="btn btn-red" type="submit" disabled={prefs.minAge > prefs.maxAge}>Save preferences</button>{saved && <p className="success-note" role="status">✓ Your preferences have been saved on this device.</p>}<p className="hint">These preferences are saved locally. They are a frontend demonstration and are not yet connected to a live matching service.</p></form></div></div>;
}
