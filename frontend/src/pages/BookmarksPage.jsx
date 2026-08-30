import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { apiFetch } from '../utils/api';

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('novamind_token');
    if (!token) {
      window.location.href = '/login';
      return;
    }
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      const response = await apiFetch('/bookmark');
      if (!response.ok) {
        toast.error(response.data.error || 'Failed to load bookmarks');
      } else {
        setBookmarks(response.data);
      }
    } catch (error) {
      toast.error('Could not load bookmarks');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Bookmarks</p>
          <h1 className="mt-3 text-4xl font-semibold">Save your best AI responses</h1>
        </div>
        <div className="grid gap-5">
          {isLoading ? (
            <div className="space-y-4" aria-busy="true" aria-label="Loading bookmarks">
              {[1, 2].map((n) => (
                <div key={n} className="animate-pulse rounded-3xl border border-slate-800/90 bg-slate-900/50 p-6 shadow-glass">
                  <div className="h-4 w-1/4 rounded bg-slate-800" />
                  <div className="mt-4 h-3 w-3/4 rounded bg-slate-800/60" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-slate-800/60" />
                </div>
              ))}
            </div>
          ) : bookmarks.length === 0 ? (
            <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-8 text-slate-400">
              <p>You have not saved any bookmarks yet. Use the chat to bookmark useful answers.</p>
              <Link
                to="/chat"
                className="mt-4 inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                Go to Chat
              </Link>
            </div>
          ) : (
            bookmarks.map((bookmark) => (
              <div key={bookmark._id} className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glass">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-indigo-300">{bookmark.chat?.title || 'Saved response'}</p>
                    <p className="mt-2 text-sm text-slate-300">{new Date(bookmark.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="rounded-full bg-slate-950/90 px-4 py-2 text-xs text-slate-200">Bookmark</span>
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-300">{bookmark.content}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
