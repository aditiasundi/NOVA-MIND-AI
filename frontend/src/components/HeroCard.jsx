import { motion } from 'framer-motion';

export default function HeroCard({ title, description, icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-glass transition hover:-translate-y-1 hover:border-indigo-500/40"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-800 text-indigo-400 shadow-inner" aria-hidden="true">
        {icon}
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
    </motion.div>
  );
}
