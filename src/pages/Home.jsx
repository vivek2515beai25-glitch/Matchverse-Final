import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProfileCard from '../components/ProfileCard.jsx';
import ProfileModal from '../components/ProfileModal.jsx';
import SafetyModal from '../components/SafetyModal.jsx';
import WelcomeModal from '../components/WelcomeModal.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { pass, toggleLike } from '../store/matchesSlice.js';
import { PROFILES } from '../utils/profiles.js';
import { getCompatibilityScore } from '../utils/matching.js';
import { INTERESTS } from '../utils/validation.js';
import { fetchDemoProfiles } from '../services/profileService.js';

const PAGE = 9;
const SORTS = { match: (a, b) => b.percent - a.percent, age: (a, b) => a.age - b.age, name: (a, b) => a.name.localeCompare(b.name) };

export default function Home() {
  const { user, updateProfile } = useAuth();
  const dispatch = useDispatch();
  const { liked, passed, blocked, reports } = useSelector((s) => s.matches);
  const [tab, setTab] = useState('discover');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('match');
  const [interest, setInterest] = useState('');
  const [count, setCount] = useState(PAGE);
  const [loading, setLoading] = useState(true);
  const [apiProfiles, setApiProfiles] = useState([]);
  const [apiStatus, setApiStatus] = useState('loading');
  const [apiError, setApiError] = useState('');
  const [open, setOpen] = useState(null);
  const [safety, setSafety] = useState(null);
  const [top, setTop] = useState(false);
  const [swipeMode, setSwipeMode] = useState(true);
  const [swipeIndex, setSwipeIndex] = useState(0);
  const [celebration, setCelebration] = useState(null);
  const [preferences] = useState(() => { try { return JSON.parse(localStorage.getItem(`matchverse_preferences_${user.id}`) || '{}'); } catch { return {}; } });
  const sentinel = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    fetchDemoProfiles({ signal: controller.signal })
      .then((data) => { if (active) { setApiProfiles(data); setApiStatus('success'); setApiError(''); } })
      .catch((error) => { if (active && error.name !== 'AbortError') { setApiStatus('error'); setApiError('Live demo profiles could not be reached. Showing the built-in sample profiles instead.'); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; controller.abort(); };
  }, []);
  useEffect(() => { setCount(PAGE); }, [tab, q, sort, interest]);
  useEffect(() => { const f = () => setTop(window.scrollY > 700); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);

  const all = useMemo(() => [...PROFILES, ...apiProfiles].map((p) => ({ ...p, percent: getCompatibilityScore(user, p, preferences) })), [user, preferences, apiProfiles]);
  const reported = useMemo(() => reports.map((r) => r.profileId), [reports]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return all
      .filter((p) => !blocked.includes(p.id))
      .filter((p) => (tab === 'liked' ? liked.includes(p.id) : tab === 'passed' ? passed.includes(p.id) : !passed.includes(p.id) && !reported.includes(p.id)))
      .filter((p) => !s || `${p.name} ${p.city} ${p.bio}`.toLowerCase().includes(s))
      .filter((p) => !interest || p.interests.includes(interest))
      .filter((p) => !preferences.minAge || p.age >= preferences.minAge)
      .filter((p) => !preferences.maxAge || p.age <= preferences.maxAge)
      .filter((p) => !preferences.city || p.city.toLowerCase().includes(preferences.city.toLowerCase()))
      .filter((p) => !preferences.interests?.length || preferences.interests.some((item) => p.interests.includes(item)))
      .sort(SORTS[sort]);
  }, [all, blocked, liked, passed, reported, tab, q, sort, interest]);

  const hasMore = count < list.length;
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return undefined;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setCount((c) => c + PAGE), { rootMargin: '500px' });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, count]);

  const onLike = useCallback((id) => { dispatch(toggleLike(id)); const profile = all.find((p) => p.id === id); if (profile && !liked.includes(id)) setCelebration(profile); }, [dispatch, all, liked]);
  const onPass = useCallback((id) => dispatch(pass(id)), [dispatch]);
  const onReport = useCallback((profile) => { setOpen(null); setSafety({ mode: 'report', profile }); }, []);
  const onBlock = useCallback((profile) => { setOpen(null); setSafety({ mode: 'block', profile }); }, []);
  const onOpen = useCallback((profile) => setOpen(profile), []);

  const tabs = [['discover', 'Discover'], ['liked', `Liked (${liked.length})`], ['passed', `Passed (${passed.length})`]];
  const completionFields = [user.name, user.age, user.city, user.bio, user.avatar, user.interests?.length >= 3];
  const completion = Math.round((completionFields.filter(Boolean).length / completionFields.length) * 100);
  const live = open ? all.find((p) => p.id === open.id) : null;
  const daily = useMemo(() => [...all].filter((p) => !blocked.includes(p.id)).sort((a, b) => b.percent - a.percent)[(new Date().getDate() + new Date().getMonth()) % Math.max(1, all.length)], [all, blocked]);
  const swipeProfile = list[swipeIndex % Math.max(1, list.length)];
  const advanceSwipe = (action) => { if (!swipeProfile) return; action === 'like' ? onLike(swipeProfile.id) : onPass(swipeProfile.id); setSwipeIndex((i) => i + 1); };

  return (
    <div className="bg-flow">
      <div className="container home">
        <header className="home-head">
          <div><h1>Hi {user.name.split(' ')[0]}, here are your people.</h1><p className="lead">{list.length} profiles · sorted by what you have in common</p></div>
        </header>

        {tab === 'discover' && daily && <section className="daily-match-panel"><div><span className="eyebrow">✦ DAILY MATCH</span><h2>Your daily spark</h2><p>A featured profile picked from your shared interests and preferences.</p><strong>{daily.percent}% compatibility</strong></div><button className="daily-match-card" onClick={() => onOpen(daily)}><span className="daily-avatar">♥</span><span><b>{daily.name}, {daily.age}</b><small>{daily.city} · {daily.interests.slice(0,2).join(' · ')}</small></span><span className="daily-arrow">↗</span></button></section>}

        <section className="completion-strip"><div><strong>Your profile is {completion}% complete</strong><p className="hint">A little more detail can help people get to know you.</p></div><div className="completion-track"><span style={{ width: `${completion}%` }} /></div><a className="btn btn-ghost" href="/profile">Complete profile</a></section>

        <div className={`api-status api-${apiStatus}`} role="status"><span>{apiStatus === 'success' ? `Connected to demo profile API · ${apiProfiles.length} remote sample profiles loaded` : apiStatus === 'loading' ? 'Loading additional demo profiles…' : apiError}</span>{apiStatus === 'error' && <button className="text-button" onClick={() => window.location.reload()}>Retry</button>}</div>
        <div className="discover-toolbar"><span className="eyebrow">FIND YOUR COMMON GROUND</span><button className="btn btn-ghost" onClick={() => { setSwipeMode((v) => !v); setSwipeIndex(0); }}>{swipeMode ? '▦ Browse all' : '♡ Swipe mode'}</button></div>
        <div className="tabs" role="tablist">{tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
        <div className="filters">
          <input type="search" placeholder="Search name, city or bio" aria-label="Search profiles" value={q} onChange={(e) => setQ(e.target.value)} />
          <select aria-label="Filter by interest" value={interest} onChange={(e) => setInterest(e.target.value)}><option value="">All interests</option>{INTERESTS.map((i) => <option key={i}>{i}</option>)}</select>
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}><option value="match">Best match</option><option value="age">Youngest</option><option value="name">Name A–Z</option></select>
        </div>

        {loading ? (
          <div className="grid">{Array.from({ length: 6 }, (_, i) => <div key={i} className="pcard skeleton" />)}</div>
        ) : list.length === 0 ? (
          <EmptyState title={tab === 'discover' ? 'No profiles match' : `Nothing in ${tab} yet`} text="Try clearing the search or interest filter." action={<button className="btn btn-red" onClick={() => { setQ(''); setInterest(''); setTab('discover'); }}>Reset filters</button>} />
        ) : swipeMode && tab === 'discover' && !q && !interest && swipeProfile ? (
          <section className="swipe-stage"><div className="swipe-card-wrap"><ProfileCard profile={swipeProfile} myInterests={user.interests} liked={liked.includes(swipeProfile.id)} delay={0} onLike={() => advanceSwipe('like')} onPass={() => advanceSwipe('pass')} onOpen={onOpen} onReport={onReport} onBlock={onBlock} /></div><div className="swipe-hint">← Pass <span>Swipe with the buttons · discover one profile at a time</span> Like →</div></section>
        ) : (
          <div className="grid">
            {list.slice(0, count).map((p, i) => (
              <ProfileCard key={p.id} profile={p} myInterests={user.interests} liked={liked.includes(p.id)} delay={(i % PAGE) * 45} onLike={onLike} onPass={onPass} onOpen={onOpen} onReport={onReport} onBlock={onBlock} />
            ))}
          </div>
        )}
        {hasMore && <div ref={sentinel} className="sentinel">Loading more…</div>}
        {!loading && list.length > 0 && !hasMore && <p className="end">You have reached the end.</p>}
      </div>

      {top && <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>}
      {user.isNew && <WelcomeModal name={user.name} onClose={() => updateProfile({ isNew: false })} />}
      {live && !safety && <ProfileModal profile={live} myInterests={user.interests} liked={liked.includes(live.id)} onLike={onLike} onReport={onReport} onBlock={onBlock} onClose={() => setOpen(null)} />}
      {celebration && <div className="match-celebration" role="dialog" aria-modal="true"><div className="celebration-hearts">♥　✦　♥</div><p className="eyebrow">A LITTLE SPARK ✨</p><h2>You sent a like!</h2><p>Your interest in <strong>{celebration.name}</strong> has been saved. A real mutual match requires the other person to like you back.</p><div className="celebration-actions"><button className="btn btn-red" onClick={() => setCelebration(null)}>Got it</button><button className="btn btn-ghost" onClick={() => setCelebration(null)}>Keep discovering</button></div></div>}
      {safety && <SafetyModal mode={safety.mode} profile={safety.profile} onClose={() => setSafety(null)} />}
    </div>
  );
}
