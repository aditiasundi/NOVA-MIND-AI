import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-24">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.32em] text-indigo-300">404 Error</p>
        <h1 className="mt-6 text-6xl font-semibold text-white">Page Not Found</h1>
        <p className="mt-4 text-slate-400">The route you requested doesn’t exist yet. Return to the dashboard to keep studying.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
}
