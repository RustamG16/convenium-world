/** Line emblems, one per app, drawn in code. Same line style: 1.6 stroke, round caps, 32 grid. */
const paths: Record<string, React.ReactElement> = {
  station: (<><circle cx="16" cy="16" r="3" /><ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(-20 16 16)" /><path d="M16 4v6M16 22v6" /></>),
  compass: (<><circle cx="16" cy="16" r="12" /><path d="M20.5 11.5l-3 6-6 3 3-6z" /></>),
  megaphone: (<><path d="M5 13v6h4l9 5V8L9 13z" /><path d="M22 12a5 5 0 010 8M9 19l1.5 6h3L12.5 21" /></>),
  funnel: (<><path d="M4 6h24l-9 11v8l-6 2v-10z" /></>),
  aperture: (<><circle cx="16" cy="16" r="12" /><path d="M16 4l5 9M27 12l-10 1M25 24l-5-9M11 28l5-9M5 20l10-1M7 8l5 9" /></>),
  sprout: (<><path d="M16 28V14" /><path d="M16 16c0-5 4-8 10-8 0 6-4 9-10 8zM16 20c0-4-3-7-9-7 0 5 3 8 9 7z" /></>),
  phone: (<><rect x="9" y="3" width="14" height="26" rx="3" /><path d="M14 25h4" /></>),
  cap: (<><path d="M2 12l14-6 14 6-14 6z" /><path d="M8 15v6c0 2 4 4 8 4s8-2 8-4v-6M30 12v8" /></>),
  mark: (<><path d="M5 26V22M9 26V19M13 26V16M17 26V13M21 26V10M25 26V7" /></>),
};

export function Emblem({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] ?? paths.mark}
    </svg>
  );
}
