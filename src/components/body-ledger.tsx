import { FactoryIcon, LandmarkIcon } from "lucide-react";
import Link from "next/link";

import { RequestTimeline } from "@/components/request-timeline";
import { ComplaintNotice } from "@/components/complaint-notice";
import { StatusBadge } from "@/components/status-badge";
import { type Body, LEGAL_DEADLINE_DAYS, responseDays } from "@/content/bodies";
import { docsForBody } from "@/content/documents";
import { site } from "@/config/site";

export function BodyLedger({ bodies }: { bodies: Body[] }) {
  return (
    <ul className="border-t border-ink">
      {bodies.map((b) => (
        <BodyRow key={b.id} body={b} />
      ))}
    </ul>
  );
}

function BodyRow({ body }: { body: Body }) {
  const days = responseDays(body);
  const docCount = docsForBody(body.id).length;
  return (
    <li className="border-b border-line py-7 sm:py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div className="max-w-[46ch]">
          <h3 className="flex items-start gap-3 text-[1.3rem] font-semibold leading-snug text-ink sm:text-[1.45rem]">
            {body.company ? (
              <FactoryIcon aria-hidden className="mt-1 size-5 shrink-0 text-sea sm:size-6" strokeWidth={1.75} />
            ) : (
              <LandmarkIcon aria-hidden className="mt-1 size-5 shrink-0 text-sea sm:size-6" strokeWidth={1.75} />
            )}
            <Link
              href={`/zahtjevi/${body.id}`}
              className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:decoration-sea"
            >
              {body.name}
            </Link>
          </h3>
          <p className="mt-1.5 text-[0.975rem] text-ink-soft sm:pl-9">{body.statusText}</p>
          {body.complaint && (
            <div className="mt-4 sm:pl-9">
              <ComplaintNotice complaint={body.complaint} compact />
            </div>
          )}
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 sm:flex-col sm:items-end">
          <StatusBadge status={body.status} />
          <p className="text-sm text-muted-ink sm:text-right">
            {days !== null ? (
              <>
                Odgovor nakon{" "}
                <span className={days > LEGAL_DEADLINE_DAYS ? "font-semibold text-ink" : ""}>
                  {days} dana
                </span>
              </>
            ) : (
              "Još bez odgovora"
            )}
            <br className="hidden sm:block" />
            <span className="sm:hidden">, </span>
            {docCount > 0 ? `${docCount} objavljenih dokumenata` : "bez dokumenata"}
          </p>
        </div>
      </div>
      <div className="mt-6">
        <RequestTimeline body={body} today={site.updated} />
      </div>
    </li>
  );
}
