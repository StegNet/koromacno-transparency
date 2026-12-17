import { InboxIcon, PaperclipIcon, SendIcon } from "lucide-react";
import type { ReactNode } from "react";

import type { Mail, MailBlock } from "@/content/correspondence";
import { formatDate } from "@/lib/format";

const PRIVATE = "[[privatno]]";

function withMarks(text: string): ReactNode[] {
  return text.split(PRIVATE).flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <span
            key={i}
            className="mx-0.5 inline-block rounded-sm border border-ink px-1.5 text-[0.8em] font-semibold text-ink"
            title="Privatni podatak uklonio je StegNet"
          >
            StegNet: uklonjen privatni podatak
          </span>,
          part,
        ],
  );
}

function Blocks({ blocks }: { blocks: MailBlock[] }) {
  const out: ReactNode[] = [];
  let i = 0;
  while (i < blocks.length) {
    const b = blocks[i];
    if (b.t === "p") {
      out.push(<p key={i}>{withMarks(b.x)}</p>);
      i++;
      continue;
    }
    const kind = b.t;
    const items: MailBlock[] = [];
    while (i < blocks.length && blocks[i].t === kind) items.push(blocks[i++]);
    const List = kind === "ol" ? "ol" : "ul";
    out.push(
      <List key={`l${i}`} className={`${kind === "ol" ? "list-decimal" : "list-disc"} space-y-2 pl-5`}>
        {items.map((it, k) => (
          <li key={k}>
            {it.h && <strong className="font-semibold text-ink">{it.h}. </strong>}
            {withMarks(it.x)}
          </li>
        ))}
      </List>,
    );
  }
  return <>{out}</>;
}

export function Correspondence({ mails }: { mails: Mail[] }) {
  return (
    <ol className="border-t border-line">
      {mails.map((m, idx) => (
        <li key={idx} className="border-b border-line">
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none flex-col gap-1 py-4 [&::-webkit-details-marker]:hidden">
              <span className="inline-flex items-center gap-1.5 text-[0.85rem] text-muted-ink">
                {m.direction === "out" ? (
                  <SendIcon aria-hidden className="size-3.5" />
                ) : (
                  <InboxIcon aria-hidden className="size-3.5 text-sea" />
                )}
                {formatDate(m.date)}, {m.direction === "out" ? "poslano tijelu" : "odgovor tijela"}
              </span>
              <span className="font-semibold text-ink group-open:underline">{m.subject}</span>
              <span className="text-[0.9rem] text-ink-soft">Šalje: {m.from}</span>
            </summary>
            <div className="max-w-[68ch] space-y-3 pb-6 text-[0.95rem] leading-relaxed text-ink-soft">
              <p className="text-[0.85rem] text-muted-ink">Prima: {m.to}</p>
              <Blocks blocks={m.blocks} />
              {m.attachments && (
                <p className="flex items-start gap-1.5 text-[0.85rem] text-muted-ink">
                  <PaperclipIcon aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                  {m.attachments}
                </p>
              )}
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}
