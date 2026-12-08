// Ported unchanged from ArkhEthos src/features/universe/scene/shaders.ts (planet, atmosphere, moon shaders).
// Procedural planet / moon surfaces. Value-noise fbm keeps the shader small and fast.
export const noiseGlsl = /* glsl */ `
float hash3(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
        mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
        mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec3(1.7, 9.2, 3.1);
    a *= 0.5;
  }
  return v;
}
`;

export const planetVertex = /* glsl */ `
varying vec3 vObj;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
void main() {
  vObj = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

/**
 * uStyle: 0 lattice (architect), 1 banded giant (builder), 2 swirl (creator),
 * 3 ice stripes (seeker), 4 molten cracks (alchemist), 5 continents/water (humanitarian).
 */
export const planetFragment = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uDeep;
uniform float uSeed;
uniform float uTime;
uniform float uStyle;
uniform float uHighlight;
varying vec3 vObj;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
${noiseGlsl}
void main() {
  vec3 p = normalize(vObj) * 2.2 + vec3(uSeed);
  float n = fbm(p);
  float t = 0.0;
  vec3 base;
  if (uStyle < 0.5) {
    float cells = abs(fract(p.x * 3.0 + n) - 0.5) + abs(fract(p.y * 3.0 - n) - 0.5);
    float vein = smoothstep(0.08, 0.0, abs(cells - 0.45));
    base = mix(uDeep, uColor * 0.55, n) + uColor * vein * 0.9;
  } else if (uStyle < 1.5) {
    float bands = sin(vObj.y * 9.0 + n * 6.0) * 0.5 + 0.5;
    base = mix(uDeep, uColor, bands * 0.75 + n * 0.25);
  } else if (uStyle < 2.5) {
    vec3 q = p + vec3(fbm(p + uTime * 0.02), fbm(p + 4.0), 0.0) * 2.0;
    float s = fbm(q);
    base = mix(uDeep, uColor, smoothstep(0.25, 0.85, s));
  } else if (uStyle < 3.5) {
    float stripes = sin(vObj.y * 22.0 + n * 3.0) * 0.5 + 0.5;
    base = mix(uDeep, uColor, 0.35 + stripes * 0.35 + n * 0.3);
  } else if (uStyle < 4.5) {
    float crack = smoothstep(0.03, 0.0, abs(n - 0.5));
    base = mix(uDeep, uDeep * 1.6, n) + uColor * crack * 1.4;
  } else {
    float land = smoothstep(0.48, 0.52, n);
    vec3 water = vec3(0.08, 0.16, 0.22) + vec3(0.1, 0.2, 0.25) * n;
    base = mix(water, mix(uDeep, uColor, n), land);
  }
  // Warm key light comes from the identity core at the origin.
  vec3 L = normalize(-vWorldPos);
  vec3 N = normalize(vWorldNormal);
  float diff = smoothstep(-0.15, 0.9, dot(N, L));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 col = base * (0.08 + diff * 1.05) + uColor * rim * (0.35 + uHighlight * 0.6);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;

export const atmosphereFragment = /* glsl */ `
uniform vec3 uColor;
uniform float uStrength;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
void main() {
  vec3 V = normalize(cameraPosition - vWorldPos);
  float f = pow(1.0 - abs(dot(normalize(vWorldNormal), V)), 2.6);
  gl_FragColor = vec4(uColor, f * uStrength);
}
`;

export const moonFragment = /* glsl */ `
uniform float uTime;
varying vec3 vObj;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
${noiseGlsl}
void main() {
  vec3 p = normalize(vObj) * 3.0;
  float n = fbm(p + vec3(0.0, uTime * 0.01, 0.0));
  float craters = smoothstep(0.55, 0.62, fbm(p * 2.3 + 7.0));
  vec3 deep = vec3(0.32, 0.05, 0.06);
  vec3 lit = vec3(0.86, 0.29, 0.25);
  vec3 col = mix(deep, lit, n) - craters * 0.12;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float rim = pow(1.0 - max(dot(normalize(vWorldNormal), V), 0.0), 2.0);
  col += vec3(1.0, 0.45, 0.35) * rim * 0.45;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;
