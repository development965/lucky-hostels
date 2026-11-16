"use client";

import { motion } from "motion/react";
import { Check, MessageCircle, Phone } from "lucide-react";
import { site, waLink } from "@/lib/site";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="error">
      {message}
    </p>
  );
}

/** Confirmation shown after a form is accepted. Honest about delivery: without a connected backend it hands the visitor a ready WhatsApp message. */
export function Success({
  title,
  delivered,
  summary,
  waText,
  onReset,
}: {
  title: string;
  delivered: boolean;
  summary: string;
  waText: string;
  onReset: () => void;
}) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      tabIndex={-1}
      ref={(el) => el?.focus()}
      className="rounded-panel bg-white p-7 outline-none md:p-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.span
        className="grid h-14 w-14 place-items-center rounded-full bg-accent text-white"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
      >
        <Check size={28} aria-hidden="true" />
      </motion.span>
      <h3 className="mt-6 text-title">{title}</h3>
      <p className="mt-3 max-w-[48ch]">{summary}</p>
      <p className="mt-3 max-w-[48ch]">
        {delivered
          ? "Your details have reached our team. We will call you on the number you gave. If it is urgent, message or call us now."
          : "One last step so it reaches us straight away: tap the button to send these details to our team on WhatsApp. It is already written for you."}
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a className="btn btn-wa" href={waLink(waText)} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} aria-hidden="true" />
          {delivered ? "Message us on WhatsApp" : "Send on WhatsApp"}
        </a>
        <a className="btn btn-quiet" href={site.phoneHref}>
          <Phone size={18} aria-hidden="true" />
          Call {site.phoneDisplay}
        </a>
      </div>
      <button type="button" className="link mt-7 text-small" onClick={onReset}>
        Send another
      </button>
    </motion.div>
  );
}
