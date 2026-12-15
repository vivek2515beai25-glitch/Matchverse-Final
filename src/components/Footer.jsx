import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <span>© {new Date().getFullYear()} MatchVerse · University FEE project (demo, fictional profiles)</span>
        <span className="footer-links"><Link to="/plans">Plans</Link> · <Link to="/support">Help Centre</Link> · <Link to="/about">About &amp; safety</Link></span>
      </div>
    </footer>
  );
}
