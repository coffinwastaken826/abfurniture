'use client';
import { useEffect, useMemo, useState } from 'react';
import ProductCard from './ProductCard';
const PAGE = 24;
export default function Explorer({ presetCat = '', saleOnly = false }) {
  const [all, setAll] = useState(null);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(presetCat);
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(1);
  useEffect(() => { fetch('/data/products-index.json').then(r => r.json()).then(setAll); }, []);
  useEffect(() => { setPage(1); }, [q, cat, sort]);
  const cats = useMemo(() => {
    if (!all) return [];
    const m = new Map();
    all.forEach(p => p.cats.forEach(c => m.set(c, (m.get(c) || 0) + 1)));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [all]);
  const list = useMemo(() => {
    if (!all) return [];
    let l = all.filter(p => (!saleOnly || p.onSale) && (!cat || p.cats.includes(cat)) &&
      (!q || p.name.toLowerCase().includes(q.toLowerCase())));
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price);
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price);
    if (sort === 'name') l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [all, q, cat, sort, saleOnly]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const shown = list.slice((page - 1) * PAGE, page * PAGE);
  if (!all) return <p>Loading furniture…</p>;
  return (<>
    <div className="toolbar">
      <input type="search" placeholder="Search sofas, beds, wardrobes…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search products" />
      <select value={cat} onChange={e => setCat(e.target.value)} aria-label="Category">
        <option value="">All categories</option>
        {cats.map(([c, n]) => <option key={c} value={c}>{c.replace(/-/g, ' ')} ({n})</option>)}
      </select>
      <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort">
        <option value="featured">Featured</option><option value="low">Price: low to high</option>
        <option value="high">Price: high to low</option><option value="name">Name A–Z</option>
      </select>
    </div>
    <p>{list.length.toLocaleString()} products</p>
    <div className="grid">{shown.map(p => <ProductCard key={p.slug} p={p} />)}</div>
    {pages > 1 && <div className="pager">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>← Prev</button>
      <span style={{alignSelf:'center'}}>Page {page} of {pages}</span>
      <button disabled={page === pages} onClick={() => setPage(page + 1)}>Next →</button>
    </div>}
  </>);
}
