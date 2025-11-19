import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Bell, ChevronDown, Play, Info, Plus, Check } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Content } from '@/lib/supabase';
import { getContentList, getWatchlist as getWatchlistBackend, toggleWatchlist as toggleWatchlistBackend } from '@/lib/backend';
import { toast } from 'sonner';

export function BrowsePage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [content, setContent] = useState<Content[]>([]);
  const [featured, setFeatured] = useState<Content | null>(null);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  

  const loadContent = useCallback(async () => {
    const data = await getContentList();
    setContent(data);
    setFeatured(data[0] || null);
    setLoading(false);
  }, []);

  const loadWatchlist = useCallback(async () => {
    if (!user) return;
    const list = await getWatchlistBackend(user.id);
    setWatchlist(list);
  }, [user]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    loadContent();
    loadWatchlist();

    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [user, navigate, loadContent, loadWatchlist]);

  async function toggleWatchlist(contentId: string) {
    if (!user) return;
    const isInWatchlist = watchlist.includes(contentId);
    const added = await toggleWatchlistBackend(user.id, contentId, isInWatchlist);
    setWatchlist(added ? [...watchlist, contentId] : watchlist.filter(id => id !== contentId));
    if (added) {
      toast.success('Added to watchlist');
    } else {
      toast.info('Removed from watchlist');
    }
  }

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  const movies = content.filter(c => c.type === 'movie');
  const series = content.filter(c => c.type === 'series');
  const trending = content.slice(0, 8);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-canvas text-text-primary font-primary">
        <nav className="fixed top-0 left-0 right-0 z-50 px-12 py-4 bg-gradient-to-b from-bg-base to-transparent" />
        <section className="relative h-[600px] mb-8 animate-pulse">
          <div className="absolute inset-0 bg-bg-surface/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-base via-bg-base/70 to-transparent" />
          <div className="relative h-full flex items-center px-12 max-w-2xl">
            <div className="space-y-4">
              <div className="h-12 w-3/4 bg-bg-surface/40 rounded" />
              <div className="h-20 w-full bg-bg-surface/30 rounded" />
              <div className="flex gap-4">
                <div className="h-10 w-28 bg-bg-surface/40 rounded" />
                <div className="h-10 w-28 bg-bg-surface/40 rounded" />
              </div>
            </div>
          </div>
        </section>
        <div className="px-12 space-y-6">
          <div className="h-8 w-48 bg-bg-surface/30 rounded" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="aspect-[2/3] rounded-lg border border-border-subtle bg-bg-surface/20 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-canvas text-text-primary font-primary">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-12 py-4 flex items-center justify-between transition-all duration-normal ${
          scrolled ? 'bg-bg-canvas/95 backdrop-blur-md border-b border-border-subtle' : 'bg-gradient-to-b from-bg-base to-transparent'
        }`}
      >
        <div className="flex items-center gap-12">
          <Link to="/browse" className="text-accent-primary text-4xl font-display font-bold tracking-tight transform -skew-x-3 hover:skew-x-0 transition-transform duration-300 ease-out">
            Netflix
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/browse" className="text-body font-medium hover:text-text-primary transition-colors">
              Home
            </Link>
            <Link to="/search" className="text-text-secondary hover:text-text-primary transition-colors">
              Search
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/search">
            <Search className="w-5 h-5 text-text-secondary hover:text-text-primary cursor-pointer transition-colors" />
          </Link>
          <Bell className="w-5 h-5 text-text-secondary hover:text-text-primary cursor-pointer transition-colors" />
          <div className="relative group">
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src={`https://ui-avatars.com/api/?name=${user?.email}&background=E50914&color=fff`}
                alt="Profile"
                className="w-8 h-8 rounded"
              />
              <ChevronDown className="w-4 h-4 text-text-secondary group-hover:rotate-180 transition-transform" />
            </div>
            <div className="absolute right-0 top-12 w-48 bg-bg-surface border border-border-subtle rounded-md shadow-modal opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-normal">
              <button
                onClick={handleSignOut}
                className="w-full px-4 py-3 text-left text-small hover:bg-bg-surface-hover transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Billboard */}
      {featured && (
        <section className="relative h-[600px] mb-8">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${featured.backdrop_url})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-base via-bg-base/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-canvas via-transparent to-transparent" />

          <div className="relative h-full flex items-center px-12 max-w-2xl">
            <div>
              <h1 className="text-hero font-display font-bold mb-4 text-shadow-lg">{featured.title}</h1>
              <p className="text-body-lg text-text-secondary mb-6 line-clamp-3">
                {featured.description}
              </p>
              <div className="flex items-center gap-3 mb-6 text-small text-text-tertiary">
                <span>{featured.release_year}</span>
                <span>•</span>
                <span>{featured.rating}</span>
                <span>•</span>
                <span>{featured.duration_minutes} min</span>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to={`/watch/${featured.id}`}
                  className="px-8 py-3 bg-text-primary hover:bg-text-primary/80 text-bg-base font-semibold rounded-md transition-colors duration-fast flex items-center gap-2"
                >
                  <Play className="w-5 h-5 fill-current" />
                  Play
                </Link>
                <Link
                  to={`/title/${featured.id}`}
                  className="px-8 py-3 bg-text-secondary/30 hover:bg-text-secondary/50 text-text-primary font-semibold rounded-md transition-colors duration-fast flex items-center gap-2"
                >
                  <Info className="w-5 h-5" />
                  More Info
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Content Rows */}
      <div className="px-12 space-y-12 pb-20">
        {/* Trending Now */}
        <ContentRow
          title="Trending Now"
          items={trending}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
        />

        {/* Movies */}
        <ContentRow
          title="Movies"
          items={movies}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
        />

        {/* TV Series */}
        <ContentRow
          title="TV Series"
          items={series}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
        />
      </div>
    </div>
  );
}

