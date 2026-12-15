import { Link } from 'react-router-dom';
export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="MatchVerse home">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28C5 20 3 13 7 8.5 10.500 5.200 14.500 6 16 9c1.500-3 5.500-3.800 9-.5 4 4.500 2 11.500-9 19.500z" fill="#be123c" /></svg>
      <span>MatchVerse</span>
    </Link>
  );
}
