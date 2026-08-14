import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { apiFetch } from '../utils/api';

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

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

  const handleCopy = (id, content) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    toast.success('Response copied to clipboard!');
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Bookmarks</p>
          <h1 className="mt-3 text-4xl font-semibold">Save your best AI responses</h1>
        </div>
        <div className="grid gap-5">
          {bookmarks.length === 0 && (
            <div className="flex flex-col items-start gap-4 rounded-3xl border border-slate-800/90 bg-slate-950/80 p-8 text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium text-slate-300">No bookmarks saved yet</p>
                <p className="mt-1 text-sm text-slate-400">Use the chat to bookmark useful AI responses and quick study notes.</p>
              </div>
              <Link
                to="/chat"
                className="inline-flex items-center rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                Go to Chat
              </Link>
            </div>
          )}
          {bookmarks.map((bookmark) => (
            <div key={bookmark._id} className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glass">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-indigo-300">{bookmark.chat?.title || 'Saved response'}</p>
                  <p className="mt-2 text-sm text-slate-300">{new Date(bookmark.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy(bookmark._id, bookmark.content)}
                    aria-label="Copy bookmarked response to clipboard"
                    title="Copy response"
                    className="rounded-full border border-slate-700 bg-slate-950/90 p-2 text-slate-300 transition hover:border-indigo-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    {copiedId === bookmark._id ? (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4 text-emerald-400">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4">
                        <rect x="9" y="9" width="10" height="10" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                  </button>
                  <span className="rounded-full bg-slate-950/90 px-4 py-2 text-xs text-slate-200">Bookmark</span>
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-300">{bookmark.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
