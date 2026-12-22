import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (isRegister) {
        await register(form.name, form.email, form.password);
      } else {
        await login(form.email, form.password);
      }
      navigate('/dashboard');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-intro">
        <p className="eyebrow">MERN stack portfolio project</p>
        <h1>Your job search, organised in one place.</h1>
        <p>
          Track applications from wishlist to offer, remember follow-up dates,
          and see your progress on a simple dashboard.
        </p>
        <ul className="feature-list">
          <li>Secure register and login with JWT</li>
          <li>Search, filter, and sort applications</li>
          <li>Dashboard statistics and upcoming follow-ups</li>
        </ul>
      </section>

      <form className="panel auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">{isRegister ? 'Create account' : 'Welcome back'}</p>
        <h2>{isRegister ? 'Start tracking your applications' : 'Login to your tracker'}</h2>

        {error ? <p className="alert alert-error">{error}</p> : null}

        {isRegister ? (
          <label>
            Full name
            <input name="name" value={form.name} onChange={updateField} placeholder="Your name" required />
          </label>
        ) : null}

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            placeholder="Minimum 6 characters"
            minLength="6"
            required
          />
        </label>

        <button className="button button-full" type="submit" disabled={submitting}>
          {submitting ? 'Please wait...' : isRegister ? 'Create account' : 'Login'}
        </button>

        <p className="auth-switch">
          {isRegister ? 'Already have an account?' : 'New to Job Tracker?'}{' '}
          <Link to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Login' : 'Create an account'}
          </Link>
        </p>
      </form>
    </main>
  );
}
