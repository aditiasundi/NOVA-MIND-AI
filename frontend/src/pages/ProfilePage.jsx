import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { apiFetch } from '../utils/api';
import Layout from '../components/Layout';

export default function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('novamind_token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    const loadProfile = async () => {
      const response = await apiFetch('/auth/profile');
      if (!response.ok) {
        toast.error(response.data.error || 'Could not load profile');
        return;
      }
      setUser(response.data);
    };

    loadProfile();
  }, []);

  return (
    <Layout>
      <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-glass backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_0.7fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Profile</p>
              <h1 className="mt-3 text-4xl font-semibold">Your student account</h1>
              <p className="mt-4 text-slate-300 leading-8">
                Manage your profile details and review your account data. NovaMind keeps a clean record of your conversations and bookmarks.
              </p>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Name</p>
                  <p className="mt-3 text-lg text-white">{user?.name}</p>
                </div>
                <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Email</p>
                  <p className="mt-3 text-lg text-white">{user?.email}</p>
                </div>
                <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">College</p>
                  <p className="mt-3 text-lg text-white">{user?.college}</p>
                </div>
                <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Semester</p>
                  <p className="mt-3 text-lg text-white">{user?.semester}</p>
                </div>
              </div>
            </div>
            <aside className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-8">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-3xl bg-indigo-500/20 text-3xl text-indigo-300 flex items-center justify-center">👩‍🎓</div>
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Account created</p>
                  <p className="mt-2 text-lg text-white">{user ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
                </div>
              </div>
              <div className="mt-10 space-y-5">
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">Department</p>
                  <p className="mt-3 text-white">{user?.department}</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">Total chats</p>
                  <p className="mt-3 text-white">{user?.totalChats || 0}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </Layout>
  );
}
