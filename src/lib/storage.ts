import { get, set, del } from 'idb-keyval';
import type { MediaItem } from '../types';

export const safeRead = <T,>(key: string, fallback: T): T => {
  try { const value = localStorage.getItem(`use-player:${key}`); return value ? JSON.parse(value) : fallback; } catch { return fallback; }
};
export const safeWrite = (key: string, value: unknown) => { try { localStorage.setItem(`use-player:${key}`, JSON.stringify(value)); } catch { /* Storage quota is surfaced in diagnostics. */ } };
export const saveHandle = (id: string, handle: FileSystemFileHandle | FileSystemDirectoryHandle) => set(`handle:${id}`, handle);
export const getHandle = (id: string): Promise<FileSystemFileHandle | undefined> => get(`handle:${id}`);
export const deleteHandle = (id: string) => del(`handle:${id}`);
export const persistedHandles = (): string[] => safeRead('handles', []);
export async function requestPersistence() { return navigator.storage?.persist?.() ?? false; }
export async function storageEstimate() { return navigator.storage?.estimate?.() ?? { usage: 0, quota: 0 }; }
export async function saveOPFS(name: string, blob: Blob) {
  if (!navigator.storage?.getDirectory) throw new Error('OPFS is not available in this browser. Use Download instead.');
  const root = await navigator.storage.getDirectory();
  const handle = await root.getFileHandle(name, { create: true });
  const writable = await handle.createWritable();
  await writable.write(blob); await writable.close(); return handle;
}
export async function listOPFS() {
  if (!navigator.storage?.getDirectory) return [];
  const root = await navigator.storage.getDirectory(); const names: string[] = [];
  for await (const [name] of (root as any).entries()) names.push(name);
  return names;
}
export async function resolveMedia(item: MediaItem): Promise<string> {
  if (item.file) return URL.createObjectURL(item.file);
  if (item.local) {
    const handle = await getHandle(item.id);
    if (handle) {
      const permission = await (handle as any).queryPermission?.({ mode: 'read' });
      if (permission === 'denied') throw new Error('File permission is denied. Reconnect the folder in Storage.');
      if (permission === 'prompt') await (handle as any).requestPermission?.({ mode: 'read' });
      return URL.createObjectURL(await handle.getFile());
    }
    throw new Error('Reconnect this file to continue. Your metadata is saved; the original file has not been copied.');
  }
  return item.src;
}
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 10000);
}
export async function downloadMedia(item: MediaItem) {
  const source = await resolveMedia(item); const response = await fetch(source); if (!response.ok) throw new Error(`Download failed: HTTP ${response.status}`);
  downloadBlob(await response.blob(), `${item.title}.${item.format.toLowerCase()}`); if (source.startsWith('blob:')) URL.revokeObjectURL(source);
}
export function detectPlatform(url: string) {
  if (/youtu\.be|youtube\.com/.test(url)) return 'YouTube';
  if (/spotify\.com/.test(url)) return 'Spotify';
  if (/soundcloud\.com/.test(url)) return 'SoundCloud';
  if (/vimeo\.com/.test(url)) return 'Vimeo';
  if (/tiktok\.com/.test(url)) return 'TikTok';
  return 'Direct link';
}
export function embedUrl(url: string) {
  try { const u = new URL(url); if (u.hostname.includes('youtu')) { const id = u.searchParams.get('v') || u.pathname.split('/').filter(Boolean).pop(); return `https://www.youtube.com/embed/${id}${u.searchParams.get('list') ? `?list=${u.searchParams.get('list')}` : ''}`; } if (u.hostname.includes('vimeo')) return `https://player.vimeo.com/video/${u.pathname.split('/').pop()}`; if (u.hostname.includes('spotify')) return `https://open.spotify.com/embed/${u.pathname.replace(/^\//, '')}`; if (u.hostname.includes('soundcloud')) return `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&auto_play=true`; if (u.hostname.includes('tiktok')) return `https://www.tiktok.com/embed/v2/${u.pathname.split('/').pop()}`; } catch { /* Invalid URLs are reported. */ } return '';
}
