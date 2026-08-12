import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { apiFetch } from '../utils/api';
import Layout from '../components/Layout';

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('novamind_token');
    if (!token) {
      window.location.href = '/login';
      return;
    }
    fetchBookmarks(token);
  }, []);

  const fetchBookmarks = async (token) => {
    try {
      const response = await apiFetch('/bookmark');
      if (!response.ok) {
        toast.error(response.data.error || 'Failed to load bookmarks');
      } else {
        setBookmarks(response.data);
      }
    } catch (error) {
      toast.error('Could not load bookmarks');
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Bookmarks</p>
            <h1 className="mt-3 text-4xl font-semibold">Save your best AI responses</h1>
          </div>
          <div className="grid gap-5">
            {bookmarks.length === 0 && (
              <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-8 text-slate-400">
                You have not saved any bookmarks yet. Use the chat to bookmark useful answers.
              </div>
            )}
            {bookmarks.map((bookmark) => (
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
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
