import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// A visual-only QR placeholder for the classroom demo. It is deliberately not payable.
function DemoQr() {
  const cells = Array.from({ length: 441 }, (_, i) => {
    const x = i % 21, y = Math.floor(i / 21);
    const finder = (ox, oy) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7 &&
      (x === ox || x === ox + 6 || y === oy || y === oy + 6 || (x >= ox + 2 && x <= ox + 4 && y >= oy + 2 && y <= oy + 4));
    return finder(0, 0) || finder(14, 0) || finder(0, 14) || ((x * 13 + y * 7 + x * y) % 5 < 2);
  });
  return <svg className="qr" viewBox="0 0 21 21" role="img" aria-label="Demo QR code, not scannable">
    <rect width="21" height="21" fill="#fff" />
    {cells.map((dark, i) => dark && <rect key={i} x={i % 21} y={Math.floor(i / 21)} width="1" height="1" fill="#24101b" />)}
  </svg>;
}

const PLANS = [
  { id: 'free', name: 'Free', price: '₹0', period: 'forever', note: 'A lovely place to start', perks: ['Create your profile', 'Discover and like profiles', 'Match with people', 'Basic interest matching'] },
  { id: 'pro', name: 'Pro', price: '₹199', period: 'per month', note: 'For more meaningful discovery', perks: ['Everything in Free', 'More daily likes', 'Advanced preference filters', 'Pro profile badge'] },
  { id: 'premium', name: 'Premium', price: '₹399', period: 'per month', note: 'The complete MatchVerse experience', perks: ['Everything in Pro', 'See who liked you', 'Priority profile visibility', 'Priority support'] }
];

function Plans() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [notice, setNotice] = useState('Choose a plan that feels right for you.');
  const [paying, setPaying] = useState(null);
  const [seconds, setSeconds] = useState(300);
  const current = user?.plan || 'free';

  useEffect(() => {
    if (!paying) return undefined;
    setSeconds(300);
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [paying]);

  function choose(plan) {
    if (!user) return navigate('/signup');
    if (plan.id === 'free') {
      updateProfile({ plan: 'free' });
      setPaying(null);
      setNotice('Free plan selected successfully.');
      return;
    }
    setPaying(plan);
  }

  function simulatePayment() {
    if (!paying || seconds === 0) return;
    updateProfile({ plan: paying.id });
    setNotice(`${paying.name} plan selected. Demo payment completed locally; no money was charged.`);
    setPaying(null);
  }

  const time = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return <main className="dashboard plans-page">
    <Link to={user ? '/home' : '/'}>&larr; Home</Link>
    <header className="plans-heading"><span className="eyebrow">A little more possibility</span><h1>Choose your MatchVerse plan</h1><p>Start free, or unlock more ways to make meaningful connections.</p></header>
    <p className="plans-notice" role="status">{notice}</p>
    <div className="plan-grid">
      {PLANS.map((plan) => <article key={plan.id} className={`panel plan-card ${plan.id === 'premium' ? 'plan-featured' : ''}`}>
        {plan.id === 'premium' && <span className="plan-ribbon">MOST LOVE</span>}
        <h2>{plan.name}</h2><p className="plan-note">{plan.note}</p>
        <p className="plan-price"><strong>{plan.price}</strong><span> {plan.period}</span></p>
        <ul>{plan.perks.map((perk) => <li key={perk}>♡ {perk}</li>)}</ul>
        <button className="btn btn-primary" disabled={Boolean(user) && current === plan.id} onClick={() => choose(plan)}>
          {user && current === plan.id ? 'Your current plan' : `Choose ${plan.name}`}
        </button>
      </article>)}
    </div>
    <p className="demo-disclaimer">Demo project: paid plans show a sample QR and timer. No real payment is collected or verified.</p>

    {paying && <div className="modal-overlay" onClick={() => setPaying(null)}>
      <section className="modal payment-modal" role="dialog" aria-modal="true" aria-labelledby="payment-title" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close" onClick={() => setPaying(null)}>&times;</button>
        <span className="eyebrow">Secure checkout preview</span><h2 id="payment-title">Complete your {paying.name} plan</h2>
        <p className="payment-amount">{paying.price} <small>/ month</small></p>
        <div className="payment-timer" aria-live="polite">{seconds === 0 ? '00:00 — Session expired' : `QR expires in ${time}`}</div>
        <DemoQr />
        <p className="qr-caption">Sample QR code for presentation only — it cannot accept payments.</p>
        {seconds === 0 ? <button className="btn btn-primary" onClick={() => setPaying(null)}>Close session</button> : <button className="btn btn-primary" onClick={simulatePayment}>Simulate successful payment</button>}
        <button className="btn btn-ghost payment-cancel" onClick={() => setPaying(null)}>Cancel</button>
      </section>
    </div>}
  </main>;
}

export default Plans;
