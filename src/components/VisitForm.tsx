"use client";

import { trackLead } from "@/lib/analytics";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { useForm } from "react-hook-form";
import { getHostel, hostels } from "@/lib/data/hostels";
import { visitSchema, visitTimes, type Visit, type VisitInput } from "@/lib/schemas";
import { submitVisit } from "@/lib/services/client";
import { FieldError, Success } from "./FormBits";

/** Reads ?hostel= so "Book a visit" links can preselect a property. Wrap in <Suspense>. */
export function VisitFormFromUrl() {
  const slug = useSearchParams().get("hostel") ?? undefined;
  return <VisitForm hostel={getHostel(slug ?? "")?.slug} />;
}

export function VisitForm({ hostel, lockHostel = false }: { hostel?: string; lockHostel?: boolean }) {
  const uid = useId();
  const [done, setDone] = useState<{ delivered: boolean; data: Visit } | null>(null);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VisitInput, unknown, Visit>({
    resolver: zodResolver(visitSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", hostel: hostel ?? "", date: "", time: undefined, message: "" },
  });

  // The earliest selectable date is today, read in the browser so the page itself can stay static.
  useEffect(() => {
    const el = document.getElementById(`${uid}-date`) as HTMLInputElement | null;
    if (el) el.min = new Date().toISOString().slice(0, 10);
  }, [done, uid]);

  if (done) {
    const h = getHostel(done.data.hostel)!;
    const date = new Date(done.data.date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
    return (
      <Success
        title={`Thanks, ${done.data.name.split(" ")[0]}. Visit request noted.`}
        delivered={done.delivered}
        summary={`${h.name}, ${date}, ${done.data.time.toLowerCase()}. We will call to confirm the exact time.`}
        waText={`Hi Lucky Hostels, I would like to visit your ${h.area} property on ${date}, ${done.data.time}. My name is ${done.data.name} and my number is ${done.data.phone}.${done.data.message ? ` ${done.data.message}` : ""}`}
        onReset={() => {
          setDone(null);
          reset();
        }}
      />
    );
  }

  const err = (k: keyof VisitInput) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `${uid}-${k}-error` } : {});

  return (
    <form
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={handleSubmit(async (data) => {
        setServerError("");
        const res = await submitVisit(data);
        if (res.ok) {
          trackLead("visit_form");
          setDone({ delivered: res.delivered, data });
        }
        else setServerError(res.error);
      })}
    >
      <div>
        <label className="label" htmlFor={`${uid}-name`}>
          Your name
        </label>
        <input id={`${uid}-name`} className="field" autoComplete="name" {...register("name")} {...err("name")} />
        <FieldError id={`${uid}-name-error`} message={errors.name?.message} />
      </div>
      <div>
        <label className="label" htmlFor={`${uid}-phone`}>
          Mobile number
        </label>
        <input id={`${uid}-phone`} className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" {...register("phone")} {...err("phone")} />
        <FieldError id={`${uid}-phone-error`} message={errors.phone?.message} />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor={`${uid}-hostel`}>
          Which property?
        </label>
        {lockHostel && hostel ? (
          <>
            <input type="hidden" {...register("hostel")} />
            <p id={`${uid}-hostel`} className="field flex items-center bg-paper-2">
              {getHostel(hostel)?.name}
            </p>
          </>
        ) : (
          <select id={`${uid}-hostel`} className="field" {...register("hostel")} {...err("hostel")}>
            <option value="">Choose a property</option>
            {hostels.map((h) => (
              <option key={h.slug} value={h.slug}>
                {h.area}: {h.category}
              </option>
            ))}
          </select>
        )}
        <FieldError id={`${uid}-hostel-error`} message={errors.hostel?.message} />
      </div>
      <div>
        <label className="label" htmlFor={`${uid}-date`}>
          Preferred date
        </label>
        <input id={`${uid}-date`} className="field" type="date" {...register("date")} {...err("date")} />
        <FieldError id={`${uid}-date-error`} message={errors.date?.message} />
      </div>
      <div>
        <label className="label" htmlFor={`${uid}-time`}>
          Preferred time
        </label>
        <select id={`${uid}-time`} className="field" defaultValue="" {...register("time")} {...err("time")}>
          <option value="" disabled>
            Choose a time
          </option>
          {visitTimes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <FieldError id={`${uid}-time-error`} message={errors.time?.message} />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor={`${uid}-message`}>
          Anything we should know? <span className="font-normal text-ink-soft">(optional)</span>
        </label>
        <textarea id={`${uid}-message`} rows={3} className="field" {...register("message")} {...err("message")} />
        <FieldError id={`${uid}-message-error`} message={errors.message?.message} />
      </div>
      <div className="sm:col-span-2">
        {serverError && (
          <p role="alert" className="error mb-3">
            {serverError}
          </p>
        )}
        <button type="submit" className="btn btn-ink w-full sm:w-auto" disabled={isSubmitting}>
          {isSubmitting && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
          {isSubmitting ? "Sending" : "Request this visit"}
        </button>
        <p className="mt-3 text-small text-ink-soft">No account needed. We only use your number to confirm the visit.</p>
      </div>
    </form>
  );
}
