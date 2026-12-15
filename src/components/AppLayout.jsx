import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { clearMatches, loadForUser } from '../store/matchesSlice.js';

export default function AppLayout() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  // load this user's likes / blocks / reports from storage into Redux
  useEffect(() => { dispatch(user ? loadForUser(user.id) : clearMatches()); }, [user?.id, dispatch]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
