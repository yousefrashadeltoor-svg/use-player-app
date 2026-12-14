import { Search, Plus, Bell, ChevronDown, Menu, Command, CloudCheck } from 'lucide-react';
import { useState } from 'react';
import { usePlayer } from '../context/PlayerContext';
import { IconButton } from './UI';
import { images } from '../data';

export default function Header({ search, setSearch, openMenu }: { search: string; setSearch: (s: string) => void; openMenu: () => void }) {
  const p = usePlayer(); const [notifications, setNotifications] = useState(false);
  return <header className="topbar"><div className="breadcrumb"><IconButton label="Open navigation" className="mobile-menu" onClick={openMenu}><Menu size={21}/></IconButton><span>Workspace</span><span className="slash">/</span><strong>{p.page}</strong></div><div className="header-actions"><div className="search-box"><Search size={17}/><input placeholder="Search your universe..." value={search} onChange={e => setSearch(e.target.value)} aria-label="Search library"/><kbd><Command size={11}/> K</kbd></div><button className="import-button" onClick={() => p.setModal('import')}><Plus size={17}/><span>Import media</span></button><div className="notification-wrap"><IconButton label="Notifications" onClick={() => setNotifications(!notifications)}><Bell size={19}/><i className="notification-dot"/></IconButton>{notifications && <div className="notifications"><h4>You're all caught up <CloudCheck size={17}/></h4><p>Your library is saved locally. No cloud required.</p><span>Welcome to USE PLAYER</span></div>}</div><button className="profile" onClick={() => p.setPage('Settings')} aria-label="Profile and settings"><img src={images.portrait} alt="Your profile"/><ChevronDown size={13}/></button></div></header>;
}
