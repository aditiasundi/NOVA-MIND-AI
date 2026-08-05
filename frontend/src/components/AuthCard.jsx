export default function AuthCard({ title, children }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-glass backdrop-blur-xl">
      <h1 className="text-3xl font-semibold text-white">{title}</h1>
      <p className="mt-3 text-sm text-slate-400">Sign in to your student AI dashboard and continue learning.</p>
      <div className="mt-8 space-y-6">{children}</div>
    </div>
  );
}
