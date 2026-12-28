import { useEffect, useRef, useState } from 'react';
import { motion, useTransform, type MotionStyle, type MotionValue } from 'framer-motion';
import * as THREE from 'three';
import { buildAssembly } from './hero/assembly';
import { OpticalTraces } from './hero/OpticalTraces';

interface HeroKineticSculptureProps {
  scrollProgress: MotionValue<number>;
  activeLayer: number | null;
}

const restHeight = [-.03,-.515,-.97];
const separation = [.63,.06,-.65];

export function HeroKineticSculpture({scrollProgress, activeLayer}: HeroKineticSculptureProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  const focus = useRef(activeLayer);
  const invalidate = useRef<(() => void) | null>(null);
  useEffect(() => {
    focus.current = activeLayer;
    invalidate.current?.();
  }, [activeLayer]);

  const offset = useTransform(scrollProgress, (value) =>
    1 - 2 * THREE.MathUtils.smoothstep(value, .2, .56));
  const lift = useTransform(scrollProgress, [.2,.56], ['0svh','-3.5svh']);
  const traces = useTransform(scrollProgress, [0,.12,.36], [1,.92,0]);
  const assembled = useTransform(scrollProgress, [.31,.52], [1,0]);
  const separated = useTransform(scrollProgress, [.31,.52], [0,1]);

  useEffect(() => {
    const container = stage.current;
    if (!container || fallback) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference:'low-power' });
    } catch {
      setFallback(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-2.26,2.26,2.26,-2.26,.1,30);
    camera.position.z = 10;
    const {root,layers,tick,focus: light,dispose} = buildAssembly();
    scene.add(root);
    const canvas = renderer.domElement;
    container.appendChild(canvas);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 1024px)');
    const mouse = new THREE.Vector2(), target = new THREE.Vector2();
    const mouseMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || reduced.matches || !desktop.matches) return;
      target.set(2 * e.clientX / window.innerWidth - 1,2 * e.clientY / window.innerHeight - 1);
    };
    const leave = () => target.set(0,0);
    let elapsed = 0, previous = 0, frame = 0;
    let visible = false;
    const {lerp, smoothstep} = THREE.MathUtils;

    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min((now - previous) / 1000,.065);
      previous = now;
      elapsed += dt;
      const still = reduced.matches;
      const time = still ? 0 : elapsed;
      if (still) mouse.set(0,0);
      else mouse.lerp(target, 1 - Math.exp(-dt*5));
      const split = smoothstep(scrollProgress.get(), .20,.61);
      const tilt = .485 + mouse.y*.065 - .104*split;
      const yaw = -.68 + .05*Math.sin(time*.43) + mouse.x*.16 - .17*split;
      root.rotation.set(tilt,yaw,0);
      root.position.y = -.025 - split*.074 + .018*Math.sin(time*1.1);
      root.scale.setScalar(lerp(1,desktop.matches ? .66 : .60,split));

      for (let i=0;i<3;i++) {
        const isFocused = focus.current === i;
        const amount = light[i];
        amount.value = lerp(amount.value, isFocused ? 1 : 0, still ? 1 : 1 - Math.exp(-dt*10));
        layers[i].scale.setScalar(1+.064*amount.value);
        layers[i].position.y = restHeight[i] + separation[i]*split;
      }

      tick(time,split,yaw,tilt);
      renderer.render(scene,camera);
      if (!still) request();
    }

    function request() {
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(() => {
      const w = Math.max(1,container.clientWidth);
      const resolution = Math.min(1440, Math.ceil(w * Math.min(2.5,Math.max(1.68,window.devicePixelRatio))));
      if (canvas.width !== resolution) renderer.setSize(resolution,resolution,false);
      request();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    resize.observe(container);
    observer.observe(container);
    const unsubscribe = scrollProgress.on('change',request);
    function lost() { setFallback(true); }
    canvas.addEventListener('webglcontextlost',lost);
    invalidate.current = request;
    window.addEventListener('pointermove',mouseMove,{passive:true});
    document.addEventListener('pointerleave',leave);
    document.addEventListener('visibilitychange',request);
    reduced.addEventListener('change',request);

    return () => {
      cancelAnimationFrame(frame);
      unsubscribe();
      resize.disconnect();
      observer.disconnect();
      canvas.removeEventListener('webglcontextlost',lost);
      invalidate.current = null;
      window.removeEventListener('pointermove',mouseMove);
      document.removeEventListener('pointerleave',leave);
      document.removeEventListener('visibilitychange',request);
      reduced.removeEventListener('change',request);
      dispose();
      renderer.dispose();
      canvas.remove();
    };
  },[scrollProgress,fallback]);

  return (
    <motion.div aria-hidden="true" className="hero-orbit"
      style={{'--side':offset, '--lift':lift} as MotionStyle}>
      <motion.div className="absolute inset-0" style={{opacity:traces}}><OpticalTraces /></motion.div>
      <div className="hero-optics" ref={stage} />
      {fallback && <>
        <motion.img src="/assets/isometric/levecs-orbit.webp" style={{opacity:assembled}}
          className="absolute inset-0 size-full" alt="" />
        <motion.img src="/assets/isometric/levecs-orbit-split.webp" style={{opacity:separated}}
          className="absolute inset-0 size-full" alt="" />
      </>}
    </motion.div>
  );
}
