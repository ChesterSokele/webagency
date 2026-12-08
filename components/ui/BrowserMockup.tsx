import type { Project } from "@/data/projects";

export function BrowserMockup({ p }: { p: Project }) {
  return (
    <div className="browser" aria-hidden>
      <div className="browser-bar"><i /><i /><i /><b>{p.mockup.url}</b></div>
      <div className="browser-body">
        <div className="mk-nav"><span /><span /><span /><span /></div>
        <div className="mk-hero"><div /><div /><div /></div>
        <div className="mk-row">{p.mockup.lines.map((l) => <span key={l}>{l}</span>)}</div>
      </div>
    </div>
  );
}
