import Link from "next/link";
export default function NotFound() {
  return <section className="page-hero"><div className="container"><div className="label">404</div><h1>Signal lost.</h1><p className="lead" style={{ margin: "24px 0" }}>This page does not exist.</p><Link href="/" className="btn primary">Return home →</Link></div></section>;
}
