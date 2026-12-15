import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext.jsx';

export default function Notifications() {
  const { user } = useAuth();
  const liked = useSelector((s) => s.matches.liked);
  const items = [
    { icon: '💗', title: 'Your likes are adding up', text: `You've shown interest in ${liked.length} profile${liked.length === 1 ? '' : 's'}.`, link: '/home', action: 'Explore more' },
    { icon: '✨', title: 'Make your profile shine', text: 'A clear bio and a few interests help people understand what makes you you.', link: '/profile', action: 'Edit profile' },
    { icon: '🎯', title: 'Tune your discovery', text: 'Set your age, city and interest preferences to shape your browsing experience.', link: '/preferences', action: 'Set preferences' },
  ];
  return <div className="bg-flow"><div className="container feature-page"><div className="feature-heading"><div><span className="eyebrow">A LITTLE UPDATE</span><h1>Notifications</h1><p className="lead">Useful nudges to help you get more from MatchVerse.</p></div><span className="stat-pill">{items.length} updates</span></div><div className="notification-list">{items.map((n) => <article className="notification-card" key={n.title}><div className="notification-icon">{n.icon}</div><div><h3>{n.title}</h3><p>{n.text}</p><Link to={n.link}>{n.action} →</Link></div></article>)}</div><p className="hint">These are local product tips, not real-time alerts from other users.</p></div></div>;
}
