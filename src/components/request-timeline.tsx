import {
  type Body,
  daysBetween,
  LEGAL_DEADLINE_DAYS,
  type TimelineEvent,
} from "@/content/bodies";
import { daysLabel, formatDateShort } from "@/lib/format";
import { eventIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

const kindLabel: Record<TimelineEvent["kind"], string> = {
  zahtjev: "Zahtjev",
  pozurnica: "Požurnica",
  odgovor: "Odgovor",
  dopuna: "Dopuna",
  zalba: "Žalba",
  ustup: "Ustupanje",
};

/**
 * The dated track of one request: sent, chased, answered. On wide screens it
 * is a horizontal ruler scaled to the days that passed, with the 15-day legal
 * deadline marked; on phones it becomes a vertical list.
 */
export function RequestTimeline({ body, today }: { body: Body; today: string }) {
  const events = body.timeline;
  if (events.length === 0) {
    return (
      <p className="text-[0.95rem] text-muted-ink">
        Datum slanja zahtjeva bit će dopunjen.
      </p>
    );
  }
  // Without a dated request the ruler (days since the request, 15-day mark)
  // means nothing, so only the list is shown.
  const hasRequest = events[0].kind === "zahtjev";
  const start = events[0].date;
  // Still waiting while the last step is ours (request, reminder, follow-up, complaint).
  const pending = events[events.length - 1].kind !== "odgovor";
  const end = pending ? today : events[events.length - 1].date;
  const span = Math.max(daysBetween(start, end), LEGAL_DEADLINE_DAYS + 2);
  const pos = (date: string) => (daysBetween(start, date) / span) * 100;
  const deadline = (LEGAL_DEADLINE_DAYS / span) * 100;

  // Put each label on the first row where it clears the previous label.
  const lastInRow: number[] = [];
  const rows = events.map((e) => {
    const x = pos(e.date);
    let r = lastInRow.findIndex((prev) => x - prev >= 22);
    if (r === -1) r = lastInRow.length;
    lastInRow[r] = x;
    return r;
  });
  const rowCount = Math.max(1, lastInRow.length);

  return (
    <div>
      {/* Wide: proportional ruler */}
      <div
        className={cn("relative hidden", hasRequest && "sm:block")}
        style={{ height: `${4.5 + rowCount * 1.4}rem` }}
        aria-hidden
      >
        <div className="absolute inset-x-0 top-8 h-px bg-line" />
        <div
          className="absolute top-8 h-px bg-ink"
          style={{ left: 0, width: `${pos(end)}%` }}
        />
        <div
          className="absolute top-3 flex h-10 flex-col items-center"
          style={{ left: `${deadline}%` }}
        >
          <div className="h-10 w-px border-l border-dashed border-muted-ink" />
        </div>
        <span
          className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[0.8125rem] text-muted-ink"
          style={{ left: `${deadline}%` }}
        >
          zakonski rok, {LEGAL_DEADLINE_DAYS}. dan
        </span>
        {(() => {
          return events.map((e, i) => {
            const left = pos(e.date);
            const row = rows[i];
            const alignRight = left > 70;
            return (
              <div
                key={`${e.kind}-${i}`}
                className={cn("absolute top-[26px] flex flex-col", alignRight ? "items-end" : "items-start")}
                style={
                  alignRight
                    ? { right: `${100 - left}%`, marginRight: "-6px" }
                    : { left: `${left}%`, marginLeft: "-6px" }
                }
              >
                <span
                  className={cn(
                    "size-3 rounded-full border-2 border-surface",
                    e.kind === "odgovor" ? "bg-sea" : "bg-ink",
                  )}
                />
                <span
                  className="inline-flex items-center gap-1 whitespace-nowrap text-[0.8125rem] leading-tight"
                  style={{ marginTop: `${0.5 + row * 1.4}rem` }}
                >
                  {(() => {
                    const Icon = eventIcon[e.kind];
                    return <Icon className={cn("size-3.5", e.kind === "odgovor" ? "text-sea" : "text-ink")} />;
                  })()}
                  <span className="font-semibold text-ink">{kindLabel[e.kind]}</span>{" "}
                  <span className="text-muted-ink">{formatDateShort(e.date)}</span>
                </span>
              </div>
            );
          });
        })()}
        {pending && (
          <span
            className="absolute top-[26px] -mr-1.5 size-3 rounded-full border-2 border-dashed border-ink bg-surface"
            style={{ right: 0 }}
          />
        )}
      </div>

      {/* Every width: readable list (visible on phones, for screen readers everywhere) */}
      <ol className={cn("space-y-3", hasRequest && "sm:sr-only")}>
        {events.map((e, i) => {
          const d = daysBetween(start, e.date);
          const Icon = eventIcon[e.kind];
          return (
            <li key={`${e.kind}-${i}`} className="grid grid-cols-[auto_1fr] gap-x-3">
              <span
                aria-hidden
                className={cn(
                  "mt-0.5 inline-flex size-6 items-center justify-center rounded-full border",
                  e.kind === "odgovor"
                    ? "border-sea text-sea"
                    : e.kind === "zalba"
                      ? "border-st-part text-st-part"
                      : "border-line text-ink",
                )}
              >
                <Icon className="size-3.5" strokeWidth={2} />
              </span>
              <div>
                <p className="font-semibold leading-snug text-ink">
                  {e.label}
                  <span className="font-normal text-muted-ink">
                    {", "}
                    {formatDateShort(e.date)}
                    {hasRequest && d > 0 ? ` (${daysLabel(d)} nakon zahtjeva)` : ""}
                  </span>
                </p>
                {e.note && <p className="text-[0.95rem] text-ink-soft">{e.note}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
