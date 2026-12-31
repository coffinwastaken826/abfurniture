'use client';
import { useEffect, useRef } from 'react';
// Tasteful Three.js living-room scene: a sofa built from rounded forms,
// rug, lamp and side table, slowly rotating. Lazy-loaded via dynamic
// import, pauses off-screen, static frame for reduced motion.
export default function Hero3D() {
  const ref = useRef(null);
  useEffect(() => {
    let renderer, raf, alive = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    import('three').then((THREE) => {
      if (!alive || !ref.current) return;
      const el = ref.current;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, el.clientWidth / el.clientHeight, 0.1, 100);
      camera.position.set(4.6, 3.1, 6.4); camera.lookAt(0, 0.7, 0);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(el.clientWidth, el.clientHeight);
      renderer.shadowMap.enabled = true;
      el.appendChild(renderer.domElement);
      scene.add(new THREE.AmbientLight(0xfff2df, 0.95));
      const sun = new THREE.DirectionalLight(0xffffff, 2.1);
      sun.position.set(4, 7, 4); sun.castShadow = true; scene.add(sun);
      const warm = new THREE.PointLight(0xffc98a, 12, 12); warm.position.set(-2.6, 2.2, 1.6); scene.add(warm);
      const room = new THREE.Group(); scene.add(room);
      const mat = (c, r = 0.85) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
      const box = (w, h, d, c, x, y, z, r) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, r));
        m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; room.add(m); return m;
      };
      // floor + rug
      const floor = new THREE.Mesh(new THREE.CircleGeometry(4.4, 48), mat(0xdcc7a8, 1));
      floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; room.add(floor);
      const rug = new THREE.Mesh(new THREE.CircleGeometry(2.5, 48), mat(0x8a5a44, 1));
      rug.rotation.x = -Math.PI / 2; rug.position.y = 0.012; rug.receiveShadow = true; room.add(rug);
      // sofa: base, back, arms, cushions (deep teal velvet)
      const velvet = 0x2e5f5d, velvet2 = 0x38706c;
      box(3.1, 0.55, 1.25, velvet, 0, 0.48, 0);
      box(3.1, 1.0, 0.32, velvet, 0, 1.05, -0.52);
      box(0.42, 0.85, 1.3, velvet, -1.62, 0.78, 0);
      box(0.42, 0.85, 1.3, velvet, 1.62, 0.78, 0);
      [-1.02, 0, 1.02].forEach(x => { box(0.94, 0.24, 1.05, velvet2, x, 0.86, 0.06); box(0.94, 0.62, 0.2, velvet2, x, 1.18, -0.34); });
      // scatter cushions (brass + cream)
      const c1 = box(0.5, 0.5, 0.16, 0xc39a63, -1.15, 1.12, -0.18); c1.rotation.z = 0.18;
      const c2 = box(0.5, 0.5, 0.16, 0xf0e4cf, 1.15, 1.12, -0.18); c2.rotation.z = -0.15;
      // legs
      [[-1.4,-0.45],[1.4,-0.45],[-1.4,0.45],[1.4,0.45]].forEach(([x,z]) => box(0.09,0.22,0.09,0x4a3423,x,0.11,z));
      // coffee table + book
      box(1.5, 0.08, 0.75, 0x6b4a2f, 0, 0.42, 1.55);
      [[-0.65,1.3],[0.65,1.3],[-0.65,1.8],[0.65,1.8]].forEach(([x,z]) => box(0.07,0.4,0.07,0x4a3423,x,0.2,z));
      box(0.42, 0.05, 0.3, 0x9c3d2e, -0.3, 0.49, 1.55);
      // floor lamp
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.9, 12), mat(0xa87f4f, 0.4));
      pole.position.set(-2.6, 0.95, -0.4); pole.castShadow = true; room.add(pole);
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.55, 24, 1, true),
        new THREE.MeshStandardMaterial({ color: 0xf6e3bd, roughness: 0.9, side: THREE.DoubleSide, emissive: 0xffbe78, emissiveIntensity: 0.55 }));
      shade.position.set(-2.6, 2.05, -0.4); room.add(shade);
      // plant
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.24, 0.5, 20), mat(0x9c5a3c));
      pot.position.set(2.6, 0.25, -0.5); pot.castShadow = true; room.add(pot);
      for (let i = 0; i < 7; i++) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.13, 1.05, 8), mat(0x4d6b4a));
        const a = (i / 7) * Math.PI * 2;
        leaf.position.set(2.6 + Math.cos(a) * 0.18, 0.95, -0.5 + Math.sin(a) * 0.18);
        leaf.rotation.set(Math.sin(a) * 0.45, 0, Math.cos(a) * 0.45); leaf.castShadow = true; room.add(leaf);
      }
      let tx = 0, ty = 0, visible = true;
      const onMove = (e) => { tx = (e.clientX / window.innerWidth - 0.5) * 0.5; ty = (e.clientY / window.innerHeight - 0.5) * 0.25; };
      window.addEventListener('pointermove', onMove, { passive: true });
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(el);
      const onResize = () => { camera.aspect = el.clientWidth / el.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(el.clientWidth, el.clientHeight); };
      window.addEventListener('resize', onResize);
      const clock = new THREE.Clock();
      const tick = () => {
        if (!alive) return;
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        room.rotation.y = reduced ? 0.45 : Math.sin(t * 0.16) * 0.55 + tx;
        camera.position.y = 3.1 - ty;
        camera.lookAt(0, 0.7, 0);
        renderer.render(scene, camera);
        if (reduced) cancelAnimationFrame(raf);
      };
      tick();
      el._cleanup = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('resize', onResize); io.disconnect(); };
    });
    return () => { alive = false; cancelAnimationFrame(raf); ref.current?._cleanup?.(); renderer?.dispose(); };
  }, []);
  return <div className="hero3d" ref={ref} role="img" aria-label="3D illustration of a velvet sofa in a living room" />;
}
