'use client';
import { useState } from 'react';
export default function Gallery({ main, alt, gallery }) {
  const imgs = [{ src: main, alt }, ...(gallery || [])];
  const [i, setI] = useState(0);
  return (<div>
    <div className="gallery-main"><img src={imgs[i].src} alt={imgs[i].alt} /></div>
    {imgs.length > 1 && <div className="thumbs">
      {imgs.map((im, n) => <button key={n} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`View image ${n + 1}`}>
        <img src={im.src} alt={im.alt} loading="lazy" /></button>)}
    </div>}
  </div>);
}
