import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    const { error } = await signUp(email, password, fullName);
    
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      navigate('/browse');
    }
  }

  return (
    <div className="min-h-screen bg-bg-base relative">
      {/* Background */}
      <div className="absolute inset-0 opacity-50 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/US-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-base/90 via-bg-base/80 to-bg-base" />

      {/* Navigation */}
      <nav className="relative z-10 px-12 py-6">
        <Link to="/" className="text-accent-primary text-4xl font-bold tracking-tight">
          NETFLIX
        </Link>
      </nav>

      {/* Sign Up Form */}
      <div className="relative z-10 flex items-center justify-center px-8 py-20">
        <div className="w-full max-w-md bg-bg-surface/90 backdrop-blur-sm px-16 py-16 rounded-lg">
          <h1 className="text-h1 font-bold mb-8">Sign Up</h1>
          
          {error && (
            <div className="mb-6 px-4 py-3 bg-error/20 border border-error rounded-md text-small text-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full px-6 py-4 bg-bg-canvas border border-border-subtle rounded-md text-body text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-border-strong"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-6 py-4 bg-bg-canvas border border-border-subtle rounded-md text-body text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-border-strong"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-6 py-4 bg-bg-canvas border border-border-subtle rounded-md text-body text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-border-strong"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-4 bg-accent-primary hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-text-inverse font-semibold rounded-md transition-colors duration-fast"
            >
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <div className="mt-8 text-text-secondary text-body">
            <span>Already have an account? </span>
            <Link to="/login" className="text-text-primary hover:underline font-semibold">
              Sign in now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
