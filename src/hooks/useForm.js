import { useMemo, useState } from 'react';
import { validate } from '../utils/validation.js';

// `rules` must be a stable object (declare it outside the component).
export default function useForm(initial, rules, onSubmit) {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const errors = useMemo(() => validate(values, rules), [values, rules]);

  const setValue = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const handleChange = (e) => setValue(e.target.name, e.target.value);
  const handleBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));
  const touch = (name) => setTouched((t) => ({ ...t, [name]: true }));
  const shown = (name) => (touched[name] ? errors[name] : '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(rules).map((k) => [k, true])));
    if (Object.keys(errors).length) return;
    setSubmitting(true); setFormError('');
    try { await onSubmit(values); } catch (err) { setFormError(err.message); } finally { setSubmitting(false); }
  };
  return { values, errors, shown, touch, setValue, handleChange, handleBlur, handleSubmit, submitting, formError };
}
