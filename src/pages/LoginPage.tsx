import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signIn(email, password);
    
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
        <Link to="/" className="text-accent-primary text-4xl font-display font-bold tracking-tight transform -skew-x-3 hover:skew-x-0 transition-transform duration-300 ease-out">
          Netflix
        </Link>
      </nav>

      {/* Login Form */}
      <div className="relative z-10 flex items-center justify-center px-8 py-20">
        <div className="w-full max-w-md bg-bg-surface/90 backdrop-blur-sm px-16 py-16 rounded-lg">
          <h1 className="text-h1 font-bold mb-8">Sign In</h1>
          
          {error && (
            <div className="mb-6 px-4 py-3 bg-error/20 border border-error rounded-md text-small text-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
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
                placeholder="Password"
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
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 text-text-secondary text-body">
            <span>New to Netflix? </span>
            <Link to="/signup" className="text-text-primary hover:underline font-semibold">
              Sign up now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
