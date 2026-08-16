import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import AuthCard from '../components/AuthCard';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', college: '', department: '', semester: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.error || 'Registration failed');
      } else {
        localStorage.setItem('novamind_token', data.token);
        localStorage.setItem('novamind_user', JSON.stringify(data.user));
        toast.success('Account created successfully');
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error('Could not connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 py-16">
      <div className="mx-auto px-6">
        <AuthCard title="Create account">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label htmlFor="reg-name" className="block text-sm text-slate-300">
                Full Name <span className="text-red-400">*</span>
                <input
                  id="reg-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-400"
                />
              </label>
              <label htmlFor="reg-email" className="block text-sm text-slate-300">
                Email address <span className="text-red-400">*</span>
                <input
                  id="reg-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-400"
                />
              </label>
            </div>
            <label htmlFor="reg-password" className="block text-sm text-slate-300">
              Password <span className="text-red-400">*</span>
              <input
                id="reg-password"
                name="password"
                type="password"
                required
                value={form.password}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-400"
              />
            </label>
            <div className="grid gap-5 sm:grid-cols-3">
              <label htmlFor="reg-college" className="block text-sm text-slate-300">
                College
                <input
                  id="reg-college"
                  name="college"
                  type="text"
                  value={form.college}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-400"
                />
              </label>
              <label htmlFor="reg-department" className="block text-sm text-slate-300">
                Department
                <input
                  id="reg-department"
                  name="department"
                  type="text"
                  value={form.department}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-400"
                />
              </label>
              <label htmlFor="reg-semester" className="block text-sm text-slate-300">
                Semester
                <input
                  id="reg-semester"
                  name="semester"
                  type="text"
                  value={form.semester}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-400"
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <svg className="mr-2 h-4 w-4 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>
          <p className="text-center text-sm text-slate-400">
            Already a member?{' '}
            <Link to="/login" className="text-indigo-300 hover:text-indigo-200">
              Login here
            </Link>
          </p>
        </AuthCard>
      </div>
    </div>
  );
}
