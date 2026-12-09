import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/** Screenshot in a glass window frame: three dots and a url chip on top; the whole frame is the link. */
export function ShotFrame({ href, host, image, label, children }: { href: string; host: string; image: string; label: string; children?: ReactNode }) {
  return (
    <a className="shot-frame glass" href={href} target="_blank" rel="noreferrer noopener" aria-label={label}>
      <div className="shot-bar" aria-hidden="true">
        <span className="dots"><i /><i /><i /></span>
        <span className="url">{host}</span>
        <ArrowUpRight size={16} strokeWidth={1.75} />
      </div>
      <div className="shot-img"><img src={image} alt="" loading="lazy" decoding="async" /></div>
      {children}
    </a>
  );
}
