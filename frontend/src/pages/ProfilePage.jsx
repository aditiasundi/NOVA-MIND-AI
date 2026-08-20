import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { apiFetch } from '../utils/api';

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('novamind_token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    const loadProfile = async () => {
      try {
        const response = await apiFetch('/auth/profile');
        if (!response.ok) {
          toast.error(response.data.error || 'Could not load profile');
          return;
        }
        setUser(response.data);
      } catch (error) {
        toast.error('Failed to load user profile');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-glass backdrop-blur-xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            to="/dashboard"
            aria-label="Return to Dashboard"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-300 transition hover:border-indigo-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            ← Back to Dashboard
          </Link>
        </div>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.7fr]" aria-busy={loading}>
          <div>
            <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Profile</p>
            <h1 className="mt-3 text-4xl font-semibold">Your student account</h1>
            <p className="mt-4 text-slate-300 leading-8">
              Manage your profile details and review your account data. NovaMind keeps a clean record of your conversations and bookmarks.
            </p>
            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                <dt className="text-sm uppercase tracking-[0.28em] text-slate-400">Name</dt>
                {loading ? (
                  <div className="mt-3 h-6 w-32 animate-pulse rounded bg-slate-800" aria-hidden="true" />
                ) : (
                  <dd className="mt-3 text-lg text-white">{user?.name || 'N/A'}</dd>
                )}
              </div>
              <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                <dt className="text-sm uppercase tracking-[0.28em] text-slate-400">Email</dt>
                {loading ? (
                  <div className="mt-3 h-6 w-44 animate-pulse rounded bg-slate-800" aria-hidden="true" />
                ) : (
                  <dd className="mt-3 text-lg text-white">{user?.email || 'N/A'}</dd>
                )}
              </div>
              <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                <dt className="text-sm uppercase tracking-[0.28em] text-slate-400">College</dt>
                {loading ? (
                  <div className="mt-3 h-6 w-36 animate-pulse rounded bg-slate-800" aria-hidden="true" />
                ) : (
                  <dd className="mt-3 text-lg text-white">{user?.college || 'Nova University'}</dd>
                )}
              </div>
              <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                <dt className="text-sm uppercase tracking-[0.28em] text-slate-400">Semester</dt>
                {loading ? (
                  <div className="mt-3 h-6 w-24 animate-pulse rounded bg-slate-800" aria-hidden="true" />
                ) : (
                  <dd className="mt-3 text-lg text-white">{user?.semester || 'N/A'}</dd>
                )}
              </div>
            </dl>
          </div>
          <aside className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-8">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-3xl bg-indigo-500/20 text-3xl text-indigo-300 flex items-center justify-center">👩‍🎓</div>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Account created</p>
                {loading ? (
                  <div className="mt-2 h-6 w-28 animate-pulse rounded bg-slate-800" aria-hidden="true" />
                ) : (
                  <p className="mt-2 text-lg text-white">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
                )}
              </div>
            </div>
            <dl className="mt-10 space-y-5">
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <dt className="text-sm text-slate-400">Department</dt>
                {loading ? (
                  <div className="mt-3 h-5 w-36 animate-pulse rounded bg-slate-800" aria-hidden="true" />
                ) : (
                  <dd className="mt-3 text-white">{user?.department || 'Computer Science'}</dd>
                )}
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <dt className="text-sm text-slate-400">Total chats</dt>
                {loading ? (
                  <div className="mt-3 h-5 w-16 animate-pulse rounded bg-slate-800" aria-hidden="true" />
                ) : (
                  <dd className="mt-3 text-white">{user?.totalChats || 0}</dd>
                )}
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}
