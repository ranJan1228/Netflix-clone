import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize, Settings, SkipForward } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Content } from '@/lib/supabase';
import { getContentById, getViewingProgress, upsertViewingHistory } from '@/lib/backend';

export function WatchPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [content, setContent] = useState<Content | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  

  const loadViewingProgress = useCallback(async () => {
    if (!user || !id) return;
    const progress = await getViewingProgress(user.id, id);
    if (videoRef.current) {
      videoRef.current.currentTime = progress;
    }
  }, [user, id]);

  const loadContent = useCallback(async () => {
    if (!id) return;
    const data = await getContentById(id);
    if (data) {
      setContent(data);
      loadViewingProgress();
    }
    setLoading(false);
  }, [id, loadViewingProgress]);

  const updateViewingHistory = useCallback(async () => {
    if (!user || !id || !videoRef.current) return;
    await upsertViewingHistory(
      user.id,
      id,
      Math.floor(videoRef.current.currentTime),
      Math.floor(videoRef.current.duration || 0),
      false
    );
  }, [user, id]);

  const markAsCompleted = useCallback(async () => {
    if (!user || !id) return;
    await upsertViewingHistory(
      user.id,
      id,
      0,
      Math.floor(duration),
      true
    );
  }, [user, id, duration]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (id) {
      loadContent();
    }
  }, [id, user, navigate, loadContent]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      updateViewingHistory();
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      markAsCompleted();
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
    };
  }, [updateViewingHistory, markAsCompleted]);

  function togglePlay() {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  }

  function toggleMute() {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  }

  function handleVolumeChange(newVolume: number) {
    if (!videoRef.current) return;
    videoRef.current.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  }

  function handleSeek(newTime: number) {
    if (!videoRef.current) return;
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  }

  function toggleFullscreen() {
    if (!containerRef.current) return;

    if (!isFullscreen) {
      containerRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    setIsFullscreen(!isFullscreen);
  }

  function handleMouseMove() {
    setShowControls(true);
    
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  }

  function skipIntro() {
    if (!videoRef.current) return;
    videoRef.current.currentTime += 90; // Skip 90 seconds
  }

  function formatTime(seconds: number): string {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="text-text-primary text-h2">Loading...</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="text-text-primary text-h2">Content not found</div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-screen h-screen bg-bg-base overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={content.video_url}
        className="w-full h-full object-contain"
        onClick={togglePlay}
      />

      {/* Controls Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-transparent transition-opacity duration-fast ${
          showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-bg-base/80 to-transparent">
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate('/browse')}
              className="p-2 hover:bg-bg-surface rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-text-primary" />
            </button>
            <div>
              <h2 className="text-body font-semibold text-text-primary">
                {content.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Center Play Button (when paused) */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={togglePlay}
              className="p-8 bg-bg-surface/50 backdrop-blur-sm hover:bg-bg-surface/70 rounded-full transition-all duration-normal hover:scale-110"
            >
              <Play className="w-16 h-16 text-text-primary fill-current" />
            </button>
          </div>
        )}

        {/* Skip Intro Button */}
        {currentTime > 10 && currentTime < 100 && isPlaying && (
          <div className="absolute top-1/2 right-12">
            <button
              onClick={skipIntro}
              className="px-6 py-3 bg-bg-surface/90 hover:bg-bg-surface border border-border-moderate rounded-lg text-body font-semibold text-text-primary transition-colors"
            >
              <SkipForward className="w-5 h-5 inline mr-2" />
              Skip Intro
            </button>
          </div>
        )}

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4">
          {/* Progress Bar */}
          <div className="group">
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={(e) => handleSeek(Number(e.target.value))}
              className="w-full h-2 bg-text-tertiary/30 rounded-full appearance-none cursor-pointer group-hover:h-3 transition-all [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent-primary [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:hover:scale-125 [&::-webkit-slider-thumb]:transition-transform"
              style={{
                background: `linear-gradient(to right, #E50914 0%, #E50914 ${(currentTime / duration) * 100}%, rgba(255,255,255,0.3) ${(currentTime / duration) * 100}%, rgba(255,255,255,0.3) 100%)`
              }}
            />
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Play/Pause */}
              <button
                onClick={togglePlay}
                className="p-2 hover:bg-bg-surface rounded-full transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8 text-text-primary" />
                ) : (
                  <Play className="w-8 h-8 text-text-primary fill-current" />
                )}
              </button>

              {/* Volume */}
              <div className="flex items-center gap-2 group">
                <button
                  onClick={toggleMute}
                  className="p-2 hover:bg-bg-surface rounded-full transition-colors"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-6 h-6 text-text-primary" />
                  ) : (
                    <Volume2 className="w-6 h-6 text-text-primary" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="w-0 group-hover:w-24 transition-all duration-normal h-1 bg-text-tertiary/30 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-text-primary [&::-webkit-slider-thumb]:cursor-pointer"
                />
              </div>

              {/* Time Display */}
              <div className="text-small text-text-secondary">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Settings */}
              <button className="p-2 hover:bg-bg-surface rounded-full transition-colors">
                <Settings className="w-6 h-6 text-text-primary" />
              </button>

              {/* Fullscreen */}
              <button
                onClick={toggleFullscreen}
                className="p-2 hover:bg-bg-surface rounded-full transition-colors"
              >
                <Maximize className="w-6 h-6 text-text-primary" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
