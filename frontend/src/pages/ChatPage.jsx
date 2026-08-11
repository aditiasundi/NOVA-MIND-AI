import { useEffect, useState, useRef } from 'react';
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
  const [copiedIndex, setCopiedIndex] = useState(null);
  const textareaRef = useRef(null);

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
            <div className="space-y-3">
              {modes.map((item) => (
                <button
                  key={item}
                  onClick={() => setMode(item)}
                  className={`w-full rounded-3xl border px-5 py-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    mode === item
                      ? 'border-indigo-500 bg-indigo-500/10 text-white'
                      : 'border-slate-800 bg-slate-950/80 text-slate-300 hover:border-indigo-500/50 hover:bg-slate-900'
                  }`}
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
                <motion.div key={index} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className={`relative rounded-3xl p-6 ${message.role === 'assistant' ? 'bg-slate-950/90 border border-indigo-500/20' : 'bg-slate-900/80 border border-slate-800/80'}`}>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{message.role === 'assistant' ? 'NovaMind' : 'You'}</p>
                    {message.role === 'assistant' && (
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(message.content);
                          setCopiedIndex(index);
                          setTimeout(() => setCopiedIndex(null), 2000);
                          toast.success('Response copied to clipboard!');
                        }}
                        className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-slate-800/80 focus-visible:ring-2 focus-visible:ring-indigo-500 transition"
                        aria-label="Copy response to clipboard"
                        title="Copy response"
                      >
                        {copiedIndex === index ? (
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-green-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                            <rect x="9" y="9" width="10" height="10" rx="2" ry="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                          </svg>
                        )}
                      </button>
                    )}
                  </div>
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
              <div className="relative">
                <label htmlFor="chat-prompt" className="sr-only">
                  Type your question or problem description
                </label>
                <textarea
                  id="chat-prompt"
                  ref={textareaRef}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value.slice(0, 1000))}
                  rows={4}
                  maxLength={1000}
                  placeholder="Type your question or problem description..."
                  className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-sm text-white outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/50"
                />
                <div className="absolute bottom-3 right-4 text-[10px] uppercase tracking-wider text-slate-500/80 select-none">
                  {prompt.length}/1000
                </div>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm text-slate-400">
                  Need ideas? Try{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setPrompt('Create a quick DSA quiz on binary search.');
                      textareaRef.current?.focus();
                    }}
                    className="text-indigo-400 hover:text-indigo-300 underline focus-visible:ring-1 focus-visible:ring-indigo-500 rounded px-1 transition text-left"
                  >
                    'Create a quick DSA quiz on binary search.'
                  </button>
                </span>
                <button
                  type="submit"
                  disabled={loading || !prompt.trim()}
                  className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    loading || !prompt.trim()
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
                      : 'bg-indigo-500 hover:bg-indigo-400'
                  }`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Thinking...
                    </>
                  ) : (
                    'Send to NovaMind'
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
