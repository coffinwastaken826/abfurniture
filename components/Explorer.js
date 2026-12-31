'use client';
import { useEffect, useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import categories from '@/lib/data/categories.json';
const PAGE = 24;
const catLabel = Object.fromEntries(categories.map(c => [c.slug, c.name]));
export default function Explorer({ presetCat = '', presetCats = null, saleOnly = false, initial = null, initialCount = null }) {
  const [all, setAll] = useState(initial);
  const [loaded, setLoaded] = useState(false);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(presetCat);
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(1);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) setQ(params.get('q'));
    fetch('/data/products-index.json').then(r => r.json()).then(d => { setAll(d); setLoaded(true); });
  }, []);
  useEffect(() => { setPage(1); }, [q, cat, sort]);
  const cats = useMemo(() => {
    if (!all || !loaded) return [];
    const m = new Map();
    all.forEach(p => p.cats.forEach(c => m.set(c, (m.get(c) || 0) + 1)));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [all, loaded]);
  const list = useMemo(() => {
    if (!all) return [];
    if (!loaded) return all;
    const fam = cat === presetCat && presetCats?.length ? presetCats : cat ? [cat] : null;
    let l = all.filter(p => (!saleOnly || p.onSale) && (!fam || p.cats.some(c => fam.includes(c))) &&
      (!q || p.name.toLowerCase().includes(q.toLowerCase())));
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price);
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price);
    if (sort === 'name') l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [all, loaded, q, cat, sort, saleOnly, presetCat, presetCats]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const shown = loaded ? list.slice((page - 1) * PAGE, page * PAGE) : list;
  if (!all) return <p>Loading furniture…</p>;
  return (<>
    <div className="toolbar">
      <input type="search" placeholder="Search sofas, beds, wardrobes…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search products" />
      <select value={cat} onChange={e => setCat(e.target.value)} aria-label="Category">
        <option value="">All categories</option>
        {cats.map(([c, n]) => <option key={c} value={c}>{catLabel[c] || c.replace(/-/g, ' ')} ({n})</option>)}
      </select>
      <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort">
        <option value="featured">Featured</option><option value="low">Price: low to high</option>
        <option value="high">Price: high to low</option><option value="name">Name A–Z</option>
      </select>
    </div>
    <p>{(loaded ? list.length : (initialCount ?? list.length)).toLocaleString()} products</p>
    <div className="grid">{shown.map(p => <ProductCard key={p.slug} p={p} />)}</div>
    {loaded && pages > 1 && <div className="pager">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>← Prev</button>
      <span style={{alignSelf:'center'}}>Page {page} of {pages}</span>
      <button disabled={page === pages} onClick={() => setPage(page + 1)}>Next →</button>
    </div>}
  </>);
}
