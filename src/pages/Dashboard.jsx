import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { PROFILES } from '../utils/profiles.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const { liked, passed, blocked, reports } = useSelector((s) => s.matches);
  const stats = useMemo(() => [
    ['Sample profiles', PROFILES.length, 'Profiles available in the demo'],
    ['Your likes', liked.length, 'Profiles you have liked'],
    ['Passed', passed.length, 'Profiles you have passed'],
    ['Safety actions', blocked.length + reports.length, 'Blocks and reports from this account'],
  ], [liked, passed, blocked, reports]);
  const interestCounts = useMemo(() => {
    const counts = {}; PROFILES.forEach((profile) => profile.interests.forEach((interest) => { counts[interest] = (counts[interest] || 0) + 1; }));
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, []);
  return <div className="container dashboard-page"><div className="section-heading"><span className="eyebrow">PROJECT INSIGHTS</span><h1>Your MatchVerse dashboard</h1><p>Welcome, {user.name}. This dashboard summarises activity stored in this browser demo.</p></div>
    <div className="dashboard-stats">{stats.map(([label, value, note]) => <article className="dashboard-stat" key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></article>)}</div>
    <section className="panel dashboard-panel"><h2>Popular demo interests</h2><p className="hint">Frequency across the bundled sample profiles — not real user analytics.</p>{interestCounts.map(([name, count]) => <div className="interest-row" key={name}><span>{name}</span><div className="interest-bar"><i style={{ width: `${count / interestCounts[0][1] * 100}%` }} /></div><b>{count}</b></div>)}</section>
    <p className="dashboard-note">Demo data only · No real user activity is collected or sent to a server.</p></div>;
}
