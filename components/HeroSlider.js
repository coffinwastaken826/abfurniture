'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { money } from '@/lib/site';

export default function HeroSlider({ slides }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const n = slides.length;
  const go = (d) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 4000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <div className="hero-slider" role="region" aria-roledescription="carousel"
      aria-label="Featured products"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onTouchStart={(e) => { setPaused(true); touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current != null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }
        touchX.current = null; setPaused(false);
      }}>
      {slides.map((p, idx) => {
        const near = idx === i || idx === (i + 1) % n || idx === (i - 1 + n) % n;
        return (
          <Link key={p.slug} href={`/product/${p.slug}/`}
            className={`hero-slide${idx === i ? ' active' : ''}`}
            aria-hidden={idx !== i} tabIndex={idx === i ? 0 : -1}
            aria-label={`${p.name}, ${money(p.price)}`}>
            {near && <img src={p.img} alt={p.alt} width="720" height="540"
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'low'} />}
            <span className="hero-cap"><strong>{p.name}</strong>
              <span>{p.regular > p.price && <s>{money(p.regular)}</s>} {money(p.price)}</span></span>
          </Link>
        );
      })}
      <button className="slider-arrow prev" aria-label="Previous product" onClick={() => go(-1)}>‹</button>
      <button className="slider-arrow next" aria-label="Next product" onClick={() => go(1)}>›</button>
      <div className="slider-dots">
        {slides.map((p, idx) => (
          <button key={p.slug} aria-label={`Show product ${idx + 1}: ${p.name}`}
            className={idx === i ? 'on' : ''} onClick={() => setI(idx)} />
        ))}
      </div>
      <span className="slider-count">{i + 1} / {n}</span>
    </div>
  );
}
