import { memo, useEffect, useRef, useState } from 'react';
import Avatar from './Avatar.jsx';
import InterestTag from './InterestTag.jsx';
import { getSharedInterests } from '../utils/matching.js';

function ProfileCard({ profile, myInterests, liked, onLike, onPass, onOpen, onReport, onBlock, delay = 0 }) {
  const [menu, setMenu] = useState(false);
  const [burst, setBurst] = useState(false);
  const ref = useRef(null);
  const shared = getSharedInterests(myInterests, profile.interests);

  useEffect(() => {
    if (!menu) return undefined;
    const off = (e) => !ref.current?.contains(e.target) && setMenu(false);
    document.addEventListener('mousedown', off);
    return () => document.removeEventListener('mousedown', off);
  }, [menu]);

  const handleLike = () => { if (!liked) { setBurst(true); setTimeout(() => setBurst(false), 700); } onLike(profile.id); };

  return (
    <article className="pcard" style={{ '--d': `${delay}ms` }}>
      <button className="pcard-photo" onClick={() => onOpen(profile)} aria-label={`View ${profile.name}'s profile`}>
        <Avatar src={profile.avatar} name={profile.name} size="card" />
        <span className="badge">{profile.percent}% match</span>
        {burst && <span className="burst" aria-hidden="true">♥</span>}
      </button>
      <div className="pcard-body">
        <div className="pcard-head">
          <h3>{profile.name}, {profile.age}</h3>
          <div className="menu-wrap" ref={ref}>
            <button className="icon-btn" aria-label="More options" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>⋯</button>
            {menu && (
              <div className="menu" role="menu">
                <button role="menuitem" onClick={() => { setMenu(false); onReport(profile); }}>Report</button>
                <button role="menuitem" className="danger" onClick={() => { setMenu(false); onBlock(profile); }}>Block</button>
              </div>
            )}
          </div>
        </div>
        <p className="city">{profile.city}</p>
        <p className="bio">{profile.bio}</p>
        <div className="tags">{profile.interests.slice(0, 4).map((i) => <InterestTag key={i} label={i} shared={shared.includes(i)} />)}</div>
        <div className="actions">
          <button className="btn btn-ghost" onClick={() => onPass(profile.id)}>Pass</button>
          <button className={`btn ${liked ? 'btn-liked' : 'btn-red'}`} onClick={handleLike} aria-pressed={liked}>{liked ? '♥ Liked' : '♡ Like'}</button>
        </div>
      </div>
    </article>
  );
}
export default memo(ProfileCard);
