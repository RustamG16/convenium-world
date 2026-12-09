import { Aperture, Compass, Funnel, GraduationCap, Megaphone, RadioTower, Smartphone, Sprout, ChartNoAxesColumn, type LucideIcon } from "lucide-react";

/** Same icon set and mapping as the hub (convenium-hub src/app/system/appUi.tsx); phone, cap and mark are the extra world emblems. */
const ICONS: Record<string, LucideIcon> = {
  megaphone: Megaphone,
  compass: Compass,
  funnel: Funnel,
  aperture: Aperture,
  sprout: Sprout,
  station: RadioTower,
  phone: Smartphone,
  cap: GraduationCap,
  mark: ChartNoAxesColumn,
};

/** Dark foreground on light tile colours, white on dark ones (hub onColor). */
function onColor(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const lin = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l > 0.35 ? "#1a1612" : "#ffffff";
}

/** Emblem tile: the app's registry colour as the fill, a lucide icon on it. */
export function EmblemTile({ name, color, size = 40 }: { name: string; color: string; size?: 32 | 40 | 48 }) {
  const Icon = ICONS[name] ?? ChartNoAxesColumn;
  return (
    <span className="emblem-tile" style={{ background: color, color: onColor(color), width: size, height: size }} aria-hidden="true">
      <Icon size={Math.round(size / 2)} strokeWidth={1.75} />
    </span>
  );
}

export function EmblemGlyph({ name, size = 48 }: { name: string; size?: number }) {
  const Icon = ICONS[name] ?? ChartNoAxesColumn;
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}
