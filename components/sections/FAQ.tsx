import { faqs } from "@/data/faqs";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqLd } from "@/lib/seo/jsonld";

export function FAQ() {
  return (
    <div className="faq">
      {faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      <JsonLd data={faqLd(faqs)} />
    </div>
  );
}
