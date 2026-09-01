import Layout from '../components/Layout';
import FeatureCard from '../components/FeatureCard';

export default function AboutPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-10 shadow-glass backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">About NovaMind AI</p>
              <h1 className="mt-4 text-4xl font-semibold text-white">A college hackathon project with real-world polish.</h1>
              <p className="mt-6 text-slate-300 leading-8">
                NovaMind AI is a student-first chatbot designed to support coding, exam preparation, interview readiness, and academic planning. It blends thoughtful UI, secure full-stack architecture, and AI-driven study helpers.
              </p>
            </div>
            <ul role="list" className="grid gap-4">
              <li>
                <FeatureCard title="Academic assistant" detail="Study mode prompts tailored to CS topics, interview prep, and resume feedback." />
              </li>
              <li>
                <FeatureCard title="Modern frontend" detail="Responsive React interface with Tailwind, motion, and polished cards." />
              </li>
              <li>
                <FeatureCard title="Extensible backend" detail="Express API with authentication, chat storage, and secure validation." />
              </li>
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
}
