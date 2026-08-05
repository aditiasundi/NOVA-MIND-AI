export default function FeatureCard({ title, detail }) {
  return (
    <div className="rounded-3xl border border-slate-800/90 bg-slate-950/90 p-6 shadow-glass">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{detail}</p>
    </div>
  );
}
