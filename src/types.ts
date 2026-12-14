export type MediaKind = 'audio' | 'video' | 'image' | 'document';
export type Page = 'Home' | 'Music' | 'Videos' | 'Photos' | 'Documents' | 'Artists' | 'Albums' | 'Folders' | 'Playlists' | 'Links & platforms' | 'AI assistant' | 'Storage' | 'Settings' | 'Tech & credits';
export interface MediaItem {
  id: string; title: string; artist: string; album: string; kind: MediaKind;
  cover: string; src: string; duration: number; size: number; format: string;
  local?: boolean; favorite?: boolean; folder?: string; addedAt?: number;
  platform?: string; handle?: FileSystemFileHandle; file?: File; mime?: string;
}
export interface Playlist { id: string; name: string; description: string; cover: string; color: string; items: string[]; }
export interface Diagnostic { code: string; message: string; detail: string; time: string; }
export interface Settings { theme: string; color: string; language: string; volume: number; autoPlay: boolean; gestures: boolean; highQuality: boolean; aiThinking: boolean; notifications: boolean; videoStyle: string; }
export interface Message { id: string; role: 'user' | 'assistant'; text: string; thinking?: string[]; choices?: string[]; }
export interface ImportProgress { current: number; total: number; name: string; active: boolean; }
export interface Toast { id: string; message: string; type: 'success' | 'info' | 'error'; }
export interface Filter { id: string; name: string; category: string; css: string; }
