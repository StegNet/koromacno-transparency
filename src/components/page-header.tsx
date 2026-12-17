export function PageHeader({ title, lead }: { title: string; lead?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-16">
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
