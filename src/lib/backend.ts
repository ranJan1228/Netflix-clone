import { supabase, Content } from '@/lib/supabase'

const isConfigured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY)

const mockContent: Content[] = [
  {
    id: 'bbb',
    title: 'Big Buck Bunny',
    description: 'A large rabbit with a heart bigger than himself.',
    type: 'movie',
    genres: ['Animation', 'Comedy'],
    release_year: 2008,
    duration_minutes: 10,
    thumbnail_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=1600&auto=format&fit=crop',
    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    rating: 'PG',
    created_at: new Date().toISOString(),
  },
  {
    id: 'sintel',
    title: 'Sintel',
    description: 'A girl’s quest to find a baby dragon.',
    type: 'movie',
    genres: ['Animation', 'Fantasy'],
    release_year: 2010,
    duration_minutes: 15,
    thumbnail_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1483030916180-5b037b1f39f4?q=80&w=1600&auto=format&fit=crop',
    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    rating: 'PG',
    created_at: new Date().toISOString(),
  },
  {
    id: 'elephants',
    title: 'Elephant Dream',
    description: 'Surreal adventure in a mechanical world.',
    type: 'movie',
    genres: ['Animation', 'Sci-Fi'],
    release_year: 2006,
    duration_minutes: 10,
    thumbnail_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
    backdrop_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    rating: 'PG',
    created_at: new Date().toISOString(),
  },
]

function getWatchlistKey(userId: string) {
  return `watchlist:${userId}`
}

function getViewingKey(userId: string, contentId: string) {
  return `viewing:${userId}:${contentId}`
}

export async function getContentList(): Promise<Content[]> {
  if (isConfigured) {
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .order('created_at', { ascending: false })
    if (error || !data) return []
    return data as Content[]
  }
  return mockContent
}

export async function getContentById(id: string): Promise<Content | null> {
  if (isConfigured) {
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .eq('id', id)
      .maybeSingle()
    if (error) return null
    return (data as Content) || null
  }
  return mockContent.find(c => c.id === id) || null
}

export async function getSimilar(current: Content): Promise<Content[]> {
  if (isConfigured) {
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .eq('type', current.type)
      .neq('id', current.id)
      .limit(6)
    if (error || !data) return []
    return data as Content[]
  }
  return mockContent.filter(c => c.type === current.type && c.id !== current.id).slice(0, 6)
}

export async function getWatchlist(userId: string): Promise<string[]> {
  if (isConfigured) {
    const { data, error } = await supabase
      .from('watchlist')
      .select('content_id')
      .eq('user_id', userId)
    if (error || !data) return []
    return data.map((i: any) => i.content_id)
  }
  const raw = localStorage.getItem(getWatchlistKey(userId))
  return raw ? JSON.parse(raw) : []
}

export async function toggleWatchlist(userId: string, contentId: string, isInWatchlist: boolean): Promise<boolean> {
  if (isConfigured) {
    if (isInWatchlist) {
      await supabase.from('watchlist').delete().eq('user_id', userId).eq('content_id', contentId)
      return false
    }
    await supabase.from('watchlist').insert({ user_id: userId, content_id: contentId })
    return true
  }
  const list = await getWatchlist(userId)
  const next = isInWatchlist ? list.filter(id => id !== contentId) : [...list, contentId]
  localStorage.setItem(getWatchlistKey(userId), JSON.stringify(next))
  return !isInWatchlist
}

export async function getViewingProgress(userId: string, contentId: string): Promise<number> {
  if (isConfigured) {
    const { data, error } = await supabase
      .from('viewing_history')
      .select('progress_seconds')
      .eq('user_id', userId)
      .eq('content_id', contentId)
      .maybeSingle()
    if (error || !data) return 0
    return data.progress_seconds || 0
  }
  const raw = localStorage.getItem(getViewingKey(userId, contentId))
  if (!raw) return 0
  try {
    const obj = JSON.parse(raw)
    return obj.progress_seconds || 0
  } catch {
    return 0
  }
}

export async function upsertViewingHistory(userId: string, contentId: string, progress_seconds: number, duration_seconds: number, completed: boolean): Promise<void> {
  if (isConfigured) {
    await supabase
      .from('viewing_history')
      .upsert({
        user_id: userId,
        content_id: contentId,
        progress_seconds,
        duration_seconds,
        last_watched_at: new Date().toISOString(),
        completed,
      }, { onConflict: 'user_id,content_id' })
    return
  }
  const payload = {
    user_id: userId,
    content_id: contentId,
    progress_seconds,
    duration_seconds,
    last_watched_at: new Date().toISOString(),
    completed,
  }
  localStorage.setItem(getViewingKey(userId, contentId), JSON.stringify(payload))
}