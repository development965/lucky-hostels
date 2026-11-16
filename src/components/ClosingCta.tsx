import { CtaRow } from "./CtaRow";
import { Reveal } from "./Reveal";

export function ClosingCta({ title = "Not sure which one? Ask us.", children }: { title?: string; children?: React.ReactNode }) {
  return (
    <section data-section="closing_cta" className="on-ink check-field text-white" aria-labelledby="closing-title">
      <div className="wrap grid-12 gap-y-8 py-16 md:py-28">
        <Reveal className="col-span-12 lg:col-span-7">
          <h2 id="closing-title" className="text-head">
            {title}
          </h2>
        </Reveal>
        <Reveal className="col-span-12 lg:col-span-5 lg:self-end" delay={0.1}>
          <p className="mb-7 max-w-[40ch] text-lead text-white/85">
            {children ?? "Tell us where you study or work and what you can spend. A person from our team will tell you which hostel makes sense."}
          </p>
          <CtaRow onInk />
        </Reveal>
      </div>
    </section>
  );
}
