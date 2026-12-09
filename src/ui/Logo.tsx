/** Convenium mark: 12 horizontal bars of growing thickness in a 100x100 box, the 4th bar cherry. */
export const LOGO_BARS: [number, number][] = [
  [0, 1.6], [5.61, 1.89], [11.51, 2.23], [17.75, 2.63], [24.39, 3.1], [31.5, 3.66],
  [39.17, 4.32], [47.5, 5.1], [56.6, 6.01], [66.63, 7.1], [77.73, 8.37], [90.12, 9.88],
];
export const LOGO_CHERRY_INDEX = 3;

export function LogoMark({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {LOGO_BARS.map(([y, h], i) => (
        <rect key={y} x="0" y={y} width="100" height={h} fill={i === LOGO_CHERRY_INDEX ? "#D73B3E" : "#EDEBDD"} />
      ))}
    </svg>
  );
}
