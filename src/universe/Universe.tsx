/**
 * The live universe, ported from the hub's UniverseView (convenium-hub origin/main, src/app/system/universe):
 * orbit camera, star field, key light at the centre, planet shaders with atmosphere, orbit lines, asteroid belt,
 * bloom and vignette, the station model, and the camera flight to a selected world. Worlds come from content.worlds.
 */
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { OrbitControls, Sparkles, useGLTF } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import type { World } from "../content";
import { EmblemTile } from "../ui";
import { asset } from "../hooks";
import { atmosphereFragment, planetFragment, planetVertex } from "./shaders";
import { layoutWorlds, ORBITS, type WorldPlace } from "./layout";

export interface IntroState {
  /** 0 = camera at the far pose, 1 = at the overview. Driven by the handover timeline. */
  k: number;
}

const BG = "#0F0C0C";
const OVERVIEW_POS = window.innerWidth / window.innerHeight > 1.5 ? new THREE.Vector3(0, 15, 21.5) : new THREE.Vector3(0, 19, 27);
const FAR_POS = new THREE.Vector3(0, 46, 70);
const UP = new THREE.Vector3(0, 1, 0);
const STATION_URL = asset("media/models/station.glb");
const SHIP_URL = asset("media/models/ships/ship-a.glb");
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
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.9, 0.12, 12, 48]} /><meshStandardMaterial color="#8A7F78" metalness={0.8} roughness={0.4} /></mesh>
      <mesh><cylinderGeometry args={[0.22, 0.22, 1.4, 16]} /><meshStandardMaterial color="#5E5450" metalness={0.8} roughness={0.4} /></mesh>
    </group>
  );
}

const STATION_PLACE = { size: 2.4 };

function Station({ turn, hovered, onSelect, onHover }: { turn: boolean; hovered: boolean; onSelect(id: string): void; onHover(id: string | null): void }) {
  const spin = useRef<THREE.Group>(null);
  const halo = useGlowTexture("rgba(205,83,91,1)");
  const { invalidate } = useThree();
  useEffect(() => invalidate(), [hovered, invalidate]);
  useFrame((_, d) => {
    if (turn && spin.current) spin.current.rotation.y += d * 0.15;
  });
  const handlers = {
    onClick: (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect("station"); },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); onHover("station"); document.body.style.cursor = "pointer"; },
    onPointerOut: () => { onHover(null); document.body.style.cursor = ""; },
  };
  return (
    <group>
      <sprite scale={[9, 9, 1]}>
        <spriteMaterial map={halo} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={hovered ? 0.8 : 0.55} />
      </sprite>
      <group ref={spin}>
        <Suspense fallback={<ProceduralStation />}>
          <AshModel url={STATION_URL} fit={4.2} color="#8A7F78" emissive="#120E0D" />
        </Suspense>
      </group>
      <group position={[2.9, 0.7, 1.6]} rotation={[0, -0.7, 0.08]}>
        <Suspense fallback={null}>
          <AshModel url={SHIP_URL} fit={1.7} color="#A79B92" emissive="#1A1412" />
        </Suspense>
      </group>
      <mesh visible={false} {...handlers}><sphereGeometry args={[3.2, 12, 12]} /></mesh>
    </group>
  );
}

interface WorldProps {
  world: World;
  place: WorldPlace;
  selected: boolean;
  hovered: boolean;
  dimmed: boolean;
  turn: boolean;
  onSelect(id: string): void;
  onHover(id: string | null): void;
}

