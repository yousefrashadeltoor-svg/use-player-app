import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Home as HomeIcon, Music2, Clapperboard, ListMusic, Sparkles } from 'lucide-react';
import { PlayerProvider, usePlayer } from './context/PlayerContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home, { NowPlayingPanel } from './components/Home';
import Library from './components/Library';
import Settings from './components/Settings';
import Player, { ExpandedMusicPlayer } from './components/Player';
import VideoPlayer from './components/VideoPlayer';
import DocumentViewer from './components/DocumentViewer';
import ImageViewer from './components/ImageViewer';
import Assistant from './components/Assistant';
import Dialogs from './components/Dialogs';
import { Toasts } from './components/UI';
import { embedUrl } from './lib/storage';
import type { Page } from './types';

function Workspace() {
  const p = usePlayer(); const [search, setSearch] = useState(''); const [mobile, setMobile] = useState(false);
  useEffect(() => { const handler = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); document.querySelector<HTMLInputElement>('.search-box input')?.focus(); } if (e.key === 'Escape') { p.setExpanded(false); p.setModal(null); setMobile(false); } if (e.code === 'Space' && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement) && !p.expanded) { e.preventDefault(); p.toggle(); } }; window.addEventListener('keydown', handler); return () => window.removeEventListener('keydown', handler); }, [p.toggle, p.expanded]);
  useEffect(() => { setSearch(''); document.querySelector('.main-content')?.scrollTo({ top: 0 }); }, [p.page]);
  const isHome = p.page === 'Home' && !search;
  return <div className="app-shell"><Sidebar mobileOpen={mobile} close={() => setMobile(false)}/><div className="main-shell"><Header search={search} setSearch={setSearch} openMenu={() => setMobile(true)}/><div className="workspace"><main className={`main-content ${isHome ? 'home-content' : ''}`}>{isHome ? <Home/> : p.page === 'Settings' || p.page === 'Storage' || p.page === 'Tech & credits' ? <Settings/> : p.page === 'AI assistant' ? <div className="assistant-page"><div className="page-heading"><div><div className="eyebrow">YOUR PERSONAL AI</div><h1>A little help. A lot of magic.</h1><p>Ask in Arabic, Egyptian dialect, or English.</p></div></div><button className="primary-button" onClick={() => p.setAssistant(true)}><Sparkles size={17}/> Start a conversation</button></div> : <Library search={search}/>}</main>{isHome && <NowPlayingPanel/>}</div></div><Player/><nav className="mobile-taskbar">{[{ name: 'Home', icon: HomeIcon }, { name: 'Music', icon: Music2 }, { name: 'Videos', icon: Clapperboard }, { name: 'Playlists', icon: ListMusic }, { name: 'AI assistant', icon: Sparkles }].map(({ name, icon: Icon }) => <button key={name} className={p.page === name ? 'active' : ''} onClick={() => p.setPage(name as Page)}><Icon size={20}/><span>{name === 'AI assistant' ? 'AI' : name}</span></button>)}</nav><Assistant/><Dialogs/><Toasts/>{p.importProgress.active && <div className="import-progress"><div><strong>Indexing your library</strong><span>{p.importProgress.current} / {p.importProgress.total}</span></div><p>{p.importProgress.name}</p><div><i style={{ width: `${p.importProgress.current / (p.importProgress.total || 1) * 100}%` }}/></div></div>}<AnimatePresence>{p.expanded && (p.current.kind === 'video' || (p.current.platform && embedUrl(p.current.src)) ? <VideoPlayer key="video"/> : p.current.kind === 'document' ? <DocumentViewer key="document"/> : p.current.kind === 'image' ? <ImageViewer key="image"/> : <ExpandedMusicPlayer key="music"/>)}</AnimatePresence></div>;
}
export default function App() { return <PlayerProvider><Workspace/></PlayerProvider>; }
