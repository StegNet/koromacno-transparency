import {
  CircleCheckIcon,
  CircleXIcon,
  ContrastIcon,
  ForwardIcon,
  HourglassIcon,
  type LucideIcon,
} from "lucide-react";

import { type Status, statusLabel } from "@/content/bodies";
import { cn } from "@/lib/utils";

const styles: Record<Status, string> = {
  odgovoreno: "bg-st-ok-bg text-st-ok",
  djelomicno: "bg-st-part-bg text-st-part",
  "ceka-dopunu": "bg-st-part-bg text-st-part",
  ceka: "bg-st-wait-bg text-st-wait",
  "nije-odgovorilo": "bg-st-wait-bg text-st-wait",
  ustupljeno: "bg-secondary text-ink-soft",
};

const marks: Record<Status, LucideIcon> = {
  odgovoreno: CircleCheckIcon,
  djelomicno: ContrastIcon,
  "ceka-dopunu": HourglassIcon,
  ceka: HourglassIcon,
  "nije-odgovorilo": CircleXIcon,
  ustupljeno: ForwardIcon,
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const Icon = marks[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.8125rem] font-semibold",
        styles[status],
        className,
      )}
    >
      <Icon aria-hidden className="size-3.5" strokeWidth={2.25} />
      {statusLabel[status]}
    </span>
  );
}
