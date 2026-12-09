/**
 * The live universe, ported from the hub's UniverseView (convenium-hub origin/main, src/app/system/universe):
 * orbit camera, star field, key light at the centre, asteroid belt, bloom and vignette, the station model and the
 * camera flight to a selected world. Here every app is a SHIP docked around the station (ship GLB tinted with the app
 * colour). Worlds come from content.worlds. The scene lives in the page's universe window (it fills its parent).
 */
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { OrbitControls, Sparkles, useGLTF } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import type { World } from "../content";
import { EmblemTile } from "../ui";
import { asset } from "../hooks";
import { DOCK_RADIUS, layoutShips, RING_STRETCH, SHIP_FIT, STATION_FIT, type ShipPlace } from "./layout";

export interface IntroState {
  /** 0 = camera at the far pose, 1 = at the overview. Driven by the handover timeline. */
  k: number;
}

const BG = "#0F0C0C";
const overviewPos = (aspect: number) => (aspect > 1.45 ? new THREE.Vector3(0, 15, 23.5) : new THREE.Vector3(0, 19, 30));
const FAR_POS = new THREE.Vector3(0, 46, 70);
const UP = new THREE.Vector3(0, 1, 0);
const STATION_URL = asset("media/models/station.glb");
const SHIP_URL = asset("media/models/ships/ship-a.glb");
const STATION_RADIUS = STATION_FIT / 2;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

function mulberry(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Starfield({ count }: { count: number }) {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const rand = mulberry(7);
    const warm = new THREE.Color("#EDEBDD");
    const cool = new THREE.Color("#E9C9C0");
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const r = 60 + rand() * 120;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.7;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      tmp.copy(warm).lerp(cool, rand()).multiplyScalar(0.45 + rand() * 0.55);
      col.set([tmp.r, tmp.g, tmp.b], i * 3);
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.32} sizeAttenuation vertexColors transparent opacity={0.9} depthWrite={false} />
    </points>
  );
}

function useGlowTexture(color: string) {
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, color);
    g.addColorStop(0.25, color.replace("1)", "0.45)"));
    g.addColorStop(1, color.replace("1)", "0)"));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [color]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function OrbitLine({ radius, color, opacity }: { radius: number; color: string; opacity: number }) {
  const geometry = useMemo(() => {
    const pts = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2).getPoints(180).map((p) => new THREE.Vector3(p.x, 0, p.y));
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [radius]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <lineLoop geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
    </lineLoop>
  );
}

const BELT = 40;
function AsteroidBelt({ inner, outer }: { inner: number; outer: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1, 0);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const rand = mulberry(11);
    for (let i = 0; i < pos.count; i++) pos.setXYZ(i, pos.getX(i) * (0.75 + rand() * 0.5), pos.getY(i) * (0.6 + rand() * 0.5), pos.getZ(i) * (0.75 + rand() * 0.5));
    g.computeVertexNormals();
    return g;
  }, []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5E5450", roughness: 0.9, metalness: 0.1, flatShading: true }), []);
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const rand = mulberry(23);
    const o = new THREE.Object3D();
    for (let i = 0; i < BELT; i++) {
      const a = rand() * Math.PI * 2;
      const r = inner + rand() * (outer - inner);
      o.position.set(Math.cos(a) * r, (rand() - 0.5) * 1.4, Math.sin(a) * r);
      o.rotation.set(rand() * 3, rand() * 3, rand() * 3);
      o.scale.setScalar(0.08 + rand() * 0.22);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }, [inner, outer]);
  return <instancedMesh ref={mesh} args={[geometry, material, BELT]} frustumCulled={false} />;
}

