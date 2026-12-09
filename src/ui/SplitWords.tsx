/** Splits a heading into masked word spans. JS reveals them (data-w); without JS they sit at rest. */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w"><span className="w-in" data-w>{w}</span></span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
