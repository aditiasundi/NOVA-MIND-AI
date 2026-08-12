import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Layout({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('novamind_token');
    setIsLoggedIn(!!token);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('novamind_token');
    localStorage.removeItem('novamind_user');
    setIsLoggedIn(false);
    navigate('/');
  };

  const publicNav = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Features', path: '/features' },
  ];

  const privateNav = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Chat', path: '/chat' },
    { label: 'History', path: '/history' },
    { label: 'Bookmarks', path: '/bookmarks' },
    { label: 'Profile', path: '/profile' },
    { label: 'Settings', path: '/settings' },
  ];

  const currentNav = isLoggedIn ? privateNav : publicNav;

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-slate-900 via-slate-950 to-transparent opacity-70" />
      <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to={isLoggedIn ? '/dashboard' : '/'}
            className="text-lg font-semibold tracking-wide text-white focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none rounded-lg px-2 py-1"
            aria-label="NovaMind AI home page"
          >
            NovaMind AI
          </Link>
          <nav className="hidden gap-6 md:flex">
            {currentNav.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm transition focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none rounded-lg px-2 py-1 ${
                    isActive ? 'text-indigo-400 font-semibold' : 'text-slate-300 hover:text-white'
                  }`}
                  aria-label={`Go to ${item.label}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="rounded-full border border-red-500/30 px-5 py-2 text-sm text-red-300 transition hover:bg-red-500/10 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none"
                aria-label="Log out of your student account"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full border border-slate-700 px-5 py-2 text-sm text-slate-200 transition hover:border-indigo-400 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none"
                  aria-label="Log in to NovaMind AI"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-indigo-500 px-5 py-2 text-sm text-white transition hover:bg-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none"
                  aria-label="Sign up for NovaMind AI"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
