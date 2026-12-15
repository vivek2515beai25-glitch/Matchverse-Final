import { Link, Navigate, useNavigate } from 'react-router-dom';
import FormInput from '../components/FormInput.jsx';
import InterestTag from '../components/InterestTag.jsx';
import useForm from '../hooks/useForm.js';
import { useAuth } from '../context/AuthContext.jsx';
import { INTERESTS, validators } from '../utils/validation.js';

const rules = { name: validators.name, email: validators.email, password: validators.password, age: validators.age, city: validators.city, bio: validators.bio, interests: validators.interests };

export default function Signup() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();
  const f = useForm({ name: '', email: '', password: '', age: '', city: '', bio: '', interests: [] }, rules, async (v) => { await signup(v); navigate('/home', { replace: true }); });
  if (user) return <Navigate to="/home" replace />;
  const toggle = (i) => { const cur = f.values.interests; f.setValue('interests', cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]); f.touch('interests'); };
  const p = (n) => ({ name: n, value: f.values[n], onChange: f.handleChange, onBlur: f.handleBlur, error: f.shown(n) });
  return (
    <div className="bg-flow auth">
      <form className="panel wide" onSubmit={f.handleSubmit} noValidate>
        <h1>Create your profile</h1>
        <div className="grid2">
          <FormInput label="Full name" autoComplete="name" {...p('name')} />
          <FormInput label="Age" type="number" min="18" max="99" {...p('age')} />
          <FormInput label="Email" type="email" autoComplete="email" {...p('email')} />
          <FormInput label="City" {...p('city')} />
        </div>
        <FormInput label="Password" type="password" autoComplete="new-password" hint="8+ characters with a number" {...p('password')} />
        <FormInput as="textarea" rows="3" label="Your bio" maxLength={240} hint={`${f.values.bio.length}/240`} {...p('bio')} />
        <div className={`field ${f.shown('interests') ? 'has-error' : ''}`}>
          <span className="label">Interests (pick at least 3)</span>
          <div className="tags">{INTERESTS.map((i) => <InterestTag key={i} label={i} active={f.values.interests.includes(i)} onClick={() => toggle(i)} />)}</div>
          {f.shown('interests') && <small className="err" role="alert">{f.shown('interests')}</small>}
        </div>
        {f.formError && <p className="err" role="alert">{f.formError}</p>}
        <button className="btn btn-red btn-block" disabled={f.submitting}>{f.submitting ? 'Creating…' : 'Create account'}</button>
        <p className="alt">Already a member? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
