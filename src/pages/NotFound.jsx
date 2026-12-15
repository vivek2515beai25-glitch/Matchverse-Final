import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
export default function NotFound() {
  return <div className="bg-flow container"><EmptyState title="Page not found" text="That address does not exist." action={<Link className="btn btn-red" to="/">Go home</Link>} /></div>;
}
