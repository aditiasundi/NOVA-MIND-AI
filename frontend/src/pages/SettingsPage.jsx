import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export default function SettingsPage() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const saved = localStorage.getItem('novamind_theme');
    if (saved) setTheme(saved);
  }, []);

  const handleTheme = (selected) => {
    if (theme !== selected) {
      setTheme(selected);
      localStorage.setItem('novamind_theme', selected);
      toast.success(`Theme updated to ${selected} mode`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-glass backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Settings</p>
        <h1 className="mt-3 text-4xl font-semibold">Customize your NovaMind environment</h1>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Theme</p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                aria-pressed={theme === 'dark'}
                onClick={() => handleTheme('dark')}
                className={`rounded-3xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${theme === 'dark' ? 'bg-indigo-500 text-white' : 'border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
              >
                Dark
              </button>
              <button
                type="button"
                aria-pressed={theme === 'light'}
                onClick={() => handleTheme('light')}
                className={`rounded-3xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${theme === 'light' ? 'bg-indigo-500 text-white' : 'border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
              >
                Light
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-400">The theme setting can be extended into a full dark/light mode toggle for the UI.</p>
          </div>
          <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Account actions</p>
            <p className="mt-5 text-sm text-slate-300">Logout, update profile details, and manage your data in future versions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
