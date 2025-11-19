import { useEffect, useState, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Plus, Check, ThumbsUp } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Content } from '@/lib/supabase';
import { getContentById, getSimilar, getWatchlist as getWatchlistBackend, toggleWatchlist as toggleWatchlistBackend } from '@/lib/backend';
import { toast } from 'sonner';

export function TitleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [content, setContent] = useState<Content | null>(null);
  const [similar, setSimilar] = useState<Content[]>([]);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);

  

  const loadContent = useCallback(async () => {
    if (!id) return;
    const data = await getContentById(id);
    if (!data) {
      toast.error('Failed to load title');
      setLoading(false);
      return;
    }
    setContent(data);
    loadSimilar(data);
    setLoading(false);
  }, [id]);

  async function loadSimilar(currentContent: Content) {
    const data = await getSimilar(currentContent);
    setSimilar(data);
  }

  const checkWatchlist = useCallback(async () => {
    if (!user || !id) return;
    const list = await getWatchlistBackend(user.id);
    setIsInWatchlist(list.includes(id));
  }, [user, id]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (id) {
      loadContent();
      checkWatchlist();
    }
  }, [id, user, navigate, loadContent, checkWatchlist]);

  async function toggleWatchlist() {
    if (!user || !id) return;
    const added = await toggleWatchlistBackend(user.id, id, isInWatchlist);
    setIsInWatchlist(added);
    if (added) {
      toast.success('Added to watchlist');
    } else {
      toast.info('Removed from watchlist');
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-canvas text-text-primary font-primary">
        <section className="relative h-[500px] animate-pulse">
          <div className="absolute inset-0 bg-bg-surface/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-base via-bg-base/60 to-transparent" />
        </section>
        <div className="relative -mt-40 px-12 pb-20">
          <div className="max-w-5xl space-y-4">
            <div className="h-12 w-2/3 bg-bg-surface/40 rounded" />
            <div className="h-6 w-1/2 bg-bg-surface/30 rounded" />
            <div className="h-24 w-full bg-bg-surface/20 rounded" />
            <div className="flex gap-3">
              <div className="h-10 w-28 bg-bg-surface/40 rounded" />
              <div className="h-10 w-28 bg-bg-surface/40 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-bg-canvas flex items-center justify-center">
        <div className="text-text-primary text-h2">Content not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-canvas text-text-primary font-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-12 py-4 bg-gradient-to-b from-bg-base to-transparent">
        <Link to="/browse">
          <ArrowLeft className="w-6 h-6 text-text-secondary hover:text-text-primary cursor-pointer transition-colors" />
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[500px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${content.backdrop_url})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-base via-bg-base/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-canvas via-transparent to-transparent" />
      </section>

      {/* Content Details */}
      <div className="relative -mt-40 px-12 pb-20">
        <div className="max-w-5xl">
          <h1 className="text-hero font-display font-bold mb-4">{content.title}</h1>

          <div className="flex items-center gap-4 mb-8">
            <Link
              to={`/watch/${content.id}`}
              className="px-10 py-4 bg-text-primary hover:bg-text-primary/80 text-bg-base text-body font-bold rounded-md transition-colors duration-fast flex items-center gap-3"
            >
              <Play className="w-6 h-6 fill-current" />
              Play
            </Link>
            <button
              onClick={toggleWatchlist}
              className="p-4 bg-bg-surface hover:bg-bg-surface-hover text-text-primary rounded-full border border-border-moderate transition-colors duration-fast"
            >
              {isInWatchlist ? (
                <Check className="w-6 h-6" />
              ) : (
                <Plus className="w-6 h-6" />
              )}
            </button>
            <button className="p-4 bg-bg-surface hover:bg-bg-surface-hover text-text-primary rounded-full border border-border-moderate transition-colors duration-fast">
              <ThumbsUp className="w-6 h-6" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-4 text-body-lg">
                <span className="text-success font-semibold">
                  {Math.floor(Math.random() * 30 + 70)}% Match
                </span>
                <span>{content.release_year}</span>
                <span className="px-2 py-1 border border-border-moderate text-small">
                  {content.rating}
                </span>
                <span>{content.duration_minutes} min</span>
              </div>

              <p className="text-body-lg text-text-secondary leading-relaxed">
                {content.description}
              </p>
            </div>

            <div className="space-y-6 text-small">
              <div>
                <span className="text-text-tertiary">Genres: </span>
                <span className="text-text-secondary">
                  {content.genres?.join(', ')}
                </span>
              </div>
              <div>
                <span className="text-text-tertiary">Type: </span>
                <span className="text-text-secondary">
                  {content.type === 'movie' ? 'Movie' : 'TV Series'}
                </span>
              </div>
            </div>
          </div>

          {/* Similar Titles */}
          {similar.length > 0 && (
            <div className="mt-20">
              <h2 className="text-h2 font-semibold mb-6">More Like This</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {similar.map((item) => (
                  <Link
                    key={item.id}
                    to={`/title/${item.id}`}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[2/3] rounded-lg overflow-hidden border border-border-subtle transition-all duration-normal group-hover:scale-105 group-hover:shadow-card-hover group-hover:border-border-moderate">
                      <img
                        src={item.thumbnail_url}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-small font-semibold mt-3 line-clamp-1">
                      {item.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