function AshModel({ url, fit, color, emissive }: { url: string; fit: number; color: string; emissive: string }) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        const src = mesh.material as THREE.MeshStandardMaterial;
        mesh.material = new THREE.MeshStandardMaterial({ map: src.map ?? null, color, metalness: 0.55, roughness: 0.5, emissive });
      }
    });
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    clone.position.sub(box.getCenter(new THREE.Vector3()));
    const wrap = new THREE.Group();
    wrap.add(clone);
    wrap.scale.setScalar(fit / (Math.max(size.x, size.y, size.z) || 1));
    return wrap;
  }, [scene, fit, color, emissive]);
  useEffect(() => () => model.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) (m.material as THREE.Material).dispose(); }), [model]);
  return <primitive object={model} />;
}

function ProceduralStation() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.9, 0.24, 12, 48]} /><meshStandardMaterial color="#8A7F78" metalness={0.8} roughness={0.4} /></mesh>
      <mesh><cylinderGeometry args={[0.45, 0.45, 2.8, 16]} /><meshStandardMaterial color="#5E5450" metalness={0.8} roughness={0.4} /></mesh>
    </group>
  );
}

function Station({ turn, hovered, onSelect, onHover }: { turn: boolean; hovered: boolean; onSelect(id: string): void; onHover(id: string | null): void }) {
  const spin = useRef<THREE.Group>(null);
  const halo = useGlowTexture("rgba(205,83,91,1)");
  const { invalidate } = useThree();
  useEffect(() => invalidate(), [hovered, invalidate]);
  useFrame((_, d) => {
    if (turn && spin.current) spin.current.rotation.y += d * 0.12;
  });
  const handlers = {
    onClick: (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect("station"); },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); onHover("station"); document.body.style.cursor = "pointer"; },
    onPointerOut: () => { onHover(null); document.body.style.cursor = ""; },
  };
  return (
    <group>
      <sprite scale={[16, 16, 1]}>
        <spriteMaterial map={halo} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={hovered ? 0.8 : 0.5} />
      </sprite>
      <group ref={spin}>
        <Suspense fallback={<ProceduralStation />}>
          <AshModel url={STATION_URL} fit={STATION_FIT} color="#8A7F78" emissive="#120E0D" />
        </Suspense>
      </group>
      <mesh visible={false} {...handlers}><sphereGeometry args={[STATION_RADIUS + 0.5, 12, 12]} /></mesh>
    </group>
  );
}