interface ContentRowProps {
  title: string;
  items: Content[];
  watchlist: string[];
  onToggleWatchlist: (contentId: string) => void;
}

function ContentRow({ title, items, watchlist, onToggleWatchlist }: ContentRowProps) {
  return (
    <div>
      <h2 className="text-h2 font-semibold mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {items.map((item) => (
          <ContentCard
            key={item.id}
            item={item}
            isInWatchlist={watchlist.includes(item.id)}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>
    </div>
  );
}

interface ContentCardProps {
  item: Content;
  isInWatchlist: boolean;
  onToggleWatchlist: (contentId: string) => void;
}

function ContentCard({ item, isInWatchlist, onToggleWatchlist }: ContentCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/title/${item.id}`}>
        <div className="relative aspect-[2/3] rounded-lg overflow-hidden border border-border-subtle transition-all duration-normal group-hover:scale-105 group-hover:shadow-card-hover group-hover:border-border-moderate group-hover:-translate-y-2">
          <img
            src={item.thumbnail_url}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
        </div>
      </Link>

      {isHovered && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-bg-base to-transparent z-10">
          <h3 className="text-h3 font-semibold mb-2 line-clamp-1">{item.title}</h3>
          <div className="flex items-center gap-2 text-tiny text-text-tertiary mb-3">
            <span>{item.release_year}</span>
            <span>•</span>
            <span>{item.rating}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to={`/watch/${item.id}`}
              className="flex-1 py-2 bg-text-primary hover:bg-text-primary/80 text-bg-base text-small font-semibold rounded flex items-center justify-center gap-1 transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              Play
            </Link>
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleWatchlist(item.id);
              }}
              className="p-2 bg-bg-surface hover:bg-bg-surface-hover rounded border border-border-moderate transition-colors"
            >
              {isInWatchlist ? (
                <Check className="w-4 h-4 text-text-primary" />
              ) : (
                <Plus className="w-4 h-4 text-text-primary" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
