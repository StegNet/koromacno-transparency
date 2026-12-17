import { GavelIcon } from "lucide-react";

import type { Body } from "@/content/bodies";
import { formatDate } from "@/lib/format";

/**
 * A complaint to the Information Commissioner, set apart from the rest of the
 * request so it is the first thing a reader sees.
 */
export function ComplaintNotice({
  complaint,
  compact = false,
}: {
  complaint: NonNullable<Body["complaint"]>;
  compact?: boolean;
}) {
  return (
    <div className="flex gap-3 rounded-md border border-st-wait/40 border-l-4 border-l-st-wait bg-st-wait-bg px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4">
      <GavelIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-st-wait sm:size-6" strokeWidth={1.9} />
      <div className="min-w-0">
        <p className={`font-semibold text-ink ${compact ? "text-[0.975rem]" : "text-[1.05rem] sm:text-lg"}`}>
          Podnesena žalba Povjereniku za informiranje
        </p>
        <p className="mt-1 text-[0.95rem] text-ink-soft">
          Žalba je podnesena {formatDate(complaint.filed)} zbog {complaint.reason}.
          Povjerenik mora odlučiti u roku od 60 dana od predaje uredne žalbe, dakle do oko{" "}
          <strong className="font-semibold text-ink">{formatDate(complaint.deadline)}</strong>
          {compact ? null : " (čl. 25. st. 3. Zakona o pravu na pristup informacijama)."}
        </p>
      </div>
    </div>
  );
}
