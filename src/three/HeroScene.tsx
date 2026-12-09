import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles, useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Box3, CanvasTexture, Color, Euler, Group, Material, Mesh, MeshStandardMaterial, Quaternion, SRGBColorSpace, Vector3, type Object3D,
} from "three";
import { DecalGeometry } from "three/examples/jsm/geometries/DecalGeometry.js";
import { gsap } from "../motion/gsap";
import { LOGO_BARS, LOGO_CHERRY_INDEX } from "../ui/Logo";

const STATION = "./media/models/station.glb";
const SHIP = "./media/models/ships/ship-a.glb";

/** Convenium colours. */
const NOIR = new Color("#1b1717");
const INK = new Color("#241f1f");
const COTTON = new Color("#edebdd");
const CHERRY = new Color("#d73b3e");
const glsl = (c: Color) => `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`;

/** Centre a model at the origin and scale its longest side to `size`. */
function fit(obj: Object3D, size: number) {
  const box = new Box3().setFromObject(obj);
  const dim = box.getSize(new Vector3());
  const c = box.getCenter(new Vector3());
  const s = size / Math.max(dim.x, dim.y, dim.z);
  return { s, offset: c.multiplyScalar(-s) };
}

let logged = false;
/**
 * The ship has one material (an "Atlas" colour texture). Remap its colours in the shader:
 * dark atlas areas to noir/ink, light areas to cotton, saturated warm areas (the orange fur) to cherry with a cherry glow.
 */
function brand(src: Material): Material {
  const m = (src as MeshStandardMaterial).clone();
  if (import.meta.env.DEV && !logged) {
    logged = true;
    console.info("[ship] material", src.name, (src as MeshStandardMaterial).color?.getHexString(), "map:", !!(src as MeshStandardMaterial).map);
  }
  m.color.set("#ffffff");
  m.roughness = 0.42;
  m.metalness = 0.35;
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        vec3 cvC = diffuseColor.rgb;
        float cvMx = max(cvC.r, max(cvC.g, cvC.b));
        float cvMn = min(cvC.r, min(cvC.g, cvC.b));
        float cvLum = dot(cvC, vec3(0.2126, 0.7152, 0.0722));
        float cvSat = (cvMx - cvMn) / max(cvMx, 0.001);
        float cvWarm = step(cvC.b + 0.02, cvC.r);
        float cvCherry = smoothstep(0.35, 0.6, cvSat) * cvWarm * smoothstep(0.02, 0.1, cvMx);
        float cvCotton = smoothstep(0.35, 0.7, cvLum) * (1.0 - cvCherry);
        vec3 cvCol = mix(${glsl(NOIR)}, ${glsl(INK)}, smoothstep(0.0, 0.3, cvLum));
        cvCol = mix(cvCol, ${glsl(COTTON)}, cvCotton);
        cvCol = mix(cvCol, mix(${glsl(INK)}, ${glsl(CHERRY)}, 0.10) * 1.25, cvCherry);
        diffuseColor.rgb = cvCol;`,
      )
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n        totalEmissiveRadiance += ${glsl(CHERRY)} * cvCherry * 0.05;`);
  };
  m.customProgramCacheKey = () => "convenium-ship";
  return m;
}

/** The mark as a transparent canvas texture, from the favicon geometry. */
function logoTexture() {
  const S = 512;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const ctx = cv.getContext("2d")!;
  LOGO_BARS.forEach(([y, h], i) => {
    ctx.fillStyle = i === LOGO_CHERRY_INDEX ? "#D73B3E" : "#EDEBDD";
    ctx.fillRect(0, (y / 100) * S, S, Math.max(1.5, (h / 100) * S));
  });
  const t = new CanvasTexture(cv);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Cloned, recoloured ship. `logo` projects the mark onto the top of the hull. */
function useShip(logo: boolean) {
  const { scene } = useGLTF(SHIP);
  return useMemo(() => {
    const model = scene.clone(true);
    let hull: Mesh | null = null;
    model.traverse((o) => {
      const mesh = o as Mesh;
      if (mesh.isMesh) {
        mesh.material = brand(mesh.material as Material);
        hull ??= mesh;
      }
    });
    model.updateMatrixWorld(true);
    const box = new Box3().setFromObject(model);
    const dim = box.getSize(new Vector3());
    const ctr = box.getCenter(new Vector3());
    const longX = dim.x >= dim.z;
    if (logo && hull) {
      const w = Math.max(dim.x, dim.z) * 0.34;
      const q = new Quaternion().setFromEuler(new Euler(-Math.PI / 2, 0, 0));
      if (!longX) q.multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), Math.PI / 2));
      const pos = new Vector3(ctr.x, box.max.y - dim.y * 0.25, ctr.z);
      const geo = new DecalGeometry(hull, pos, new Euler().setFromQuaternion(q), new Vector3(w, w, dim.y * 0.5));
      const tex = logoTexture();
      const mat = new MeshStandardMaterial({
        map: tex, emissiveMap: tex, emissive: new Color("#ffffff"), emissiveIntensity: 0.3, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -4, roughness: 0.6, metalness: 0.2,
      });
      model.add(new Mesh(geo, mat));
    }
    return { model, longX, f: fit(model, 1) };
  }, [scene, logo]);
}

