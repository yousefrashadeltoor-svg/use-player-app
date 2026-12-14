import { useState } from 'react';
import { Download, X, SlidersHorizontal, Check } from 'lucide-react';
import { filters, images } from '../data';
import type { MediaItem } from '../types';
import { usePlayer } from '../context/PlayerContext';
import { IconButton } from './UI';
import { exportImage } from '../lib/media';
import { downloadBlob, saveOPFS } from '../lib/storage';

export default function FilterStudio({ item, onClose }: { item: MediaItem; onClose: () => void }) {
  const p = usePlayer(); const [category, setCategory] = useState('Essentials'); const [selected, setSelected] = useState('original'); const [intensity, setIntensity] = useState(100); const [busy, setBusy] = useState(false);
  const apply = (id: string) => { setSelected(id); const filter = filters.find(f => f.id === id)?.css || 'none'; p.setVisualFilter(filter); };
  const exportFiltered = async () => { setBusy(true); try { if (item.kind === 'image') { const blob = await exportImage(item, p.visualFilter); downloadBlob(blob, `${item.title}-edited.png`); await saveOPFS(`${item.title}-edited.png`, blob).catch(() => {}); p.toast('Edited image exported as PNG'); } else { p.toast('Use the download icon in the video player to export your filtered video as WebM.', 'info'); } } catch (e) { p.reportError('Image export failed', String(e), 'ERR-4012'); } setBusy(false); };
  return <div className="filter-studio"><div className="filter-heading"><h3><SlidersHorizontal size={18}/> Filter studio <span>LIVE PREVIEW</span></h3><IconButton label="Close filters" onClick={onClose}><X size={18}/></IconButton></div><div className="filter-categories">{['Essentials', 'Cinema', 'Creative'].map(c => <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>{c}</button>)}</div><div className="filter-grid">{filters.filter(f => f.category === category || f.id === 'original').map(f => <button className={selected === f.id ? 'selected' : ''} key={f.id} onClick={() => apply(f.id)}><img src={item.cover || images.night} alt={`${f.name} filter preview`} style={{ filter: f.css }}/><span>{f.name}</span>{selected === f.id && <Check size={14}/>}</button>)}</div><div className="filter-footer"><label>Intensity <input type="range" min="0" max="100" value={intensity} onChange={e => { setIntensity(+e.target.value); const f = filters.find(f => f.id === selected); p.setVisualFilter(f?.id === 'original' || !f ? 'none' : f.css.replace(/([\d.]+)\)/g, (_match, n) => `${1 + (+n - 1) * +e.target.value / 100})`)); }}/><span>{intensity}%</span></label><button className="primary-button" disabled={busy} onClick={exportFiltered}><Download size={16}/>{busy ? 'Exporting…' : 'Export'}</button></div></div>;
}
