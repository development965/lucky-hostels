import { statusOf, statusText } from "@/lib/availability";

const styles = {
  available: "bg-ok-soft text-ok",
  few: "bg-warn-soft text-warn",
  full: "bg-full-soft text-full",
  unknown: "bg-paper-2 text-ink-soft",
} as const;

/** Free-bed status for one room type. Colour is always paired with the words. */
export function StatusBadge({ beds, className = "" }: { beds: number | null; className?: string }) {
  const status = statusOf(beds);
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold leading-none ${styles[status]} ${className}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {statusText(beds)}
    </span>
  );
}
