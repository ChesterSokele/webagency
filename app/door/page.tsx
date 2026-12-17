import type { Metadata } from "next";

// Unlisted: not in the nav or sitemap. The lock is the claude.ai sign-in on the tracker itself,
// so never put tracker data, passwords or account details on this page.
export const metadata: Metadata = { title: "Door", robots: { index: false, follow: false } };

const TRACKER = "https://claude.ai/artifact/QxjTQ2Y2CS7UPb1v2c4JNS";

export default function Door() {
  return (
    <section className="page-hero" style={{ minHeight: "70svh" }}>
      <div className="container">
        <div className="label">Private</div>
        <h1 style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>Site tracker.</h1>
        <p className="lead" style={{ margin: "24px 0 32px" }}>Sign in with the owner&apos;s account to open it.</p>
        <a className="btn primary" href={TRACKER} rel="noopener noreferrer">Open tracker <span className="arr">→</span></a>
      </div>
    </section>
  );
}
