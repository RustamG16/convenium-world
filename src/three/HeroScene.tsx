import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles, useGLTF } from "@react-three/drei";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Box3, Vector3, type Group, type Object3D } from "three";
import { gsap } from "../motion/gsap";

const STATION = "./media/models/station.glb";
const SHIP = "./media/models/ships/ship-a.glb";
const SPAN = 2.65; // station fills ~70% of the canvas height at camera z=6, fov 35

/** Centre a model at the origin and scale its longest side to `size`. */
function fit(obj: Object3D, size: number) {
  const box = new Box3().setFromObject(obj);
  const dim = box.getSize(new Vector3());
  const c = box.getCenter(new Vector3());
  const s = size / Math.max(dim.x, dim.y, dim.z);
  return { s, offset: c.multiplyScalar(-s) };
}

function Station({ reduced }: { reduced: boolean }) {
  const { scene } = useGLTF(STATION);
  const model = useMemo(() => scene.clone(true), [scene]);
  const f = useMemo(() => fit(model, SPAN), [model]);
  const spin = useRef<Group>(null);
  useFrame((_, dt) => {
    if (!reduced && spin.current) spin.current.rotation.y += dt * 0.12;
  });
  return (
    <group ref={spin} rotation={[0.18, 0.6, 0]}>
      <primitive object={model} scale={f.s} position={f.offset} />
    </group>
  );
}

function Ship({ radius, speed, phase, tilt, reduced }: { radius: number; speed: number; phase: number; tilt: number; reduced: boolean }) {
  const { scene } = useGLTF(SHIP);
  const model = useMemo(() => scene.clone(true), [scene]);
  const f = useMemo(() => fit(model, 0.55), [model]);
  const g = useRef<Group>(null);
  const t = useRef(phase);
  const place = () => {
    if (!g.current) return;
    g.current.position.set(Math.cos(t.current) * radius, Math.sin(t.current * 0.7) * tilt, Math.sin(t.current) * radius);
    g.current.rotation.y = -t.current + Math.PI;
  };
  useLayoutEffect(place);
  useFrame((_, dt) => {
    if (reduced) return;
    t.current += dt * speed;
    place();
  });
  return (
    <group ref={g}>
      <primitive object={model} scale={f.s} position={f.offset} />
    </group>
  );
}

function Rig({ reduced, onReady }: { reduced: boolean; onReady: () => void }) {
  const outer = useRef<Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    onReady();
    invalidate();
  }, [onReady, invalidate]);
  useEffect(() => {
    if (reduced || !outer.current) return;
    const rx = gsap.quickTo(outer.current.rotation, "x", { duration: 0.8, ease: "power3.out" });
    const ry = gsap.quickTo(outer.current.rotation, "y", { duration: 0.8, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      rx((e.clientY / window.innerHeight - 0.5) * 0.18);
      ry((e.clientX / window.innerWidth - 0.5) * 0.3);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced]);
  return (
    <group ref={outer}>
      <Station reduced={reduced} />
      <Ship radius={2.1} speed={0.22} phase={0} tilt={0.5} reduced={reduced} />
      <Ship radius={2.5} speed={-0.16} phase={2.1} tilt={0.8} reduced={reduced} />
      <Ship radius={1.9} speed={0.28} phase={4.2} tilt={0.3} reduced={reduced} />
      <Sparkles count={120} size={2.2} opacity={0.45} color="#E9C9C0" scale={[6, 4, 6]} speed={reduced ? 0 : 0.3} />
    </group>
  );
}

export default function HeroScene({ reduced, onReady }: { reduced: boolean; onReady: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(!document.hidden);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    const vis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);
  const frameloop = reduced ? "demand" : onScreen && tabVisible ? "always" : "never";
  return (
    <div ref={wrap} className="hero-canvas">
      <Canvas frameloop={frameloop} dpr={[1, 2]} gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 6], fov: 35 }} shadows={false}>
        <ambientLight color="#8D867D" intensity={0.5} />
        <directionalLight color="#FFF1E0" intensity={3} position={[3, 4, 5]} />
        <pointLight color="#d73b3e" intensity={30} position={[-3, -1, -2]} />
        <Rig reduced={reduced} onReady={onReady} />
      </Canvas>
    </div>
  );
}
