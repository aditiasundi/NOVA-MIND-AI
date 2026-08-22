import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import HeroCard from '../components/HeroCard';

const features = [
  { title: 'Smart Study Modes', description: 'Select custom templates for coding, DSA, resume help, quizzes, and notes.', icon: '🎓' },
  { title: 'AI Chat Experience', description: 'A modern chat UI with markdown support, copy actions, and code blocks.', icon: '💬' },
  { title: 'Secure Student Profile', description: 'JWT authentication, profile management, and user settings with polished card UI.', icon: '🛡️' },
  { title: 'Learning Dashboard', description: 'Track chats, bookmarks, and study progress in a thoughtful dashboard interface.', icon: '📊' },
];

export default function LandingPage() {
  return (
    <Layout>
      <section className="relative overflow-hidden pb-24 pt-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="mb-4 text-sm uppercase tracking-[0.36em] text-indigo-300">Student AI Companion</p>
              <h1 className="max-w-3xl text-5xl font-semibold text-white sm:text-6xl">
                NovaMind AI — Your Intelligent Student Companion
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Boost learning, solve coding problems, prepare for exams, and refine your resume with a polished AI assistant built for college projects.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Start Learning
                </Link>
                <Link
                  to="/features"
                  className="inline-flex items-center justify-center rounded-full border border-slate-700 px-7 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Explore Features
                </Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative">
              <div className="absolute -right-16 -top-10 h-52 w-52 rounded-full bg-indigo-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-glass">
                <div className="space-y-6">
                  <div className="rounded-3xl bg-slate-950/80 p-6 shadow-inner">
                    <div className="flex items-center justify-between gap-3 text-slate-300">
                      <span className="text-sm uppercase tracking-[0.24em] text-indigo-400">Study Mode</span>
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200">Active</span>
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold text-white">Algorithm quiz ready?</h2>
                    <p className="mt-3 text-sm leading-6 text-slate-400">Ask NovaMind any DSA problem, generate MCQs, or practice viva questions instantly.</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {features.map((item) => (
                      <div key={item.title} className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-5">
                        <div className="mb-4 text-3xl">{item.icon}</div>
                        <h3 className="font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 lg:grid-cols-4">
          <HeroCard title="Smart study modes" description="Choose from coding, DSA, resume, quiz, viva, and notes workflows." icon="🧠" />
          <HeroCard title="Track your progress" description="Chat history and bookmarks help you review what matters most." icon="📚" />
          <HeroCard title="Modern interface" description="Glassmorphism, motion, and responsive layout for a premium hackathon project." icon="✨" />
          <HeroCard title="Secure access" description="JWT authentication, bcrypt password hashing, and safe API practices." icon="🔒" />
        </div>
      </section>
    </Layout>
  );
}
