'use client';
import dynamic from 'next/dynamic';
const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false, loading: () => <div className="hero3d" /> });
export default function Hero3DLazy() { return <Hero3D />; }
