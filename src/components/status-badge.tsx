import { type Status, statusLabel } from "@/content/bodies";
import { cn } from "@/lib/utils";

const styles: Record<Status, string> = {
  odgovoreno: "bg-st-ok-bg text-st-ok",
  djelomicno: "bg-st-part-bg text-st-part",
  ceka: "bg-st-wait-bg text-st-wait",
};

const marks: Record<Status, string> = {
  odgovoreno: "●",
  djelomicno: "◐",
  ceka: "○",
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.8125rem] font-semibold",
        styles[status],
        className,
      )}
    >
      <span aria-hidden className="text-[0.7rem] leading-none">
        {marks[status]}
      </span>
      {statusLabel[status]}
    </span>
  );
}
