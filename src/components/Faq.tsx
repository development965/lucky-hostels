import { ChevronDown } from "lucide-react";
import type { Faq as FaqItem } from "@/lib/data/hostels";
import { JsonLd } from "./JsonLd";

/** Native <details>, so every answer is in the HTML and works without JavaScript. */
export function Faq({ items, schema = true }: { items: FaqItem[]; schema?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((f) => (
        <details key={f.q} name="faq" className="group rounded-2xl transition-colors duration-300 open:bg-paper-2 hover:bg-paper-2">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 px-4 py-4 text-[clamp(1.125rem,1rem+0.5vw,1.4375rem)] font-medium md:px-6 [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown size={24} strokeWidth={2} aria-hidden="true" className="shrink-0 transition-transform duration-500 ease-out-strong group-open:rotate-180" />
          </summary>
          <p className="max-w-[58ch] px-4 pb-6 md:px-6">{f.a}</p>
        </details>
      ))}
      {schema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.filter((f) => f.verified).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
    </div>
  );
}
