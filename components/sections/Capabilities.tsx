import Link from "next/link";
import { services } from "@/data/services";
import { icons } from "@/components/ui/Icons";

export function Capabilities() {
  return (
    <div className="grid c3" data-reveal>
      {services.map((s, i) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className="card">
          <span className="idx">{String(i + 1).padStart(2, "0")} / CAPABILITY</span>
          {icons[s.slug]}
          <h3>{s.title}</h3>
          <p>{s.short}</p>
          <span className="more">Explore →</span>
        </Link>
      ))}
    </div>
  );
}
