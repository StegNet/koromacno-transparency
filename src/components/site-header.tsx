import Link from "next/link";

import { MobileNav } from "@/components/mobile-nav";
import { nav, site } from "@/config/site";
import { pageIcon } from "@/lib/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground">
      <a
        href="#sadrzaj"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-30 focus:rounded focus:bg-surface focus:px-3 focus:py-2 focus:text-ink"
      >
        Preskoči na sadržaj
      </a>
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:h-16 sm:px-8">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 font-serif text-[1.05rem] font-semibold leading-none text-ink"
        >
          <Mark />
          <span>
            Koromačno<span className="sr-only">: {site.name}</span>
          </span>
        </Link>
        <nav aria-label="Glavna navigacija" className="hidden sm:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const Icon = pageIcon[item.href];
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-[0.95rem] font-medium text-ink-soft transition-colors hover:bg-secondary hover:text-ink"
                  >
                    <Icon aria-hidden className="size-4 text-sea" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}

/** A coastline cut through a block of limestone: the plant sits on the shore. */
function Mark() {
  return (
    <svg
      aria-hidden
      width="22"
      height="22"
      viewBox="0 0 22 22"
      className="shrink-0"
    >
      <rect x="1" y="1" width="20" height="20" rx="3" fill="var(--ink)" />
      <path
        d="M1 14.5c3.2-1.6 5.4.9 8.3-.4 2.6-1.2 4-3.4 7.2-2.6 1.9.5 3.1 1.6 4.5 1.2V18a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z"
        fill="var(--sea)"
      />
    </svg>
  );
}
