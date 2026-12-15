import Modal from './Modal.jsx';
import Avatar from './Avatar.jsx';
import InterestTag from './InterestTag.jsx';
import { getSharedInterests } from '../utils/matching.js';

export default function ProfileModal({ profile, myInterests, liked, onLike, onReport, onBlock, onClose }) {
  const shared = getSharedInterests(myInterests, profile.interests);
  return (
    <Modal title={profile.name} onClose={onClose} wide>
      <div className="pm">
        <Avatar src={profile.avatar} name={profile.name} size="xl" />
        <div>
          <h2>{profile.name}, {profile.age}</h2>
          <p className="city">{profile.city} · {profile.percent}% in common</p>
          <p>{profile.bio}</p>
          <h4>Interests</h4>
          <div className="tags">{profile.interests.map((i) => <InterestTag key={i} label={i} shared={shared.includes(i)} />)}</div>
          <p className="hint">Highlighted interests are ones you share ({shared.length}).</p>
          <div className="row-end">
            <button className="btn btn-ghost" onClick={() => onReport(profile)}>Report</button>
            <button className="btn btn-ghost danger" onClick={() => onBlock(profile)}>Block</button>
            <button className={`btn ${liked ? 'btn-liked' : 'btn-red'}`} onClick={() => onLike(profile.id)}>{liked ? '♥ Liked' : '♡ Like'}</button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
