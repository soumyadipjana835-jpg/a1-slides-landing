import type { CSSProperties, ReactNode } from "react";

/** One band of the page: full-width top line, side rails and the corner squares. */
export function Section({ id, children, className = "", band = "", halo }: { id?: string; children: ReactNode; className?: string; band?: string; halo?: [above: string, below: string] }) {
  // `band` paints edge to edge, past the rails. `halo` is the colour around the corner squares, above and below the line.
  const style = halo ? ({ "--halo-above": halo[0], "--halo-below": halo[1] } as CSSProperties) : undefined;
  return (
    <section id={id} className={`sec ${band}`} style={style}>
      <div className={`rails ${className}`}>{children}</div>
    </section>
  );
}
