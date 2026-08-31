import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const modes = [
  { label: 'Study Mode', description: 'Review concepts, exams, and theory.' },
  { label: 'Coding Assistant', description: 'Debug code and explain programming patterns.' },
  { label: 'DSA Helper', description: 'Practice algorithms and complexity.' },
  { label: 'Resume Reviewer', description: 'Improve your resume content and format.' },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('novamind_user');
    if (!stored) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(stored));
  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 xl:grid-cols-[1.4fr_0.95fr]">
          <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-glass backdrop-blur-xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Student space</p>
                <h1 className="mt-3 text-4xl font-semibold">Hello, {user?.name || 'Learner'}</h1>
                <p className="mt-4 max-w-2xl text-slate-300">
                  Continue your study session with smart AI prompts, track conversations, and access your personal CS assistant.
                </p>
              </div>
              <Link
                to="/chat"
                className="inline-flex rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                Start a new chat
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Total chats</p>
                <p className="mt-4 text-4xl font-semibold text-white">{user?.totalChats || 0}</p>
              </div>
              <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Bookmarks</p>
                <p className="mt-4 text-4xl font-semibold text-white">{user?.bookmarks || 0}</p>
              </div>
            </div>
          </section>
          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glass backdrop-blur-xl">
            <div>
              <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Current profile</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Student details</h2>
            </div>
            <dl className="grid gap-4">
              <div className="rounded-3xl bg-slate-950/90 p-5">
                <dt className="text-sm text-slate-400">Email</dt>
                <dd className="mt-2 text-white">{user?.email}</dd>
              </div>
              <div className="rounded-3xl bg-slate-950/90 p-5">
                <dt className="text-sm text-slate-400">College</dt>
                <dd className="mt-2 text-white">{user?.college || 'Nova University'}</dd>
              </div>
              <div className="rounded-3xl bg-slate-950/90 p-5">
                <dt className="text-sm text-slate-400">Department</dt>
                <dd className="mt-2 text-white">{user?.department || 'Computer Science'}</dd>
              </div>
            </dl>
          </aside>
        </div>
        <section className="mt-10 rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-glass backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">AI modes</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Choose a smart mode</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {modes.map((item) => (
              <motion.div key={item.label} whileHover={{ y: -6 }}>
                <Link
                  to={`/chat?mode=${encodeURIComponent(item.label)}`}
                  className="group block rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6 transition hover:border-indigo-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  aria-label={`Start chat in ${item.label} mode`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors">{item.label}</p>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 transition-colors" aria-hidden="true">
                      <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
