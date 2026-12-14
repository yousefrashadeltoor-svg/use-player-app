import { Home, Music2, Clapperboard, Image, FileText, Users, Disc3, Folder, ListMusic, Link2, Sparkles, HardDrive, Settings, ChevronDown, Wifi, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Logo } from './UI';
import { usePlayer } from '../context/PlayerContext';
import type { Page } from '../types';

const main = [{ title: 'Home', icon: Home }, { title: 'Music', icon: Music2 }, { title: 'Videos', icon: Clapperboard }, { title: 'Photos', icon: Image }, { title: 'Documents', icon: FileText }];
const library = [{ title: 'Artists', icon: Users }, { title: 'Albums', icon: Disc3 }, { title: 'Folders', icon: Folder }, { title: 'Playlists', icon: ListMusic }];
const tools = [{ title: 'Links & platforms', icon: Link2 }, { title: 'AI assistant', icon: Sparkles }, { title: 'Storage', icon: HardDrive }, { title: 'Settings', icon: Settings }];
export default function Sidebar({ mobileOpen, close }: { mobileOpen: boolean; close: () => void }) {
  const p = usePlayer(); const [collapsed, setCollapsed] = useState(false);
  const nav = (items: typeof main) => items.map(({ title, icon: Icon }) => <button key={title} className={`nav-item ${p.page === title ? 'selected' : ''}`} onClick={() => { p.setPage(title as Page); p.setActivePlaylist(null); close(); }}><Icon size={18}/><span>{title}</span>{title === 'AI assistant' && <b className="ai-badge">AI</b>}{title === 'Music' && <small>{p.media.filter(m => m.kind === 'audio').length}</small>}{title === 'Playlists' && <small>{p.playlists.length}</small>}</button>);
  return <><div className={`sidebar-backdrop ${mobileOpen ? 'open' : ''}`} onClick={close}/><aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''} ${collapsed ? 'collapsed' : ''}`}><button className="logo-button" onClick={() => p.setPage('Home')}><Logo/></button><button className="sidebar-collapse" onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar">{collapsed ? <ChevronRight size={13}/> : <ChevronLeft size={13}/>}</button><div className="library-label">WORKSPACE <ChevronDown size={13}/></div><nav>{nav(main)}<div className="nav-group-label">YOUR LIBRARY</div>{nav(library)}<div className="nav-group-label">TOOLS & MORE</div>{nav(tools)}</nav><div className="sidebar-bottom"><div className="offline-card"><div className="offline-dot"><Wifi size={15}/></div><div><strong>Made for offline.</strong><span>Your world, without limits.</span></div><span className="status-dot"/></div><button className="developer" onClick={() => p.setPage('Tech & credits')}><div className="dev-avatar">JM</div><div><strong>Joseph MR</strong><small>Developer & creator</small></div><ChevronDown size={15}/></button></div></aside></>;
}
