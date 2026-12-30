"use client";

import { trackLead } from "@/lib/analytics";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { rentText, roomsOf, sharingLabel, statusText, type Inventory } from "@/lib/availability";
import { getHostel, hostels } from "@/lib/data/hostels";
import { enquirySchema, type Enquiry, type EnquiryInput } from "@/lib/schemas";
import { submitEnquiry } from "@/lib/services/client";
import { inr } from "@/lib/site";
import { FieldError, Success } from "./FormBits";

const steps = ["Who is it for?", "Which location?", "Which room?", "Your details", "Check and send"] as const;
const stepFields: (keyof EnquiryInput)[][] = [["gender"], ["hostel"], ["sharing", "food"], ["name", "phone", "message"], []];

function Option({ selected, onSelect, title, note }: { selected: boolean; onSelect: () => void; title: string; note?: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left transition-[background-color,color,transform] duration-300 active:scale-[0.98] ${
        selected ? "bg-ink text-white" : "bg-white hover:bg-paper-2"
      }`}
    >
      <span>
        <span className="block text-[1.125rem] font-semibold">{title}</span>
        {note && <span className={`block text-small ${selected ? "text-white/75" : "text-ink-soft"}`}>{note}</span>}
      </span>
      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${selected ? "bg-accent text-white" : "bg-paper-2"}`}>
        {selected && <Check size={16} aria-hidden="true" />}
      </span>
    </button>
  );
}

const roomWords = (sharing: string | undefined) => (!sharing || sharing === "any" ? "any room size" : sharingLabel(Number(sharing)).toLowerCase());

