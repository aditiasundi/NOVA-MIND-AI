import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { apiFetch } from '../utils/api';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState('');
  const [confirmingId, setConfirmingId] = useState(null);

  useEffect(() => {
    let timer;
    if (confirmingId) {
      timer = setTimeout(() => {
        setConfirmingId(null);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [confirmingId]);

  useEffect(() => {
    const token = localStorage.getItem('novamind_token');
    if (!token) {
      window.location.href = '/login';
      return;
    }
    fetchHistory(token);
  }, []);

  const fetchHistory = async (token) => {
    try {
      const response = await apiFetch('/chat/history');
      if (!response.ok) {
        toast.error(response.data.error || 'Failed to load history');
      } else {
        setHistory(response.data);
      }
    } catch (error) {
      toast.error('Could not load chat history');
    }
  };

  const deleteChat = async (chatId) => {
    try {
      const response = await apiFetch(`/chat/${chatId}`, { method: 'DELETE' });
      if (!response.ok) {
        toast.error(response.data.error || 'Cannot delete chat');
        return;
      }
      setHistory((prev) => prev.filter((item) => item._id !== chatId));
      toast.success('Chat deleted');
    } catch (error) {
      toast.error('Could not delete chat');
    }
  };

  const filtered = history.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Chat history</p>
            <h1 className="mt-3 text-4xl font-semibold">Review your previous sessions</h1>
          </div>
          <div className="flex w-full max-w-sm items-center gap-3 rounded-full border border-slate-800 bg-slate-900/80 px-4 py-3 focus-within:ring-2 focus-within:ring-indigo-500/50 transition">
            <label htmlFor="search-chats" className="sr-only">Search chats by title</label>
            <input
              id="search-chats"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chats"
              className="w-full bg-transparent text-sm text-white outline-none"
            />
          </div>
        </div>
        <div className="grid gap-5">
          {filtered.length === 0 && (
            <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-8 text-slate-400">
              No conversations match your search yet.
            </div>
          )}
          {filtered.map((chat) => (
            <div key={chat._id} className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glass">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-indigo-300">{chat.mode}</p>
                  <h2 className="mt-3 text-xl font-semibold text-white">{chat.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  {confirmingId === chat._id ? (
                    <>
                      <button
                        onClick={() => {
                          setConfirmingId(null);
                          deleteChat(chat._id);
                        }}
                        className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500 focus-visible:ring-2 focus-visible:ring-red-500"
                        aria-label={`Confirm deleting chat ${chat.title}`}
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => setConfirmingId(null)}
                        className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 transition hover:border-slate-600 hover:text-white focus-visible:ring-2 focus-visible:ring-slate-500"
                        aria-label="Cancel delete"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setConfirmingId(chat._id)}
                      className="rounded-full border border-red-500/30 px-4 py-2 text-sm text-red-300 transition hover:bg-red-500/10 focus-visible:ring-2 focus-visible:ring-red-500"
                      aria-label={`Delete chat ${chat.title}`}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-400">{chat.messages.at(-1)?.content.slice(0, 170)}...</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
