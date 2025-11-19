import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Type definitions
export interface Content {
  id: string;
  title: string;
  description: string;
  type: 'movie' | 'series';
  genres: string[];
  release_year: number;
  duration_minutes: number;
  thumbnail_url: string;
  backdrop_url: string;
  video_url: string;
  rating: string;
  created_at: string;
}

export interface UserProfile {
  id: string;
  full_name: string;
  avatar_url: string;
  created_at: string;
  updated_at: string;
}

export interface WatchlistItem {
  id: string;
  user_id: string;
  content_id: string;
  added_at: string;
  content?: Content;
}

export interface ViewingHistory {
  id: string;
  user_id: string;
  content_id: string;
  progress_seconds: number;
  duration_seconds: number;
  last_watched_at: string;
  completed: boolean;
  content?: Content;
}

export interface UserRating {
  id: string;
  user_id: string;
  content_id: string;
  rating: number;
  liked: boolean;
  created_at: string;
}
