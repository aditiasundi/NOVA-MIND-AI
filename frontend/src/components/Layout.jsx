import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Layout({ children }) {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('novamind_token'));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('novamind_token');
    localStorage.removeItem('novamind_user');
    setIsLoggedIn(false);
    navigate('/login');
  };

  const navItems = isLoggedIn
    ? [
        { label: 'Dashboard', path: '/dashboard' },
        { label: 'Chat', path: '/chat' },
        { label: 'History', path: '/history' },
        { label: 'Bookmarks', path: '/bookmarks' },
        { label: 'Profile', path: '/profile' },
        { label: 'Settings', path: '/settings' },
      ]
    : [
        { label: 'Home', path: '/' },
        { label: 'About', path: '/about' },
        { label: 'Features', path: '/features' },
      ];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-slate-900 via-slate-950 to-transparent opacity-70" />
      <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to={isLoggedIn ? '/dashboard' : '/'}
            className="rounded-lg text-lg font-semibold tracking-wide text-white outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label="NovaMind AI Home"
          >
            NovaMind AI
          </Link>
          <nav className="hidden gap-6 md:flex" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="rounded-md px-2 py-1 text-slate-300 outline-none transition hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label={item.label}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="rounded-full border border-slate-700 px-5 py-2 text-sm text-slate-200 outline-none transition hover:border-red-400 hover:text-red-300 focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label="Log out"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full border border-slate-700 px-5 py-2 text-sm text-slate-200 outline-none transition hover:border-indigo-400 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-500"
                  aria-label="Login to your account"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-indigo-500 px-5 py-2 text-sm text-white outline-none transition hover:bg-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500"
                  aria-label="Sign up for a new account"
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