const rgba = (hex: string, a = 1) => {
  const c = new THREE.Color(hex);
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`;
};

interface ShipProps {
  world: World;
  place: ShipPlace;
  selected: boolean;
  hovered: boolean;
  dimmed: boolean;
  onSelect(id: string): void;
  onHover(id: string | null): void;
}

/** One app as a ship: the ship GLB tinted with the app colour, docked on the ring. */
function Ship({ world, place, selected, hovered, dimmed, onSelect, onHover }: ShipProps) {
  const bob = useRef<THREE.Group>(null);
  const { invalidate } = useThree();
  const { scene } = useGLTF(SHIP_URL);
  const halo = useGlowTexture(rgba(world.color, 1));
  const hl = useRef(0);
  const fade = useRef(1);
  const { model, mats } = useMemo(() => {
    const tint = new THREE.Color(world.color).lerp(new THREE.Color("#ffffff"), 0.18);
    const glow = new THREE.Color(world.color).multiplyScalar(0.22);
    const mats: THREE.MeshStandardMaterial[] = [];
    const clone = scene.clone(true);
    clone.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        const src = mesh.material as THREE.MeshStandardMaterial;
        const m = new THREE.MeshStandardMaterial({ map: src.map ?? null, color: tint, metalness: 0.45, roughness: 0.5, emissive: glow, transparent: true });
        mats.push(m);
        mesh.material = m;
      }
    });
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    clone.position.sub(box.getCenter(new THREE.Vector3()));
    const wrap = new THREE.Group();
    wrap.add(clone);
    wrap.scale.setScalar(place.size / (Math.max(size.x, size.y, size.z) || 1));
    return { model: wrap, mats };
  }, [scene, world.color, place.size]);
  useEffect(() => () => mats.forEach((m) => m.dispose()), [mats]);
  useEffect(() => invalidate(), [hovered, selected, dimmed, invalidate]);
  const haloMat = useRef<THREE.SpriteMaterial>(null);
  useFrame(({ clock }, delta) => {
    const target = selected ? 1 : hovered ? 0.6 : 0;
    const wantFade = dimmed ? 0.22 : 1;
    const k = Math.min(1, delta * 8);
    hl.current += (target - hl.current) * k;
    fade.current += (wantFade - fade.current) * k;
    if (Math.abs(target - hl.current) < 0.004) hl.current = target;
    if (Math.abs(wantFade - fade.current) < 0.004) fade.current = wantFade;
    for (const m of mats) {
      m.emissiveIntensity = 1 + hl.current * 2.2;
      m.opacity = fade.current;
    }
    if (haloMat.current) haloMat.current.opacity = (0.1 + hl.current * 0.45) * fade.current;
    if (bob.current) {
      const t = clock.elapsedTime + place.angle * 3;
      bob.current.position.y = Math.sin(t * 0.7) * 0.14;
      bob.current.rotation.z = Math.sin(t * 0.5) * 0.035;
    }
    if (hl.current !== target || fade.current !== wantFade) invalidate();
  });
  const handlers = {
    onClick: (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect(world.id); },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); onHover(world.id); document.body.style.cursor = "pointer"; },
    onPointerOut: () => { onHover(null); document.body.style.cursor = ""; },
  };
  return (
    <group position={place.position} rotation={[0, -place.angle + Math.PI / 2, 0]}>
      <sprite scale={[place.size * 2.0, place.size * 2.0, 1]}>
        <spriteMaterial ref={haloMat} map={halo} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.16} />
      </sprite>
      <group ref={bob}>
        <primitive object={model} />
      </group>
      <mesh visible={false} {...handlers}><sphereGeometry args={[place.size * 0.8, 12, 12]} /></mesh>
    </group>
  );
}

/** A thin docking line from the station to each ship. */
function Tether({ to, color, dimmed }: { to: [number, number, number]; color: string; dimmed: boolean }) {
  const geometry = useMemo(() => {
    const v = new THREE.Vector3(...to);
    const dir = v.clone().normalize();
    return new THREE.BufferGeometry().setFromPoints([dir.clone().multiplyScalar(STATION_RADIUS * 0.9), v.clone().sub(dir.multiplyScalar(SHIP_FIT * 0.55))]);
  }, [to]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={dimmed ? 0.06 : 0.32} depthWrite={false} />
    </lineSegments>
  );
}

/** Camera: the first approach (far to overview), then the flight to a selected ship, framed left of the details panel. */
function CameraRig({ target, reduced, intro, interactive }: { target: { id: string; place: ShipPlace | null } | null; reduced: boolean; intro: IntroState; interactive: boolean }) {
  const { camera, controls, invalidate, size } = useThree() as unknown as { camera: THREE.PerspectiveCamera; controls: { target: THREE.Vector3; update(): void; addEventListener(t: string, f: () => void): void; removeEventListener(t: string, f: () => void): void; enabled: boolean } | null; invalidate(): void; size: { width: number; height: number } };
  const flight = useRef<{ start: number; fromPos: THREE.Vector3; fromTarget: THREE.Vector3; toPos: THREE.Vector3; toTarget: THREE.Vector3 } | null>(null);
  const shift = useRef(0);
  const id = target?.id ?? null;
  const aspect = size.width / Math.max(1, size.height);
  useEffect(() => {
    if (!controls || intro.k < 1) return;
    const toPos = new THREE.Vector3();
    const toTarget = new THREE.Vector3();
    if (!target) {
      toTarget.set(0, 0, 0);
      toPos.copy(overviewPos(aspect));
    } else {
      const p = new THREE.Vector3(...(target.place?.position ?? [0, 0, 0]));
      const outward = target.place ? p.clone().setY(0).normalize() : new THREE.Vector3(0.35, 0, 0.94);
      const dist = target.place ? target.place.size * 1.9 + 2.6 : STATION_FIT * 1.55 + 3;
      toTarget.copy(p);
      toPos.copy(p).addScaledVector(outward, dist).add(new THREE.Vector3(0, dist * 0.34, 0));
    }
    if (reduced) {
      camera.position.copy(toPos);
      controls.target.copy(toTarget);
      controls.update();
      flight.current = null;
    } else {
      flight.current = { start: 0, fromPos: camera.position.clone(), fromTarget: controls.target.clone(), toPos, toTarget };
    }
    invalidate();
    const cancel = () => { flight.current = null; };
    controls.addEventListener("start", cancel);
    return () => controls.removeEventListener("start", cancel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, controls, reduced, interactive]);
  useFrame(() => {
    if (!controls) return;
    if (intro.k < 1) {
      camera.position.lerpVectors(FAR_POS, overviewPos(aspect), intro.k);
      controls.target.set(0, 0, 0);
      controls.enabled = false;
      invalidate();
      camera.lookAt(0, 0, 0);
      return;
    }
    controls.enabled = true;
    const f = flight.current;
    if (f) {
      if (!f.start) f.start = performance.now();
      const e = easeOut(Math.min(1, (performance.now() - f.start) / 1100));
      camera.position.lerpVectors(f.fromPos, f.toPos, e);
      controls.target.lerpVectors(f.fromTarget, f.toTarget, e);
      if (e >= 1) flight.current = null;
      else invalidate();
    }
    controls.update();
    // with a details panel open, centre the scene in the free area on its left (view offset, in pixels)
    const panel = Math.min(360, size.width - 48) + 24;
    const want = target ? Math.min(panel, size.width * 0.55) / 2 : 0;
    if (Math.abs(want - shift.current) > 0.4) {
      shift.current += (want - shift.current) * 0.2;
      invalidate();
    } else shift.current = want;
    if (shift.current > 0.4) camera.setViewOffset(size.width, size.height, shift.current, 0, size.width, size.height);
    else if (camera.view?.enabled) camera.clearViewOffset();
  });
  return null;
}

/** DOM labels (real buttons) follow their worlds. */
function LabelProjector({ places, labels }: { places: Map<string, ShipPlace>; labels: React.RefObject<Map<string, HTMLElement>> }) {
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, size }) => {
    labels.current?.forEach((el, id) => {
      const place = places.get(id);
      // worlds behind the centre carry their label above, so it never covers a world in front of them
      const above = !!place && place.position[2] < -1;
      const pos = place ? [place.position[0], place.position[1] + (above ? place.size * 0.5 + 0.5 : -place.size * 0.5 - 0.9), place.position[2]] : [0, -STATION_RADIUS - 0.5, 0];
      v.set(pos[0], pos[1], pos[2]).project(camera);
      const behind = v.z > 1;
      el.style.transform = `translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px) translate(-50%, ${above ? "-100%" : "0"})`;
      el.style.visibility = behind || el.dataset.hidden === "1" ? "hidden" : "visible";
      el.style.zIndex = String(Math.round(20 + (1 - v.z) * 1000));
    });
  });
  return null;
}

function IdleTick({ on }: { on: boolean }) {
  const { invalidate } = useThree();
  useEffect(() => {
    if (!on) return;
    const t = setInterval(invalidate, 50);
    return () => clearInterval(t);
  }, [on, invalidate]);
  return null;
}

export interface UniverseProps {
  worlds: World[];
  selected: string | null;
  onSelect(id: string | null): void;
  intro: IntroState;
  interactive: boolean;
  /** false while the window is out of view: the scene stops drawing. */
  active: boolean;
  onContextLost(): void;
}

export default function Universe({ worlds, selected, onSelect, intro, interactive, active, onContextLost }: UniverseProps) {
  const ships = useMemo(() => worlds.filter((w) => w.id !== "station"), [worlds]);
  const placeById = useMemo(() => layoutShips(ships.map((w) => ({ slug: w.id }))), [ships]);
  const [hovered, setHovered] = useState<string | null>(null);
  const [hidden, setHidden] = useState(document.hidden);
  const labels = useRef(new Map<string, HTMLElement>());
  const narrow = window.innerWidth < 768;
  const reduced = false;
  const run = !hidden && active;

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const target = selected ? { id: selected, place: placeById.get(selected) ?? null } : null;
  const all = worlds;

  return (
    <div className="universe" data-testid="universe-stage">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={run ? "demand" : "never"}
        camera={{ position: FAR_POS.toArray(), fov: narrow ? 55 : 42, near: 0.1, far: 500 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
        onCreated={({ gl, invalidate }) => {
          gl.setClearColor(BG);
          for (const ms of [150, 600, 1500]) setTimeout(() => invalidate(), ms);
          gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); onContextLost(); });
        }}
        onPointerMissed={() => onSelect(null)}
        aria-hidden="true"
        tabIndex={-1}
      >
        <fog attach="fog" args={[BG, 45, 140]} />
        <ambientLight intensity={0.3} color="#B9ACA4" />
        <pointLight position={[0, 2, 0]} intensity={90} distance={0} decay={1.5} color="#FFE4D6" />
        <directionalLight position={[12, 16, 10]} intensity={0.7} color="#FFF1E6" />
        <Starfield count={narrow ? 2200 : 4200} />
        <Sparkles count={160} scale={[46, 3, 46]} size={2.2} speed={0} opacity={0.45} color="#E9C9C0" noise={0.6} />
        <group scale={[RING_STRETCH[0], 1, RING_STRETCH[1]]}>
          <AsteroidBelt inner={DOCK_RADIUS + 3} outer={DOCK_RADIUS + 4.6} />
          <OrbitLine radius={DOCK_RADIUS} color="#6A5A58" opacity={0.3} />
        </group>
        <Station turn hovered={hovered === "station"} onSelect={onSelect} onHover={setHovered} />
        {ships.map((w) => {
          const place = placeById.get(w.id);
          if (!place) return null;
          const dimmed = selected !== null && selected !== w.id;
          return (
            <group key={w.id}>
              <Tether to={place.position} color={w.color} dimmed={dimmed} />
              <Ship world={w} place={place} selected={selected === w.id} hovered={hovered === w.id} dimmed={dimmed} onSelect={onSelect} onHover={setHovered} />
            </group>
          );
        })}
        <OrbitControls makeDefault enablePan={false} enableZoom={false} enableDamping dampingFactor={0.08} rotateSpeed={0.5} minPolarAngle={0.3} maxPolarAngle={1.42} />
        <CameraRig target={target} reduced={reduced} intro={intro} interactive={interactive} />
        <LabelProjector places={placeById} labels={labels} />
        <IdleTick on={run} />
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={1.02} luminanceSmoothing={0.12} intensity={0.7} />
          <Vignette eskil={false} offset={0.25} darkness={0.55} />
        </EffectComposer>
      </Canvas>
      <div className="labels">
        {all.map((w) => (
          <div
            key={w.id}
            ref={(el) => { if (el) labels.current.set(w.id, el); else labels.current.delete(w.id); }}
            data-hidden={selected !== null ? "1" : "0"}
            className="label-pos"
          >
            <button
              type="button"
              data-world={w.id}
              tabIndex={selected !== null || !interactive ? -1 : 0}
              className="world-label"
              data-hover={hovered === w.id || undefined}
              style={{ ["--c" as string]: w.color }}
              onClick={() => onSelect(w.id)}
              onFocus={() => setHovered(w.id)}
              onBlur={() => setHovered(null)}
              onMouseEnter={() => setHovered(w.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <EmblemTile name={w.emblem} color={w.color} size={32} />
              <span className="wl-text">
                <span className="wl-n">{w.name}</span>
                <span className="wl-s" data-state={w.state}>{w.state}</span>
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

useGLTF.preload(STATION_URL);
useGLTF.preload(SHIP_URL);
