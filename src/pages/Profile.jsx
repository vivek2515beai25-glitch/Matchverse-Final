import { useDispatch, useSelector } from 'react-redux';
import Avatar from '../components/Avatar.jsx';
import FormInput from '../components/FormInput.jsx';
import InterestTag from '../components/InterestTag.jsx';
import EmptyState from '../components/EmptyState.jsx';
import useForm from '../hooks/useForm.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { unblockUser } from '../store/matchesSlice.js';
import { getProfile } from '../utils/profiles.js';
import { INTERESTS, validators } from '../utils/validation.js';

const rules = { name: validators.name, age: validators.age, city: validators.city, bio: validators.bio, interests: validators.interests };

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const toast = useToast();
  const dispatch = useDispatch();
  const { blocked, reports } = useSelector((s) => s.matches);
  const f = useForm({ name: user.name, age: user.age, city: user.city, bio: user.bio, interests: user.interests }, rules, async (v) => {
    updateProfile({ name: v.name.trim(), age: Number(v.age), city: v.city.trim(), bio: v.bio.trim(), interests: v.interests });
    toast('Profile saved');
  });
  const toggle = (i) => { const c = f.values.interests; f.setValue('interests', c.includes(i) ? c.filter((x) => x !== i) : [...c, i]); f.touch('interests'); };
  const p = (n) => ({ name: n, value: f.values[n], onChange: f.handleChange, onBlur: f.handleBlur, error: f.shown(n) });

  return (
    <div className="bg-flow">
      <div className="container profile">
        <section className="panel wide">
          <div className="me"><Avatar src={user.avatar} name={user.name} size="xl" /><div><h1>{user.name}</h1><p className="city">{user.email}</p></div></div>
          <form onSubmit={f.handleSubmit} noValidate>
            <div className="grid2"><FormInput label="Full name" {...p('name')} /><FormInput label="Age" type="number" {...p('age')} /></div>
            <FormInput label="City" {...p('city')} />
            <FormInput as="textarea" rows="3" label="Bio" maxLength={240} hint={`${String(f.values.bio).length}/240`} {...p('bio')} />
            <div className={`field ${f.shown('interests') ? 'has-error' : ''}`}>
              <span className="label">Interests</span>
              <div className="tags">{INTERESTS.map((i) => <InterestTag key={i} label={i} active={f.values.interests.includes(i)} onClick={() => toggle(i)} />)}</div>
              {f.shown('interests') && <small className="err" role="alert">{f.shown('interests')}</small>}
            </div>
            <button className="btn btn-red" disabled={f.submitting}>Save changes</button>
          </form>
        </section>

        <section className="panel wide">
          <h2>Blocked people ({blocked.length})</h2>
          {blocked.length === 0 ? <EmptyState title="No one blocked" text="People you block from the feed will appear here." /> : (
            <ul className="list">{blocked.map((id) => { const b = getProfile(id); return b && (
              <li key={id}><Avatar src={b.avatar} name={b.name} size="sm" /><span>{b.name}, {b.age} · {b.city}</span><button className="btn btn-ghost" onClick={() => { dispatch(unblockUser(id)); toast(`Unblocked ${b.name}`); }}>Unblock</button></li>
            ); })}</ul>
          )}
        </section>

        <section className="panel wide">
          <h2>Your reports ({reports.length})</h2>
          {reports.length === 0 ? <p className="hint">You have not reported anyone.</p> : (
            <ul className="list">{[...reports].reverse().map((r, i) => (
              <li key={i}><span><strong>{r.name}</strong> · {r.reason}{r.details && <em> — {r.details}</em>}<br /><small className="hint">{new Date(r.at).toLocaleString()} · {r.alsoBlock ? 'blocked' : 'not blocked'}</small></span></li>
            ))}</ul>
          )}
        </section>
      </div>
    </div>
  );
}
