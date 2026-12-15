import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { PROFILES } from '../utils/profiles.js';
import { getOverlapPercent, getSharedInterests } from '../utils/matching.js';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from '../components/Avatar.jsx';

// Frontend demo: these sample profiles represent profiles that have also liked the current user.
const DEMO_RECIPROCAL_IDS = new Set(['p2', 'p5', 'p9', 'p14', 'p21', 'p28']);
export default function Matches() {
  const { user } = useAuth();
  const liked = useSelector((s) => s.matches.liked);
  const matches = useMemo(() => PROFILES.filter((p) => liked.includes(p.id) && DEMO_RECIPROCAL_IDS.has(p.id)).map((p) => ({ ...p, percent: getOverlapPercent(user.interests, p.interests), shared: getSharedInterests(user.interests, p.interests) })), [liked, user.interests]);
  return <div className="bg-flow"><div className="container feature-page">
    <div className="feature-heading"><div><span className="eyebrow">THE GOOD PART</span><h1>Your matches <span>♥</span></h1><p className="lead">A connection starts when the interest goes both ways.</p></div><div className="stat-pill">{matches.length} mutual {matches.length === 1 ? 'match' : 'matches'}</div></div>
    <div className="feature-grid">{matches.length ? matches.map((p) => <article className="connection-card" key={p.id}><Avatar src={p.avatar} name={p.name} size="xl" /><div className="connection-info"><span className="match-label">IT'S A MATCH</span><h2>{p.name}, {p.age}</h2><p>📍 {p.city} · {p.percent}% compatible</p><div className="tags">{p.shared.slice(0, 4).map((x) => <span className="tag shared" key={x}>{x}</span>)}</div><Link className="btn btn-red" to={`/messages?with=${p.id}`}>Start a conversation</Link></div></article>) : <div className="empty feature-empty"><div className="empty-heart">♡</div><h2>Your next connection could be one like away.</h2><p>When you like one of the highlighted demo profiles, you'll see a mutual match here.</p><Link to="/home" className="btn btn-red">Discover people</Link><p className="hint">Demo note: mutual likes are simulated for this frontend project.</p></div>}</div>
  </div></div>;
}
