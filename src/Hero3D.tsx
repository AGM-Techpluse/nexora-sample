import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { HeadphoneModel, headphoneModels } from './HeadphoneModel';

export function Hero3D() {
  const [mode, setMode] = useState<'3d' | 'ar'>('3d');
  const [selected, setSelected] = useState(0);
  const model = headphoneModels[selected];
  const choose = (direction: number) => setSelected((value) => (value + direction + headphoneModels.length) % headphoneModels.length);
  return <div className={`hero-product-stage ${mode === 'ar' ? 'ar-mode' : ''}`}>
    <div className="stage-grid" />
    <div className="stage-index"><span>{model.number} / 02</span><span>STUDIO OBJECT STUDY</span></div>
    {mode === '3d' ? <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 4.1], fov: 41 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.5} /><directionalLight position={[2.8, 3, 4]} intensity={3.2} color="#fff1d8" /><pointLight position={[-3, 1, -2]} intensity={2.6} color="#b8ff59" /><pointLight position={[1, -2, 2]} intensity={1.8} color="#7c97ff" />
      <Suspense fallback={null}><HeadphoneModel key={model.file} src={model.file} /></Suspense>
      <ContactShadows position={[0, -1.4, 0]} opacity={0.27} scale={4.5} blur={2} far={3} /><OrbitControls enablePan={false} minDistance={2.7} maxDistance={6.4} minPolarAngle={Math.PI / 2.8} maxPolarAngle={Math.PI / 1.6} />
    </Canvas> : <div className="ar-preview"><span className="ar-crosshair">＋</span><div className="ar-copy"><Sparkles size={18} /><span>ROOM PREVIEW</span><p>{model.name} · in your space</p></div><img src="/images/headphones-dark.jpg" alt={`${model.name} preview`} /></div>}
    <div className="stage-selector"><button onClick={() => choose(-1)} aria-label="Previous headphone model"><ArrowLeft size={14} /></button><span><b>{model.name}</b><small>{selected === 0 ? 'OVER-EAR / PROFESSIONAL' : 'STUDIO / EVERYDAY'}</small></span><button onClick={() => choose(1)} aria-label="Next headphone model"><ArrowRight size={14} /></button></div>
    <div className="stage-controls"><span><span className="live-dot" /> FLOATING / 360°</span><button onClick={() => setMode(mode === '3d' ? 'ar' : '3d')}><Sparkles size={13} /> {mode === '3d' ? 'ROOM VIEW' : '3D VIEW'}</button></div><div className="stage-rings" /><span className="stage-orbit-word">SOUND IS A PLACE</span>
  </div>;
}