type ShipData = ReturnType<typeof useShip>;
function ShipPrim({ ship, size }: { ship: ShipData; size: number }) {
  return <primitive object={ship.model} scale={ship.f.s * size} position={ship.f.offset.clone().multiplyScalar(size)} />;
}

function Station({ reduced }: { reduced: boolean }) {
  const { scene } = useGLTF(STATION);
  const model = useMemo(() => scene.clone(true), [scene]);
  const f = useMemo(() => fit(model, 1.5), [model]);
  const g = useRef<Group>(null);
  const viewport = useThree((s) => s.viewport);
  useFrame((_, dt) => {
    if (!g.current) return;
    g.current.position.set(-viewport.width * 0.02, 1.0, -3.5);
    if (!reduced) g.current.rotation.y += dt * 0.1;
  });
  return (
    <group ref={g} rotation={[0.18, 0.6, 0]}>
      <primitive object={model} scale={f.s} position={f.offset} />
    </group>
  );
}

function HeroShip({ reduced }: { reduced: boolean }) {
  const ship = useShip(true);
  const longX = ship.longX;
  const g = useRef<Group>(null);
  const t = useRef(0);
  const viewport = useThree((s) => s.viewport);
  const place = () => {
    if (!g.current) return;
    g.current.position.set(viewport.width * 0.25, 0.1 + Math.sin(t.current * 0.9) * 0.07, 0);
    g.current.rotation.set(0.3, (longX ? -0.55 : Math.PI / 2 - 0.55), Math.sin(t.current * 0.7) * 0.06);
  };
  useEffect(place);
  useFrame((_, dt) => {
    if (reduced) return;
    t.current += dt;
    place();
  });
  return (
    <group ref={g}>
      <ShipPrim ship={ship} size={2.5} />
    </group>
  );
}

function Drifter({ x, y, z, size, phase, reduced }: { x: number; y: number; z: number; size: number; phase: number; reduced: boolean }) {
  const g = useRef<Group>(null);
  const t = useRef(phase);
  const viewport = useThree((s) => s.viewport);
  const ship = useShip(false);
  const place = () => {
    g.current?.position.set(viewport.width * x + Math.sin(t.current * 0.4) * 0.35, y + Math.sin(t.current * 0.6) * 0.1, z);
  };
  useEffect(place);
  useFrame((_, dt) => {
    if (reduced) return;
    t.current += dt;
    place();
  });
  return (
    <group ref={g} rotation={[0.1, -0.6, 0]}>
      <ShipPrim ship={ship} size={size} />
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
    const rx = gsap.quickTo(outer.current.rotation, "x", { duration: 0.9, ease: "power3.out" });
    const ry = gsap.quickTo(outer.current.rotation, "y", { duration: 0.9, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      rx((e.clientY / window.innerHeight - 0.5) * 0.12);
      ry((e.clientX / window.innerWidth - 0.5) * 0.22);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced]);
  return (
    <group ref={outer}>
      <Station reduced={reduced} />
      <HeroShip reduced={reduced} />
      <Drifter x={0.34} y={1.25} z={-4.5} size={0.3} phase={0} reduced={reduced} />
      <Drifter x={0.06} y={-0.2} z={-6} size={0.22} phase={2.4} reduced={reduced} />
      <Sparkles count={120} size={2.2} opacity={0.45} color="#E9C9C0" scale={[9, 5, 6]} speed={reduced ? 0 : 0.3} />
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
        <ambientLight color="#8D867D" intensity={0.6} />
        <directionalLight color="#FFF1E0" intensity={3} position={[3, 4, 5]} />
        <pointLight color="#d73b3e" intensity={90} position={[4, 1.5, -3]} />
        <Rig reduced={reduced} onReady={onReady} />
      </Canvas>
    </div>
  );
}
