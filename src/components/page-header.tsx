import type { LucideIcon } from "lucide-react";

export function PageHeader({
  title,
  lead,
  icon: Icon,
}: {
  title: string;
  lead?: React.ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-16">
      {Icon && <TitleIcon icon={Icon} className="mb-5" />}
      <h1 className="max-w-[22ch] text-[2rem] font-semibold leading-[1.12] text-ink sm:text-[2.75rem]">
        {title}
      </h1>
      {lead && (
        <div className="mt-4 max-w-[62ch] text-[1.075rem] text-ink-soft sm:text-lg">{lead}</div>
      )}
    </div>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-5xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** The page's emblem: a line icon in a squared tile above the title. */
export function TitleIcon({ icon: Icon, className = "" }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-flex size-12 items-center justify-center rounded-md border border-line bg-surface text-sea sm:size-14 ${className}`}
    >
      <Icon className="size-6 sm:size-7" strokeWidth={1.6} />
    </span>
  );
}