export function EnquiryWizard({ inventory }: { inventory: Inventory }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState<{ delivered: boolean; data: Enquiry } | null>(null);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    setValue,
    control,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: { gender: undefined, hostel: "", sharing: undefined, food: "any", name: "", phone: "", message: "" },
  });
  const v = useWatch({ control });
  const pick = (k: "gender" | "hostel" | "sharing" | "food", value: string) => setValue(k, value as never, { shouldValidate: true, shouldDirty: true });

  const go = async (to: number) => {
    if (to > step && !(await trigger(stepFields[step]))) return;
    setDir(to > step ? 1 : -1);
    setStep(to);
  };

  if (done) {
    const h = getHostel(done.data.hostel)!;
    const room = `${roomWords(done.data.sharing)}${done.data.food === "any" ? "" : `, ${done.data.food} food`}`;
    return (
      <Success
        title={`Thanks, ${done.data.name.split(" ")[0]}. We have your enquiry.`}
        delivered={done.delivered}
        summary={`${h.name}: ${room}.`}
        waText={`Hi Lucky Hostels, I am interested in a room (${room}) at your ${h.area} property. My name is ${done.data.name} and my number is ${done.data.phone}. Please share the availability, monthly rent and joining details.${done.data.message ? ` ${done.data.message}` : ""}`}
        onReset={() => {
          setDone(null);
          setStep(0);
          reset();
        }}
      />
    );
  }

  const places = hostels.filter((h) => !v.gender || h.gender === v.gender);
  const err = (k: keyof EnquiryInput) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `enq-${k}-error` } : {});
  const chosen = getHostel(v.hostel ?? "");
  const rooms = chosen ? roomsOf(inventory, chosen.slug) : [];
  const countFor = (g: "men" | "women") => hostels.filter((h) => h.gender === g).length;

  return (
    <form
      noValidate
      className="rounded-panel bg-paper-2 p-5 md:p-9"
      onSubmit={handleSubmit(async (data) => {
        setServerError("");
        const res = await submitEnquiry(data);
        if (res.ok) {
          trackLead("enquiry_form");
          setDone({ delivered: res.delivered, data });
        }
        else setServerError(res.error);
      })}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-small font-semibold" aria-live="polite">
          Step {step + 1} of {steps.length}
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {steps.map((s, i) => (
            <span key={s} className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? "w-8 bg-ink" : i < step ? "w-4 bg-ink" : "w-4 bg-paper-3"}`} />
          ))}
        </div>
      </div>

      <div className="min-h-[21rem]">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -36 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="mb-5 text-title" id="enq-step-title">
              {steps[step]}
            </h3>

            {step === 0 && (
              <div role="radiogroup" aria-labelledby="enq-step-title" className="grid gap-3">
                <Option
                  selected={v.gender === "men"}
                  onSelect={() => {
                    pick("gender", "men");
                    if (chosen && chosen.gender !== "men") pick("hostel", "");
                  }}
                  title="Boys' hostel / men's PG"
                  note={`${countFor("men")} hostels in Chennai`}
                />
                <Option
                  selected={v.gender === "women"}
                  onSelect={() => {
                    pick("gender", "women");
                    if (chosen && chosen.gender !== "women") pick("hostel", "");
                  }}
                  title="Girls' hostel / women's PG"
                  note={`${countFor("women")} hostels in Chennai`}
                />
                <FieldError id="enq-gender-error" message={errors.gender?.message} />
              </div>
            )}

            {step === 1 && (
              <div role="radiogroup" aria-labelledby="enq-step-title" className="grid gap-3">
                {places.map((h) => (
                  <Option
                    key={h.slug}
                    selected={v.hostel === h.slug}
                    onSelect={() => {
                      pick("hostel", h.slug);
                      if (v.sharing && v.sharing !== "any" && !roomsOf(inventory, h.slug).some((r) => String(r.sharing) === v.sharing)) pick("sharing", "");
                    }}
                    title={`${h.area} ${h.gender === "men" ? "boys'" : "girls'"} hostel`}
                    note={h.addressLines.join(", ")}
                  />
                ))}
                <FieldError id="enq-hostel-error" message={errors.hostel?.message} />
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-6">
                <div role="radiogroup" aria-labelledby="enq-step-title" className="grid gap-3 sm:grid-cols-2">
                  {rooms.map((r) => (
                    <Option
                      key={r.sharing}
                      selected={v.sharing === String(r.sharing)}
                      onSelect={() => pick("sharing", String(r.sharing))}
                      title={sharingLabel(r.sharing)}
                      note={`${r.rentFrom === null ? "Rent on request" : `${rentText(r, inr)} a month`} · ${statusText(r.free)}`}
                    />
                  ))}
                  <Option selected={v.sharing === "any"} onSelect={() => pick("sharing", "any")} title="Not sure yet" note="Tell me what is free" />
                </div>
                <FieldError id="enq-sharing-error" message={errors.sharing?.message} />
                <fieldset>
                  <legend className="label">Food</legend>
                  <div className="flex flex-wrap gap-2">
                    {(["with", "without", "any"] as const).map((o) => (
                      <button key={o} type="button" className="chip bg-white" aria-pressed={v.food === o} onClick={() => pick("food", o)}>
                        {o === "with" ? "With food" : o === "without" ? "Without food" : "Either"}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="enq-name">
                    Your name
                  </label>
                  <input id="enq-name" className="field" autoComplete="name" {...register("name")} {...err("name")} />
                  <FieldError id="enq-name-error" message={errors.name?.message} />
                </div>
                <div>
                  <label className="label" htmlFor="enq-phone">
                    Mobile number
                  </label>
                  <input id="enq-phone" className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" {...register("phone")} {...err("phone")} />
                  <FieldError id="enq-phone-error" message={errors.phone?.message} />
                </div>
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="enq-message">
                    Anything else? <span className="font-normal text-ink-soft">(optional)</span>
                  </label>
                  <textarea id="enq-message" rows={3} className="field" placeholder="Joining date, college or office, questions" {...register("message")} {...err("message")} />
                  <FieldError id="enq-message-error" message={errors.message?.message} />
                </div>
              </div>
            )}

            {step === 4 && (
              <dl className="grid gap-x-6 gap-y-3 rounded-2xl bg-white p-5 sm:grid-cols-[9rem_1fr]">
                {[
                  ["For", v.gender === "men" ? "Boys and men" : "Girls and women"],
                  ["Hostel", chosen ? chosen.name.replace("Lucky ", "") : ""],
                  ["Room", `${roomWords(v.sharing).replace(/^./, (c) => c.toUpperCase())}, ${v.food === "any" ? "food either way" : `${v.food} food`}`],
                  ["Name", v.name],
                  ["Mobile", v.phone],
                  ...(v.message ? [["Note", v.message]] : []),
                ].map(([k, val]) => (
                  <div key={k} className="contents">
                    <dt className="text-small font-semibold text-ink-soft">{k}</dt>
                    <dd className="break-words">{val}</dd>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {serverError && (
        <p role="alert" className="error mb-3">
          {serverError}
        </p>
      )}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" className={`btn btn-quiet bg-white ${step === 0 ? "invisible" : ""}`} onClick={() => go(step - 1)}>
          <ArrowLeft size={18} aria-hidden="true" />
          Back
        </button>
        {/* Keys keep these as two separate DOM nodes: otherwise the click that reveals the review step would also submit. */}
        {step < steps.length - 1 ? (
          <button key="next" type="button" className="btn btn-ink" onClick={() => go(step + 1)}>
            Continue
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        ) : (
          <button key="send" type="submit" className="btn btn-accent" disabled={isSubmitting}>
            {isSubmitting && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
            {isSubmitting ? "Sending" : "Send enquiry"}
          </button>
        )}
      </div>
    </form>
  );
}
