import Layout from '../components/Layout';
import FeatureCard from '../components/FeatureCard';

const bullets = [
  { title: 'Secure login', detail: 'JWT authentication with password hashing and session-safe storage.' },
  { title: 'AI-powered chat', detail: 'Ask questions, get code help, exam notes, quizzes, and resume tips.' },
  { title: 'Chat history', detail: 'Search, pin, delete, and export conversations from your dashboard.' },
  { title: 'Responsive UI', detail: 'Designed for desktop and mobile with smooth motion and dark mode.' },
  { title: 'Profile settings', detail: 'Customize your basic information and see account activity.' },
  { title: 'Bookmark responses', detail: 'Save important answers for quick review later.' },
];

export default function FeaturesPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-10 shadow-glass backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.36em] text-indigo-300">Features</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Everything a student AI companion needs.</h1>
            <p className="mt-6 text-slate-300 leading-8">
              NovaMind AI combines a friendly chat experience with study-focused smart modes and backend features that make it feel like a college capstone.
            </p>
          </div>
          <ul role="list" className="grid gap-6 sm:grid-cols-2">
            {bullets.map((item) => (
              <li key={item.title}>
                <FeatureCard title={item.title} detail={item.detail} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
}