function Planet({ world, place, selected, hovered, dimmed, turn, onSelect, onHover }: WorldProps) {
  const body = useRef<THREE.Mesh>(null);
  const { invalidate } = useThree();
  const color = useMemo(() => new THREE.Color(world.color), [world.color]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: planetVertex,
        fragmentShader: planetFragment,
        uniforms: {
          uColor: { value: color },
          uDeep: { value: color.clone().multiplyScalar(0.18) },
          uSeed: { value: (world.id.charCodeAt(0) % 17) * 1.3 },
          uTime: { value: 0 },
          uStyle: { value: place.style },
          uHighlight: { value: 0 },
        },
      }),
    [color, world.id, place.style],
  );
  const atmosphere = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: planetVertex,
        fragmentShader: atmosphereFragment,
        uniforms: { uColor: { value: color }, uStrength: { value: 0.55 } },
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [color],
  );
  useEffect(() => () => { material.dispose(); atmosphere.dispose(); }, [material, atmosphere]);
  useEffect(() => invalidate(), [hovered, selected, dimmed, invalidate]);
  useFrame((_, delta) => {
    if (turn && body.current) body.current.rotation.y += delta * 0.05;
    const u = material.uniforms.uHighlight!;
    const target = selected ? 1 : hovered ? 0.6 : 0;
    const next = u.value + (target - u.value) * Math.min(1, delta * 10);
    if (Math.abs(target - next) > 0.002) invalidate();
    u.value = Math.abs(target - next) <= 0.002 ? target : next;
    atmosphere.uniforms.uStrength!.value = (dimmed ? 0.25 : 0.45) + u.value * 0.5;
  });
  const handlers = {
    onClick: (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect(world.id); },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); onHover(world.id); document.body.style.cursor = "pointer"; },
    onPointerOut: () => { onHover(null); document.body.style.cursor = ""; },
  };
  return (
    <group position={place.position}>
      <mesh ref={body} material={material} {...handlers}><sphereGeometry args={[place.size, 48, 48]} /></mesh>
      <mesh material={atmosphere} scale={1.16}><sphereGeometry args={[place.size, 32, 32]} /></mesh>
      {place.ring && (
        <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
          <ringGeometry args={[place.size * 1.45, place.size * 2.05, 96]} />
          <meshBasicMaterial color={world.color} transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      )}
      <mesh visible={false} {...handlers}><sphereGeometry args={[Math.max(place.size * 1.6, 1.4), 12, 12]} /></mesh>
    </group>
  );
}

/** Camera: the handover dash (far to overview), then the flight to a selected world. */
function CameraRig({ target, reduced, intro, interactive }: { target: { id: string; place: WorldPlace | null } | null; reduced: boolean; intro: IntroState; interactive: boolean }) {
  const { camera, controls, invalidate } = useThree() as unknown as { camera: THREE.PerspectiveCamera; controls: { target: THREE.Vector3; update(): void; addEventListener(t: string, f: () => void): void; removeEventListener(t: string, f: () => void): void; enabled: boolean } | null; invalidate(): void };
  const flight = useRef<{ start: number; fromPos: THREE.Vector3; fromTarget: THREE.Vector3; toPos: THREE.Vector3; toTarget: THREE.Vector3 } | null>(null);
  const id = target?.id ?? null;
  useEffect(() => {
    if (!controls || intro.k < 1) return;
    const toPos = new THREE.Vector3();
    const toTarget = new THREE.Vector3();
    if (!target) {
      toTarget.set(0, 0, 0);
      toPos.copy(OVERVIEW_POS);
    } else {
      const p = new THREE.Vector3(...(target.place?.position ?? [0, 0, 0]));
      const size = target.place?.size ?? STATION_PLACE.size;
      const outward = target.place ? p.clone().setY(0).normalize() : new THREE.Vector3(0.6, 0, 0.8);
      const tangent = new THREE.Vector3(-outward.z, 0, outward.x);
      const dist = size * 6.2 + 2.5;
      toTarget.copy(p);
      toPos.copy(p).addScaledVector(outward, dist).add(new THREE.Vector3(0, dist * 0.42, 0)).addScaledVector(tangent, dist * 0.35);
      const right = p.clone().sub(toPos).cross(UP).normalize().multiplyScalar(dist * 0.34);
      toPos.add(right);
      toTarget.add(right);
    }
    if (reduced) {
      camera.position.copy(toPos);
      controls.target.copy(toTarget);
      controls.update();
      flight.current = null;
    } else {
      flight.current = { start: performance.now(), fromPos: camera.position.clone(), fromTarget: controls.target.clone(), toPos, toTarget };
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
      const e = intro.k;
      camera.position.lerpVectors(FAR_POS, OVERVIEW_POS, e);
      controls.target.set(0, 0, 0);
      controls.enabled = false;
      invalidate();
      camera.lookAt(0, 0, 0);
      return;
    }
    controls.enabled = true;
    const f = flight.current;
    if (f) {
      const e = easeOut(Math.min(1, (performance.now() - f.start) / 1100));
      camera.position.lerpVectors(f.fromPos, f.toPos, e);
      controls.target.lerpVectors(f.fromTarget, f.toTarget, e);
      if (e >= 1) flight.current = null;
      else invalidate();
    }
    controls.update();
  });
  return null;
}

