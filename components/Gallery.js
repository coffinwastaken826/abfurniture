'use client';
import { useState } from 'react';
export default function Gallery({ main, alt, name, gallery }) {
  const imgs = [{ src: main, alt: alt || name }, ...(gallery || [])];
  const [i, setI] = useState(0);
  return (<div>
    <div className="gallery-main"><img src={imgs[i].src} alt={imgs[i].alt || name} width="960" height="720" fetchPriority={i === 0 ? 'high' : 'auto'} /></div>
    {imgs.length > 1 && <div className="thumbs">
      {imgs.map((im, n) => <button key={n} className={n === i ? 'on' : ''} onClick={() => setI(n)}
        aria-label={`View image ${n + 1} of ${name}`}>
        <img src={im.src} alt={im.alt || `${name} – view ${n + 1}`} width="168" height="128" loading="lazy" decoding="async" /></button>)}
    </div>}
  </div>);
}
