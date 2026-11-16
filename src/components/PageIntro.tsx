import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/** Opening block for inner pages: breadcrumb, masked h1 and one supporting sentence. */
export function PageIntro({ crumbs, title, children }: { crumbs: Crumb[]; title: string[]; children?: ReactNode }) {
  return (
    <header data-section="page_intro" className="wrap pt-32 md:pt-40">
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-head md:text-[clamp(3rem,6vw,5.5rem)] md:leading-[0.98]">
        {title.map((line, i) => (
          <span key={line} className="mask-line">
            <span style={{ "--i": i } as React.CSSProperties}>{line}</span>
          </span>
        ))}
      </h1>
      {children && <div className="fade-up mt-7 max-w-[46ch] text-lead">{children}</div>}
    </header>
  );
}
