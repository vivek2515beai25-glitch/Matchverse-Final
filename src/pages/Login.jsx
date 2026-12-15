import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import FormInput from '../components/FormInput.jsx';
import useForm from '../hooks/useForm.js';
import { useAuth } from '../context/AuthContext.jsx';
import { validators } from '../utils/validation.js';

const rules = { email: validators.email, password: (v) => (v ? '' : 'Enter your password') };

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/home';
  const f = useForm({ email: '', password: '' }, rules, async (v) => { await login(v); navigate(from, { replace: true }); });
  if (user) return <Navigate to="/home" replace />;
  return (
    <div className="bg-flow auth">
      <form className="panel" onSubmit={f.handleSubmit} noValidate>
        <h1>Welcome back</h1>
        <FormInput label="Email" name="email" type="email" autoComplete="email" value={f.values.email} onChange={f.handleChange} onBlur={f.handleBlur} error={f.shown('email')} />
        <FormInput label="Password" name="password" type="password" autoComplete="current-password" value={f.values.password} onChange={f.handleChange} onBlur={f.handleBlur} error={f.shown('password')} />
        {f.formError && <p className="err" role="alert">{f.formError}</p>}
        <button className="btn btn-red btn-block" disabled={f.submitting}>{f.submitting ? 'Logging in…' : 'Log in'}</button>
        <p className="alt">New here? <Link to="/signup">Create an account</Link></p>
      </form>
    </div>
  );
}
