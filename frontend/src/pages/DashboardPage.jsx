import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';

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
    <Layout>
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
                <Link to="/chat" className="inline-flex rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none">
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
                <motion.div key={item.label} whileHover={{ y: -6 }} className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                  <p className="text-lg font-semibold text-white">{item.label}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
