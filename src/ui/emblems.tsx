import { Aperture, GraduationCap, Inbox, LayoutTemplate, Megaphone, PenTool, RadioTower, ScanLine, Sprout, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  megaphone: Megaphone,
  aperture: Aperture,
  station: RadioTower,
  sprout: Sprout,
  cap: GraduationCap,
  design: PenTool,
  designB: LayoutTemplate,
  intake: Inbox,
  intakeB: ScanLine,
};

/** Dark foreground on light tile colours, white on dark ones (hub onColor). */
function onColor(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const lin = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l > 0.35 ? "#1a1612" : "#ffffff";
}

/** Emblem tile: the app colour as the fill, a lucide line icon at half size. */
export function EmblemTile({ name, color, size = 40 }: { name: string; color: string; size?: 40 | 56 }) {
  const Icon = ICONS[name] ?? Sprout;
  return (
    <span className="emblem-tile" style={{ background: color, color: onColor(color), width: size, height: size }} aria-hidden="true">
      <Icon size={size / 2} strokeWidth={1.75} />
    </span>
  );
}
