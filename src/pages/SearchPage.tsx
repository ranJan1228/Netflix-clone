import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search as SearchIcon, ArrowLeft, Play, Plus, Check } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Content } from '@/lib/supabase';
import { getContentList, getWatchlist as getWatchlistBackend, toggleWatchlist as toggleWatchlistBackend } from '@/lib/backend';
import { toast } from 'sonner';

export function SearchPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Content[]>([]);
  const [allContent, setAllContent] = useState<Content[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  

  const loadAllContent = useCallback(async () => {
    const data = await getContentList();
    setAllContent(data);
  }, []);

  const loadWatchlist = useCallback(async () => {
    if (!user) return;
    const list = await getWatchlistBackend(user.id);
    setWatchlist(list);
  }, [user]);

  const performSearch = useCallback(async () => {
    setLoading(true);
    const searchTerm = query.toLowerCase().trim();

    const filtered = allContent.filter(item =>
      item.title.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm) ||
      item.genres?.some(g => g.toLowerCase().includes(searchTerm))
    );

    setResults(filtered);
    setLoading(false);
  }, [query, allContent]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    loadAllContent();
    loadWatchlist();
  }, [user, navigate, loadAllContent, loadWatchlist]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const t = setTimeout(() => {
      performSearch();
    }, 300);
    return () => clearTimeout(t);
  }, [query, performSearch]);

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

  return (
    <div className="min-h-screen bg-bg-canvas text-text-primary font-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-12 py-4 bg-bg-canvas/95 backdrop-blur-md border-b border-border-subtle">
        <div className="flex items-center gap-8">
          <Link to="/browse">
            <ArrowLeft className="w-6 h-6 text-text-secondary hover:text-text-primary cursor-pointer transition-colors" />
          </Link>
          <Link to="/browse" className="text-accent-primary text-3xl font-bold tracking-tight">
            NETFLIX
          </Link>
        </div>
      </nav>

      {/* Search Interface */}
      <div className="pt-24 px-12">
        {/* Search Input */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="relative">
            <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-text-tertiary" />
            <input
              type="text"
              placeholder="Search for movies, TV shows, genres..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full pl-16 pr-6 py-6 bg-bg-surface border-2 border-border-moderate focus:border-border-strong rounded-lg text-h3 text-text-primary placeholder:text-text-tertiary focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Results */}
        {query.trim() && (
          <div>
            <h2 className="text-h2 font-semibold mb-6">
              {loading ? 'Searching...' : `${results.length} Results for "${query}"`}
            </h2>

            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 pb-20">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="aspect-[2/3] rounded-lg border border-border-subtle bg-bg-surface/20 animate-pulse" />
                ))}
              </div>
            ) : results.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 pb-20">
                {results.map((item) => (
                  <SearchResultCard
                    key={item.id}
                    item={item}
                    isInWatchlist={watchlist.includes(item.id)}
                    onToggleWatchlist={toggleWatchlist}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-h3 text-text-secondary">
                  No results found for "{query}"
                </p>
                <p className="text-body text-text-tertiary mt-4">
                  Try different keywords or browse our collection
                </p>
              </div>
            )}
          </div>
        )}

        {/* Browse Genres */}
        {!query.trim() && (
          <div className="pb-20">
            <h2 className="text-h2 font-semibold mb-6">Browse by Genre</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {['Action', 'Drama', 'Comedy', 'Thriller', 'Sci-Fi', 'Horror', 'Crime', 'Fantasy'].map((genre) => (
                <button
                  key={genre}
                  onClick={() => setQuery(genre)}
                  className="aspect-video bg-bg-surface hover:bg-bg-surface-hover border border-border-subtle hover:border-border-moderate rounded-lg flex items-center justify-center text-h3 font-semibold transition-all duration-normal hover:scale-105"
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface SearchResultCardProps {
  item: Content;
  isInWatchlist: boolean;
  onToggleWatchlist: (contentId: string) => void;
}

function SearchResultCard({ item, isInWatchlist, onToggleWatchlist }: SearchResultCardProps) {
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
