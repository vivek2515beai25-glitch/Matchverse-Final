export default function FormInput({ label, name, error, as = 'input', hint, ...rest }) {
  const Tag = as;
  const id = `f-${name}`;
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={name} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...rest} />
      {hint && !error && <small className="hint">{hint}</small>}
      {error && <small id={`${id}-e`} className="err" role="alert">{error}</small>}
    </div>
  );
}
