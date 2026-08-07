import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { toast } from 'react-toastify';
import { apiFetch } from '../utils/api';

const modes = ['Study Mode', 'Coding Assistant', 'DSA Helper', 'Resume Reviewer', 'Quiz Generator', 'Notes Generator', 'Assignment Helper', 'Viva Preparation'];

export default function ChatPage() {
  const [mode, setMode] = useState('Study Mode');
  const [prompt, setPrompt] = useState('Explain the difference between stack and queue in data structures.');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('novamind_user')) || null;
    if (!stored) {
      window.location.href = '/login';
    }
  }, []);

  const submitChat = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }
    setLoading(true);
    try {
      const response = await apiFetch('/chat', {
        method: 'POST',
        body: JSON.stringify({ prompt, mode }),
      });
      const data = response.data;
      if (!response.ok) {
        toast.error(data.error || 'Chat failed');
      } else {
        setMessages((prev) => [
          ...prev,
          { role: 'user', content: prompt },
          { role: 'assistant', content: data.chat.messages.at(-1).content },
        ]);
        setPrompt('');
      }
    } catch (error) {
      toast.error('Could not connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glass backdrop-blur-xl">
            <div>
              <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Chat sidebar</p>
              <h2 className="mt-3 text-3xl font-semibold">NovaMind modes</h2>
            </div>
            <div className="space-y-3" role="tablist" aria-label="NovaMind study modes">
              {modes.map((item) => (
                <button
                  key={item}
                  onClick={() => setMode(item)}
                  role="tab"
                  aria-selected={mode === item}
                  className={`w-full rounded-3xl border px-5 py-4 text-left transition focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus:outline-none ${mode === item ? 'border-indigo-500 bg-indigo-500/10 text-white' : 'border-slate-800 bg-slate-950/80 text-slate-300 hover:border-indigo-500/50 hover:bg-slate-900'}`}
                >
                  <p className="font-semibold">{item}</p>
                  <p className="mt-1 text-sm text-slate-400">{item === 'Study Mode' ? 'General academic help' : 'Focus on ' + item.toLowerCase()}</p>
                </button>
              ))}
            </div>
          </aside>
          <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glass backdrop-blur-xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Chat window</p>
                <h2 className="mt-3 text-3xl font-semibold">Ask NovaMind anything</h2>
              </div>
              <div className="rounded-full bg-slate-950/90 px-4 py-2 text-sm text-slate-300">Mode: {mode}</div>
            </div>
            <div className="mt-8 space-y-5">
              {messages.length === 0 && (
                <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-8 text-slate-400">
                  <p className="text-sm">Your chat with NovaMind will appear here. Try a prompt about programming, CS theory, or exam preparation.</p>
                </div>
              )}
              {messages.map((message, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className={`rounded-3xl p-6 ${message.role === 'assistant' ? 'bg-slate-950/90 border border-indigo-500/20' : 'bg-slate-900/80 border border-slate-800/80'}`}>
                  <p className="mb-4 text-xs uppercase tracking-[0.3em] text-slate-400">{message.role === 'assistant' ? 'NovaMind' : 'You'}</p>
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
                    code({ className, children }) {
                      return (
                        <SyntaxHighlighter style={dracula} language={className?.replace('language-', '') || 'text'} PreTag="div">
                          {String(children).replace(/\n$/, '')}
                        </SyntaxHighlighter>
                      );
                    },
                  }}>
                    {message.content}
                  </ReactMarkdown>
                </motion.div>
              ))}
            </div>
            <form onSubmit={submitChat} className="mt-8 space-y-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                placeholder="Type your question or problem description..."
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-sm text-white outline-none transition focus:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm text-slate-400">Need ideas? Try 'Create a quick DSA quiz on binary search.'</span>
                <button type="submit" className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus:outline-none">
                  {loading ? 'Thinking...' : 'Send to NovaMind'}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
