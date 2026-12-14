import type { MediaItem } from '../types';
import { uid } from '../data';
import { saveHandle, persistedHandles, safeWrite } from './storage';

export function inferKind(file: File): MediaItem['kind'] {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (file.type.startsWith('audio/') || /^(mp3|wav|flac|m4a|aac|ogg|opus|aiff)$/.test(ext)) return 'audio';
  if (file.type.startsWith('video/') || /^(mp4|webm|mkv|mov|avi|m4v)$/.test(ext)) return 'video';
  if (file.type.startsWith('image/') || /^(jpg|jpeg|png|webp|gif|avif|bmp|svg)$/.test(ext)) return 'image';
  return 'document';
}
export async function fileToItem(file: File, folder = 'Imported', handle?: FileSystemFileHandle): Promise<MediaItem> {
  const kind = inferKind(file); const id = uid(); const format = file.name.split('.').pop()?.toUpperCase() || 'FILE';
  let title = file.name.replace(/\.[^.]+$/, ''); let artist = 'Unknown artist'; let album = 'Local collection'; let cover = '';
  if (kind === 'audio') {
    try { const { parseBlob } = await import('music-metadata'); const metadata = await parseBlob(file, { skipCovers: false }); title = metadata.common.title || title; artist = metadata.common.artist || artist; album = metadata.common.album || album; if (metadata.common.picture?.[0]) { const pic = metadata.common.picture[0]; cover = URL.createObjectURL(new Blob([new Uint8Array(pic.data)], { type: pic.format })); } } catch { /* Files without metadata still play. */ }
  }
  if (kind === 'image') cover = URL.createObjectURL(file);
  if (handle) { await saveHandle(id, handle); safeWrite('handles', [...persistedHandles(), id]); }
  return { id, title, artist, album, kind, cover, src: '', format, duration: 0, size: file.size, local: !!handle, file: handle ? undefined : file, folder, handle, addedAt: Date.now(), mime: file.type };
}
export async function exportTags(item: MediaItem) {
  if (item.format !== 'MP3') throw new Error('ID3 tag writing is available for MP3 files. Other formats can be downloaded with their original tags.');
  const { ID3Writer } = await import('browser-id3-writer');
  const { resolveMedia } = await import('./storage');
  const src = await resolveMedia(item); const buffer = await fetch(src).then(r => r.arrayBuffer());
  const writer = new ID3Writer(buffer); writer.setFrame('TIT2', item.title).setFrame('TPE1', [item.artist]).setFrame('TALB', item.album);
  if (item.cover) { const art = await fetch(item.cover).then(r => r.arrayBuffer()).catch(() => null); if (art) writer.setFrame('APIC', { type: 3, data: art, description: 'Cover' }); }
  return new Blob([writer.addTag()], { type: 'audio/mpeg' });
}
export async function exportImage(item: MediaItem, filter: string, quality = .95): Promise<Blob> {
  const { resolveMedia } = await import('./storage'); const src = await resolveMedia(item);
  const img = new Image(); img.crossOrigin = 'anonymous'; img.src = src; await img.decode();
  const canvas = document.createElement('canvas'); canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d')!; ctx.filter = filter; ctx.drawImage(img, 0, 0);
  return new Promise((resolve, reject) => canvas.toBlob(blob => { if (src.startsWith('blob:')) URL.revokeObjectURL(src); blob ? resolve(blob) : reject(new Error('Image export failed')); }, 'image/png', quality));
}