/** DOM labels (real buttons) follow their worlds. */
function LabelProjector({ places, labels }: { places: Map<string, WorldPlace>; labels: React.RefObject<Map<string, HTMLElement>> }) {
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, size }) => {
    labels.current?.forEach((el, id) => {
      const place = places.get(id);
      // worlds behind the centre carry their label above, so it never covers a world in front of them
      const above = !!place && place.position[2] < -1;
      const pos = place ? [place.position[0], place.position[1] + (above ? place.size + 0.9 : -place.size - 0.9), place.position[2]] : [0, -STATION_PLACE.size - 0.4, 0];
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
    const t = setInterval(invalidate, 66);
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
  onContextLost(): void;
}

export default function Universe({ worlds, selected, onSelect, intro, interactive, onContextLost }: UniverseProps) {
  const planets = useMemo(() => worlds.filter((w) => w.id !== "station"), [worlds]);
  const places = useMemo(() => layoutWorlds(planets.map((w) => ({ slug: w.id }))), [planets]);
  const placeById = useMemo(() => {
    const m = new Map<string, WorldPlace>();
    places.forEach((p, slug) => m.set(slug, p));
    return m;
  }, [places]);
  const [hovered, setHovered] = useState<string | null>(null);
  const [hidden, setHidden] = useState(document.hidden);
  const labels = useRef(new Map<string, HTMLElement>());
  const narrow = window.innerWidth < 768;
  const reduced = false;
  const outer = Math.max(...ORBITS) + 2.6;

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
        frameloop={hidden ? "never" : "demand"}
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
        <ambientLight intensity={0.22} color="#B9ACA4" />
        <pointLight position={[0, 0, 0]} intensity={60} distance={0} decay={1.6} color="#FFE4D6" />
        <directionalLight position={[12, 16, 10]} intensity={0.45} color="#FFF1E6" />
        <Starfield count={narrow ? 2200 : 4200} />
        <Sparkles count={160} scale={[46, 3, 46]} size={2.2} speed={0} opacity={0.45} color="#E9C9C0" noise={0.6} />
        <AsteroidBelt inner={outer - 1.6} outer={outer} />
        <Station turn hovered={hovered === "station"} onSelect={onSelect} onHover={setHovered} />
        {ORBITS.map((r) => (<OrbitLine key={r} radius={r} color="#4A3F3F" opacity={0.28} />))}
        {planets.map((w) => {
          const place = places.get(w.id);
          if (!place) return null;
          return <Planet key={w.id} world={w} place={place} selected={selected === w.id} hovered={hovered === w.id} dimmed={selected !== null && selected !== w.id} turn onSelect={onSelect} onHover={setHovered} />;
        })}
        <OrbitControls makeDefault enablePan={false} enableZoom={false} enableDamping dampingFactor={0.08} rotateSpeed={0.5} minPolarAngle={0.3} maxPolarAngle={1.42} />
        <CameraRig target={target} reduced={reduced} intro={intro} interactive={interactive} />
        <LabelProjector places={placeById} labels={labels} />
        <IdleTick on={!hidden} />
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
