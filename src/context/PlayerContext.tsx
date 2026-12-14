import { createContext, useContext, useState, useEffect, useRef, useCallback, type ReactNode } from 'react';
import type { MediaItem, Playlist, Settings, Diagnostic, Toast, ImportProgress, Page } from '../types';
import { initialMedia, initialPlaylists, uid } from '../data';
import { safeRead, safeWrite, resolveMedia, saveHandle, embedUrl } from '../lib/storage';
import { fileToItem } from '../lib/media';
import { get, set } from 'idb-keyval';

const defaultSettings: Settings = { theme: 'midnight', color: 'violet', language: 'en', volume: .7, autoPlay: true, gestures: true, highQuality: true, aiThinking: true, notifications: true, videoStyle: 'aurora' };
interface PlayerContextValue {
  media: MediaItem[]; setMedia: React.Dispatch<React.SetStateAction<MediaItem[]>>; playlists: Playlist[]; setPlaylists: React.Dispatch<React.SetStateAction<Playlist[]>>;
  current: MediaItem; setCurrent: React.Dispatch<React.SetStateAction<MediaItem>>; playing: boolean; progress: number; duration: number; volume: number;
  audioRef: React.RefObject<HTMLAudioElement | null>; videoRef: React.RefObject<HTMLVideoElement | null>; repeat: 'off' | 'all' | 'one'; shuffle: boolean;
  play: (item?: MediaItem) => Promise<void>; toggle: () => void; next: () => void; previous: () => void; seek: (value: number) => void; setVolume: (value: number) => void;
  setRepeat: React.Dispatch<React.SetStateAction<'off' | 'all' | 'one'>>; setShuffle: React.Dispatch<React.SetStateAction<boolean>>;
  page: Page; setPage: React.Dispatch<React.SetStateAction<Page>>; settings: Settings; setSettings: React.Dispatch<React.SetStateAction<Settings>>;
  queue: string[]; setQueue: React.Dispatch<React.SetStateAction<string[]>>; expanded: boolean; setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
  assistant: boolean; setAssistant: React.Dispatch<React.SetStateAction<boolean>>; modal: string | null; setModal: React.Dispatch<React.SetStateAction<string | null>>;
  toasts: Toast[]; toast: (message: string, type?: Toast['type']) => void; dismissToast: (id: string) => void;
  errors: Diagnostic[]; reportError: (message: string, detail?: string, code?: string) => void;
  trash: MediaItem[]; remove: (id: string) => void; restore: (id: string) => void; favorite: (id: string) => void;
  importFiles: (files: FileList | File[], folder?: string) => Promise<void>; importFolder: () => Promise<void>; importProgress: ImportProgress;
  sleep: number; setSleep: React.Dispatch<React.SetStateAction<number>>; activePlaylist: string | null; setActivePlaylist: React.Dispatch<React.SetStateAction<string | null>>;
  editItem: MediaItem | null; setEditItem: React.Dispatch<React.SetStateAction<MediaItem | null>>; visualFilter: string; setVisualFilter: React.Dispatch<React.SetStateAction<string>>;
  equalizer: number[]; setEqualizer: React.Dispatch<React.SetStateAction<number[]>>; addToPlaylist: (playlist: string, item: string) => void;
  exportItem: (item: MediaItem) => Promise<void>;
}
const PlayerContext = createContext<PlayerContextValue | null>(null);
export function PlayerProvider({ children }: { children: ReactNode }) {
  const [media, setMedia] = useState<MediaItem[]>(() => safeRead('media', initialMedia));
  const [playlists, setPlaylists] = useState<Playlist[]>(() => safeRead('playlists', initialPlaylists));
  const [current, setCurrent] = useState<MediaItem>(() => safeRead('current', initialMedia[0]));
  const [playing, setPlaying] = useState(false); const [progress, setProgress] = useState(0); const [duration, setDuration] = useState(current.duration || 0);
  const [volume, updateVolume] = useState(.7); const [repeat, setRepeat] = useState<'off' | 'all' | 'one'>('off'); const [shuffle, setShuffle] = useState(false);
  const [page, setPage] = useState<Page>('Home'); const [settings, setSettings] = useState<Settings>(() => ({ ...defaultSettings, ...safeRead('settings', {}) }));
  const [queue, setQueue] = useState<string[]>(initialMedia.filter(i => i.kind === 'audio').map(i => i.id));
  const [expanded, setExpanded] = useState(false); const [assistant, setAssistant] = useState(false); const [modal, setModal] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]); const [errors, setErrors] = useState<Diagnostic[]>(() => safeRead('errors', []));
  const [trash, setTrash] = useState<MediaItem[]>(() => safeRead('trash', [])); const [sleep, setSleep] = useState(0);
  const [activePlaylist, setActivePlaylist] = useState<string | null>(null); const [editItem, setEditItem] = useState<MediaItem | null>(null);
  const [visualFilter, setVisualFilter] = useState('none'); const [equalizer, setEqualizer] = useState([0, 0, 0, 0, 0, 0, 0, 0]);
  const [importProgress, setImportProgress] = useState<ImportProgress>({ current: 0, total: 0, name: '', active: false });
  const audioRef = useRef<HTMLAudioElement>(null); const videoRef = useRef<HTMLVideoElement>(null); const objectUrl = useRef<string>('');
  const audioContext = useRef<AudioContext | null>(null); const audioSource = useRef<MediaElementAudioSourceNode | null>(null); const eqNodes = useRef<BiquadFilterNode[]>([]);
  const toast = useCallback((message: string, type: Toast['type'] = 'success') => { const id = uid(); setToasts(t => [...t.slice(-3), { id, message, type }]); setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4500); }, []);
  const reportError = useCallback((message: string, detail = '', code = 'ERR-1001') => { const e = { code, message, detail: detail || message, time: new Date().toISOString() }; setErrors(v => { const n = [e, ...v].slice(0, 50); safeWrite('errors', n); return n; }); toast(`${code} · ${message}`, 'error'); }, [toast]);
  const dismissToast = (id: string) => setToasts(t => t.filter(x => x.id !== id));
  useEffect(() => { safeWrite('media', media.map(({ file, handle, ...rest }) => rest)); media.filter(i => i.cover.startsWith('blob:')).forEach(async i => { try { const blob = await fetch(i.cover).then(r => r.blob()); await set(`cover:${i.id}`, blob); } catch {} }); }, [media]);
  useEffect(() => { media.filter(i => i.cover.startsWith('blob:')).forEach(async i => { const blob = await get<Blob>(`cover:${i.id}`); if (blob) setMedia(m => m.map(x => x.id === i.id ? { ...x, cover: URL.createObjectURL(blob) } : x)); }); }, []);
  useEffect(() => { safeWrite('playlists', playlists); }, [playlists]);
  useEffect(() => { safeWrite('settings', settings); document.documentElement.dataset.theme = settings.theme; document.documentElement.style.setProperty('--accent', ({ violet: '#a78bfa', sunset: '#ff8b70', ocean: '#54dfd1', forest: '#8fdb9b', rose: '#ff9ac7', amber: '#ffd581' } as Record<string, string>)[settings.color] || '#a78bfa'); }, [settings]);
  useEffect(() => { safeWrite('trash', trash.map(({ file, handle, ...rest }) => rest)); }, [trash]);
  useEffect(() => { const saved = media.find(i => i.id === current.id); if (saved) { const { file, handle, ...rest } = saved; safeWrite('current', rest); } }, [current.id, media]);
  useEffect(() => { if (!sleep) return; const timer = setInterval(() => setSleep(s => { if (s <= 1) { audioRef.current?.pause(); videoRef.current?.pause(); setPlaying(false); toast('Sleep timer finished. Sweet dreams.'); return 0; } return s - 1; }), 1000); return () => clearInterval(timer); }, [sleep > 0]);
  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume; }, [volume]);
  useEffect(() => { if (equalizer.some(v => v !== 0) && audioRef.current?.src.startsWith('blob:') && !audioContext.current) { try { audioContext.current = new AudioContext(); audioSource.current = audioContext.current.createMediaElementSource(audioRef.current); let node: AudioNode = audioSource.current; eqNodes.current = [60, 170, 310, 600, 1000, 3000, 6000, 14000].map(f => { const filter = audioContext.current!.createBiquadFilter(); filter.type = 'peaking'; filter.frequency.value = f; filter.Q.value = 1; node.connect(filter); node = filter; return filter; }); node.connect(audioContext.current.destination); } catch { /* Browser audio graph unavailable. */ } } eqNodes.current.forEach((node, i) => node.gain.value = equalizer[i]); }, [equalizer]);
  const play = useCallback(async (item?: MediaItem) => {
    const nextItem = item || current; if (!item && audioRef.current?.src && audioRef.current.currentTime > 0) { await audioRef.current.play().catch(() => {}); setPlaying(true); return; } if (nextItem.kind === 'image' || nextItem.kind === 'document') { setCurrent(nextItem); setExpanded(true); return; }
    if (nextItem.platform && embedUrl(nextItem.src)) { audioRef.current?.pause(); setPlaying(false); setCurrent(nextItem); setExpanded(true); return; }
    if (nextItem.kind === 'video') { audioRef.current?.pause(); setPlaying(false); setCurrent(nextItem); setExpanded(true); return; }
    videoRef.current?.pause();
    try { const src = await resolveMedia(nextItem); if (objectUrl.current) URL.revokeObjectURL(objectUrl.current); objectUrl.current = src.startsWith('blob:') ? src : ''; if (audioRef.current) { audioRef.current.src = src; audioRef.current.crossOrigin = src.startsWith('blob:') ? 'anonymous' : null; audioRef.current.volume = volume; await audioRef.current.play(); audioContext.current?.resume(); } setCurrent(nextItem); setPlaying(true); setProgress(0); setDuration(nextItem.duration); setQueue(q => q.includes(nextItem.id) ? q : [...q, nextItem.id]); } catch (error) { reportError('Could not play this file', String(error), 'ERR-3042'); }
  }, [current, volume, reportError]);
  const toggle = useCallback(() => { if (current.kind === 'video') { if (videoRef.current?.paused) videoRef.current.play().catch(e => reportError('Video playback unavailable', String(e), 'ERR-3043')); else videoRef.current?.pause(); return; } if (playing) { audioRef.current?.pause(); setPlaying(false); } else play(); }, [playing, current, play, reportError]);
  const next = useCallback(() => { const ids = queue.length ? queue : media.filter(i => i.kind === 'audio').map(i => i.id); const index = ids.indexOf(current.id); const target = shuffle ? ids[Math.floor(Math.random() * ids.length)] : ids[(index + 1) % ids.length]; const item = media.find(i => i.id === target); if (item) play(item); }, [queue, current, media, shuffle, play]);
  const previous = useCallback(() => { if (progress > 3) { seek(0); return; } const ids = queue.length ? queue : media.filter(i => i.kind === 'audio').map(i => i.id); const index = ids.indexOf(current.id); const item = media.find(i => i.id === ids[(index - 1 + ids.length) % ids.length]); if (item) play(item); }, [queue, current, media, progress, play]);
  const seek = (value: number) => { const el = current.kind === 'video' ? videoRef.current : audioRef.current; if (el && Number.isFinite(el.duration)) el.currentTime = value; setProgress(value); };
  const setVolume = (value: number) => { updateVolume(value); if (audioRef.current) audioRef.current.volume = value; };
  const favorite = (id: string) => setMedia(m => m.map(i => i.id === id ? { ...i, favorite: !i.favorite } : i));
  const remove = (id: string) => { const item = media.find(i => i.id === id); if (!item) return; setTrash(t => [item, ...t]); setMedia(m => m.filter(i => i.id !== id)); setPlaylists(p => p.map(x => ({ ...x, items: x.items.filter(i => i !== id) }))); setQueue(q => q.filter(i => i !== id));  toast(`“${item.title}” moved to trash`); };
  const restore = (id: string) => { const item = trash.find(i => i.id === id); if (item) { setMedia(m => [...m, item]); setTrash(t => t.filter(i => i.id !== id)); toast(`“${item.title}” restored`); } };
  const importFiles = async (files: FileList | File[], folder = 'Imported') => {
    const list = Array.from(files); if (!list.length) return; setImportProgress({ current: 0, total: list.length, name: list[0].name, active: true });
    const worker = new Worker(new URL('indexer.js', document.baseURI)); worker.postMessage({ files: list.map(f => ({ name: f.name, size: f.size })) }); worker.onmessage = () => {}; const results: MediaItem[] = [];
    for (let index = 0; index < list.length; index++) { try { const item = await fileToItem(list[index], folder); results.push(item); setImportProgress({ current: index + 1, total: list.length, name: list[index].name, active: true }); } catch (error) { reportError('A file could not be indexed', String(error), 'ERR-2011'); } }
    setMedia(m => [...results, ...m]); setImportProgress({ current: list.length, total: list.length, name: 'Complete', active: false }); worker.terminate(); toast(`${results.length} files added to your library`);
  };
  const importFolder = async () => {
    if (!(window as any).showDirectoryPicker) { toast('Folder access is not supported here. Choose multiple files instead.', 'info'); setModal('import'); return; }
    try { const dir = await (window as any).showDirectoryPicker({ mode: 'read' }); await saveHandle(`dir:${dir.name}`, dir); setImportProgress({ current: 0, total: 1, name: dir.name, active: true }); const handles: FileSystemFileHandle[] = [];
      for await (const entry of dir.values()) if (entry.kind === 'file') handles.push(entry);
      const results: MediaItem[] = []; for (let i = 0; i < handles.length; i++) { const file = await handles[i].getFile(); const item = await fileToItem(file, dir.name, handles[i]); results.push(item); setImportProgress({ current: i + 1, total: handles.length, name: file.name, active: true }); }
      setMedia(m => [...results, ...m]); setImportProgress({ current: handles.length, total: handles.length, name: 'Complete', active: false }); toast(`Connected ${dir.name} · ${results.length} files`);
    } catch (e) { if ((e as Error).name !== 'AbortError') reportError('Folder permission unavailable', String(e), 'ERR-2010'); }
  };
  const addToPlaylist = (playlist: string, item: string) => { setPlaylists(p => p.map(x => x.id === playlist ? { ...x, items: [...new Set([...x.items, item])] } : x)); toast('Added to playlist'); };
  const exportItem = async (item: MediaItem) => { try { const { downloadMedia } = await import('../lib/storage'); await downloadMedia(item); toast('Download started'); } catch (e) { reportError('Download unavailable', String(e), 'ERR-4012'); } };
  useEffect(() => { if (!('mediaSession' in navigator)) return; navigator.mediaSession.metadata = new MediaMetadata({ title: current.title, artist: current.artist, album: current.album, artwork: current.cover ? [{ src: current.cover }] : [] }); navigator.mediaSession.setActionHandler('play', () => play()); navigator.mediaSession.setActionHandler('pause', () => { audioRef.current?.pause(); setPlaying(false); }); navigator.mediaSession.setActionHandler('previoustrack', previous); navigator.mediaSession.setActionHandler('nexttrack', next); navigator.mediaSession.setActionHandler('seekto', e => { if (e.seekTime !== undefined) seek(e.seekTime); }); }, [current, play, next, previous]);
  useEffect(() => () => { if (objectUrl.current) URL.revokeObjectURL(objectUrl.current); }, []);
  useEffect(() => { if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('./sw.js').catch(e => console.warn('Offline registration', e)); }, []);
  return <PlayerContext.Provider value={{ media, setMedia, playlists, setPlaylists, current, setCurrent, playing, progress, duration, volume, audioRef, videoRef, repeat, shuffle, play, toggle, next, previous, seek, setVolume, setRepeat, setShuffle, page, setPage, settings, setSettings, queue, setQueue, expanded, setExpanded, assistant, setAssistant, modal, setModal, toasts, toast, dismissToast, errors, reportError, trash, remove, restore, favorite, importFiles, importFolder, importProgress, sleep, setSleep, activePlaylist, setActivePlaylist, editItem, setEditItem, visualFilter, setVisualFilter, equalizer, setEqualizer, addToPlaylist, exportItem }}>
    <audio ref={audioRef} preload="metadata" onTimeUpdate={e => setProgress(e.currentTarget.currentTime)} onLoadedMetadata={e => setDuration(e.currentTarget.duration)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { if (repeat === 'one') { seek(0); audioRef.current?.play(); } else if (repeat === 'all' || queue.indexOf(current.id) < queue.length - 1) next(); else setPlaying(false); }} onError={() => { if (audioRef.current?.src) reportError('Audio format or network unavailable', `Codec: ${current.format}. Try MP3/WAV or reconnect the file.`, 'ERR-3042'); }} />
    {children}
  </PlayerContext.Provider>;
}
export const usePlayer = () => { const context = useContext(PlayerContext); if (!context) throw new Error('Player provider missing'); return context; };
