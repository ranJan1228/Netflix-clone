import { Link } from 'react-router-dom';
import { Play, Info, ChevronRight } from 'lucide-react';

export function MarketingHomePage() {
  return (
    <div className="min-h-screen bg-bg-base text-text-primary font-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-12 py-4 flex items-center justify-between bg-gradient-to-b from-bg-base to-transparent">
        <div className="text-accent-primary text-5xl font-display font-bold tracking-tight transform -skew-x-3 hover:skew-x-0 transition-transform duration-300 ease-out">Netflix</div>
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="px-6 py-2 bg-accent-primary hover:bg-accent-hover text-text-inverse font-semibold rounded-md transition-colors duration-fast"
          >
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-bg-base via-bg-base/80 to-bg-base z-0" />
        <div className="absolute inset-0 opacity-20 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/US-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg')] bg-cover bg-center z-0" />
        
        <div className="relative z-10 max-w-4xl text-center">
          <h1 className="text-hero font-display font-bold mb-6 text-shadow-lg">
            Unlimited movies, TV shows, and more
          </h1>
          <p className="text-h2 text-text-secondary mb-6">
            Watch anywhere. Cancel anytime.
          </p>
          <p className="text-body-lg text-text-secondary mb-8">
            Ready to watch? Enter your email to create or restart your membership.
          </p>
          <div className="flex gap-4 justify-center items-center max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-6 py-4 bg-bg-surface border border-border-subtle rounded-md text-body text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-border-strong"
            />
            <Link
              to="/signup"
              className="px-8 py-4 bg-accent-primary hover:bg-accent-hover text-text-inverse font-semibold rounded-md transition-all duration-fast flex items-center gap-2 whitespace-nowrap"
            >
              Get Started <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Feature 1: Watch on TV */}
      <section className="border-t-8 border-bg-surface py-20">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-h1 font-bold mb-6">Enjoy on your TV</h2>
            <p className="text-body-lg text-text-secondary">
              Watch on Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-accent-primary/20 to-bg-surface rounded-xl flex items-center justify-center">
              <Play className="w-24 h-24 text-accent-primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2: Download and watch offline */}
      <section className="border-t-8 border-bg-surface py-20">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="aspect-video bg-gradient-to-br from-accent-primary/20 to-bg-surface rounded-xl flex items-center justify-center">
              <Info className="w-24 h-24 text-accent-primary" />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-h1 font-bold mb-6">Download your shows to watch offline</h2>
            <p className="text-body-lg text-text-secondary">
              Save your favorites easily and always have something to watch.
            </p>
          </div>
        </div>
      </section>

      {/* Feature 3: Create profiles for kids */}
      <section className="border-t-8 border-bg-surface py-20">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-h1 font-bold mb-6">Create profiles for kids</h2>
            <p className="text-body-lg text-text-secondary">
              Send kids on adventures with their favorite characters in a space made just for them—free with your membership.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-accent-primary/20 to-bg-surface rounded-xl flex items-center justify-center">
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-16 h-16 bg-bg-surface rounded-lg border border-border-moderate" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t-8 border-bg-surface py-20">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-h1 font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'What is Netflix?', a: 'Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more.' },
              { q: 'How much does Netflix cost?', a: 'Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee.' },
              { q: 'Where can I watch?', a: 'Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web or on any internet-connected device.' },
              { q: 'What can I watch on Netflix?', a: 'Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more.' },
            ].map((faq, i) => (
              <div key={i} className="bg-bg-surface hover:bg-bg-surface-hover transition-colors duration-normal">
                <button className="w-full px-8 py-6 text-left flex items-center justify-between text-h3">
                  <span>{faq.q}</span>
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-8 border-bg-surface py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-text-tertiary mb-8">Questions? Contact us.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-small text-text-tertiary">
            {['FAQ', 'Help Center', 'Account', 'Media Center', 'Investor Relations', 'Jobs', 'Ways to Watch', 'Terms of Use', 'Privacy', 'Cookie Preferences', 'Corporate Information', 'Contact Us'].map((link) => (
              <a key={link} href="#" className="hover:underline">{link}</a>
            ))}
          </div>
          <p className="text-tiny text-text-tertiary mt-12">Netflix Clone - Portfolio Project</p>
        </div>
      </footer>
    </div>
  );
}
