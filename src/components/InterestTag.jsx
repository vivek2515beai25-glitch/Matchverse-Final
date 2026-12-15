export default function InterestTag({ label, active, shared, onClick }) {
  const cls = `tag ${shared ? 'shared' : ''} ${active ? 'on' : ''}`;
  return onClick
    ? <button type="button" className={cls} aria-pressed={!!active} onClick={onClick}>{label}</button>
    : <span className={cls}>{label}</span>;
}
