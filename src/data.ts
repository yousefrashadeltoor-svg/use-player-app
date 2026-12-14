import type { MediaItem, Playlist, Filter } from './types';

export const images = {
  city: 'https://images.pexels.com/photos/613467/pexels-photo-613467.jpeg?auto=compress&cs=tinysrgb&w=1200',
  night: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85',
  desert: 'https://images.pexels.com/photos/712392/pexels-photo-712392.jpeg?auto=compress&cs=tinysrgb&w=900',
  mountain: 'https://images.pexels.com/photos/36103492/pexels-photo-36103492.jpeg?auto=compress&cs=tinysrgb&w=900',
  abstract: 'https://images.pexels.com/photos/2693200/pexels-photo-2693200.jpeg?auto=compress&cs=tinysrgb&w=700',
  concert: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=700&q=85',
  forest: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=85',
  ocean: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=700&q=85',
  portrait: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=85',
  sunset: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85',
  space: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=700&q=85',
};

export const initialMedia: MediaItem[] = [
  { id: 'after-hours', title: 'After Hours', artist: 'Lunar Echo', album: 'After Hours', kind: 'audio', cover: images.night, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 372, size: 8400000, format: 'MP3', favorite: true, folder: 'Discover' },
  { id: 'midnight-city', title: 'Midnight City', artist: 'Neon Dreams', album: 'Night Drive', kind: 'audio', cover: images.city, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 425, size: 9200000, format: 'MP3', favorite: true, folder: 'Discover' },
  { id: 'golden', title: 'Golden', artist: 'Solstice', album: 'Warmth', kind: 'audio', cover: images.desert, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 344, size: 7600000, format: 'MP3', folder: 'Discover' },
  { id: 'ocean-eyes', title: 'Ocean Eyes', artist: 'Coastal', album: 'Blue Horizons', kind: 'audio', cover: images.ocean, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 305, size: 6800000, format: 'MP3', folder: 'Discover' },
  { id: 'weightless', title: 'Weightless', artist: 'Ambient Collective', album: 'Space Between', kind: 'audio', cover: images.space, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 353, size: 7900000, format: 'MP3', folder: 'Discover' },
  { id: 'blinding-lights', title: 'Electric Dreams', artist: 'Nova', album: 'Electric Dreams', kind: 'audio', cover: images.abstract, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 392, size: 8700000, format: 'MP3', folder: 'Discover' },
  { id: 'sintel', title: 'Sintel — A journey begins', artist: 'Blender Foundation', album: 'Short films', kind: 'video', cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85', src: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4', duration: 52, size: 4200000, format: 'MP4', folder: 'Cinema' },
  { id: 'flower', title: 'A moment in bloom', artist: 'MDN • Creative Commons', album: 'Nature', kind: 'video', cover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', duration: 5, size: 1100000, format: 'MP4', folder: 'Cinema' },
  { id: 'big-buck', title: 'Big Buck Bunny', artist: 'Blender Foundation', album: 'Short films', kind: 'video', cover: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85', src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', duration: 596, size: 158000000, format: 'MP4', folder: 'Cinema' },
  { id: 'alpine', title: 'Alpine escape', artist: 'gang liang', album: 'Travel journal', kind: 'image', cover: images.mountain, src: images.mountain, duration: 0, size: 840000, format: 'JPG', folder: 'Memories' },
  { id: 'golden-hour', title: 'Golden hour', artist: 'Fabio Partenheimer', album: 'Travel journal', kind: 'image', cover: images.desert, src: images.desert, duration: 0, size: 670000, format: 'JPG', folder: 'Memories' },
  { id: 'night-city', title: 'City after dark', artist: 'zhang kaiyv', album: 'City lights', kind: 'image', cover: images.city, src: images.city, duration: 0, size: 950000, format: 'JPG', folder: 'Memories' },
  { id: 'pdf-reference', title: 'Tracing the path of innovation', artist: 'Mozilla Research', album: 'Reading room', kind: 'document', cover: '', src: 'https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf', duration: 0, size: 1800000, format: 'PDF', folder: 'Documents' },
];

export const initialPlaylists: Playlist[] = [
  { id: 'late-night', name: 'Late Night Vibes', description: 'For the hours that belong to you.', cover: images.city, color: '#8264ee', items: ['after-hours', 'midnight-city', 'weightless', 'blinding-lights'] },
  { id: 'focus', name: 'Deep Focus', description: 'Less noise. More flow.', cover: images.forest, color: '#58b9a2', items: ['weightless', 'ocean-eyes', 'after-hours'] },
  { id: 'road-trip', name: 'Road Trip', description: 'Windows down. Volume up.', cover: images.desert, color: '#ed9f60', items: ['golden', 'midnight-city', 'blinding-lights'] },
  { id: 'favorites', name: 'Favorites', description: 'The ones you keep coming back to.', cover: images.abstract, color: '#d879aa', items: ['after-hours', 'midnight-city'] },
];

export const filters: Filter[] = [
  { id: 'original', name: 'Original', category: 'Essentials', css: 'none' },
  { id: 'vivid', name: 'Vivid', category: 'Essentials', css: 'saturate(1.65) contrast(1.12)' },
  { id: 'warm', name: 'Golden', category: 'Essentials', css: 'sepia(.35) saturate(1.35) brightness(1.1)' },
  { id: 'cool', name: 'Arctic', category: 'Essentials', css: 'saturate(.8) hue-rotate(25deg) contrast(1.08)' },
  { id: 'mono', name: 'Noir', category: 'Cinema', css: 'grayscale(1) contrast(1.2)' },
  { id: 'vintage', name: 'Vintage', category: 'Cinema', css: 'sepia(.65) contrast(.9) brightness(1.08)' },
  { id: 'cinema', name: 'Cinematic', category: 'Cinema', css: 'contrast(1.3) saturate(.75) brightness(.9)' },
  { id: 'fade', name: 'Faded', category: 'Cinema', css: 'saturate(.6) contrast(.75) brightness(1.15)' },
  { id: 'neon', name: 'Neon', category: 'Creative', css: 'saturate(2) hue-rotate(315deg) contrast(1.2)' },
  { id: 'dream', name: 'Dream', category: 'Creative', css: 'saturate(.8) brightness(1.15) contrast(.85)' },
  { id: 'invert', name: 'Negative', category: 'Creative', css: 'invert(1)' },
  { id: 'duotone', name: 'Dusk', category: 'Creative', css: 'sepia(.5) hue-rotate(230deg) saturate(1.6)' },
];

export const themes = [
  { id: 'midnight', name: 'Midnight', detail: 'Immersive & elegant', color: '#9575ff', bg: '#101014' },
  { id: 'glass', name: 'Liquid Glass', detail: 'Light, depth & motion', color: '#a88bfa', bg: '#29213f' },
  { id: 'minimal', name: 'Minimal Studio', detail: 'Less is more', color: '#c5c9d5', bg: '#181b22' },
  { id: 'cyber', name: 'Cyberpunk', detail: 'Bold by design', color: '#00e5c0', bg: '#071b1f' },
  { id: 'vinyl', name: 'Retro Vinyl', detail: 'A timeless classic', color: '#e7aa69', bg: '#251c19' },
  { id: 'light', name: 'Daylight', detail: 'A fresh perspective', color: '#7b56ed', bg: '#f3f1f8' },
];
export const colorMixes = [
  { id: 'violet', name: 'Electric Violet', colors: ['#9d76ff', '#6751e8'] },
  { id: 'sunset', name: 'Sunset Glow', colors: ['#ff8b70', '#e3539e'] },
  { id: 'ocean', name: 'Ocean Breeze', colors: ['#54dfd1', '#3980f5'] },
  { id: 'forest', name: 'Forest Mist', colors: ['#a4e2a3', '#3ba99b'] },
  { id: 'rose', name: 'Rose Quartz', colors: ['#ff9ac7', '#a16bff'] },
  { id: 'amber', name: 'Golden Hour', colors: ['#ffd581', '#f18143'] },
];

export const formatTime = (s: number) => `${Math.floor((s || 0) / 60)}:${Math.floor((s || 0) % 60).toString().padStart(2, '0')}`;
export const formatSize = (s: number) => s >= 1e9 ? `${(s / 1e9).toFixed(1)} GB` : s >= 1e6 ? `${(s / 1e6).toFixed(1)} MB` : `${Math.max(0, s / 1000).toFixed(0)} KB`;
export const uid = () => crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
