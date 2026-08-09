import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Features', path: '/features' },
  { label: 'Dashboard', path: '/dashboard' },
];

export default function Layout({ children }) {
  const navigate = useNavigate();
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    setHasToken(!!localStorage.getItem('novamind_token'));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('novamind_token');
    localStorage.removeItem('novamind_user');
    setHasToken(false);
    toast.success('Logged out successfully');
    navigate('/');
  };

  const visibleNavItems = hasToken
    ? navItems
    : navItems.filter((item) => item.path !== '/dashboard');

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-slate-900 via-slate-950 to-transparent opacity-70" />
      <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="text-lg font-semibold tracking-wide text-white focus-visible:ring-2 focus-visible:ring-indigo-500 rounded outline-none"
            aria-label="NovaMind AI Home"
          >
            NovaMind AI
          </Link>
          <nav className="hidden gap-6 md:flex">
            {visibleNavItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-slate-300 transition hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md px-2 py-1 outline-none"
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {hasToken ? (
              <button
                onClick={handleLogout}
                className="rounded-full border border-slate-700 px-5 py-2 text-sm text-slate-200 transition hover:border-red-400 hover:text-white focus-visible:ring-2 focus-visible:ring-red-500 outline-none"
                aria-label="Log out of your account"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full border border-slate-700 px-5 py-2 text-sm text-slate-200 transition hover:border-indigo-400 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-500 outline-none"
                  aria-label="Log in to your account"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-indigo-500 px-5 py-2 text-sm text-white transition hover:bg-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500 outline-none"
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
