import { useMedia, useReducedMotion } from "../hooks";

type N = { id: string; label: string; line: string };
const DESKTOP = { w: 760, h: 520, reg: [380, 260] as const, pos: { apps: [125, 100], computer: [125, 420], assistants: [635, 100], people: [635, 420] } as Record<string, readonly [number, number]>, box: [210, 64] as const };
const MOBILE = { w: 340, h: 500, reg: [170, 250] as const, pos: { apps: [90, 50], computer: [250, 50], assistants: [90, 450], people: [250, 450] } as Record<string, readonly [number, number]>, box: [150, 48] as const };

/** The connection diagram, drawn in code: the registry at the centre, everything else wired to it. */
export function ConnectDiagram({ nodes }: { nodes: N[] }) {
  const narrow = useMedia("(max-width: 767px)");
  const reduced = useReducedMotion();
  const L = narrow ? MOBILE : DESKTOP;
  const reg = nodes.find((n) => n.id === "registry");
  const others = nodes.filter((n) => n.id !== "registry" && L.pos[n.id]);
  const [rx, ry] = L.reg;
  const [bw, bh] = L.box;
  return (
    <svg className="diagram-svg" viewBox={`0 0 ${L.w} ${L.h}`} role="img" aria-label={nodes.map((n) => n.label).join(", ")}>
      {others.map((n, i) => {
        const [x, y] = L.pos[n.id];
        const d = `M${x} ${y} L${rx} ${ry}`;
        return (
          <g key={n.id}>
            <path d={d} className="d-line" />
            {!reduced && (
              <circle r="3.5" className="d-pulse">
                <animateMotion dur={`${3 + i * 0.6}s`} repeatCount="indefinite" path={d} begin={`${i * 0.5}s`} />
              </circle>
            )}
          </g>
        );
      })}
      <circle cx={rx} cy={ry} r={narrow ? 56 : 64} className="d-core" />
      <circle cx={rx} cy={ry} r={narrow ? 70 : 80} className="d-ring" />
      <text x={rx} y={ry} className="d-core-text" textAnchor="middle" dominantBaseline="middle">
        {reg?.label.split(" ").map((w, i, a) => (
          <tspan key={w} x={rx} dy={i === 0 ? `${-(a.length - 1) * 0.55}em` : "1.1em"}>{w}</tspan>
        ))}
      </text>
      {others.map((n) => {
        const [x, y] = L.pos[n.id];
        return (
          <g key={n.id}>
            <rect x={x - bw / 2} y={y - bh / 2} width={bw} height={bh} rx="10" className="d-node" />
            <text x={x} y={y} className="d-text" textAnchor="middle" dominantBaseline="middle">{n.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
