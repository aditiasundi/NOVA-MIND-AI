import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Features', path: '/features' },
  { label: 'Dashboard', path: '/dashboard' },
];

export default function Layout({ children }) {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-slate-900 via-slate-950 to-transparent opacity-70" />
      <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            aria-label="NovaMind AI Home"
            className="rounded-lg text-lg font-semibold tracking-wide text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            NovaMind AI
          </Link>
          <nav className="hidden gap-6 md:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="rounded-md text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 px-1 py-0.5"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-full border border-slate-700 px-5 py-2 text-sm text-slate-200 transition hover:border-indigo-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-indigo-500 px-5 py-2 text-sm text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
