"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { legalNav, nav } from "@/config/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="size-11 sm:hidden"
          aria-label={open ? "Zatvori izbornik" : "Otvori izbornik"}
        >
          <MenuIcon className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-sm bg-ground">
        <SheetHeader>
          <SheetTitle className="font-serif text-lg">Izbornik</SheetTitle>
          <SheetDescription className="sr-only">
            Poveznice na stranice ove web-stranice
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="Izbornik za mobitel" className="px-4">
          <ul className="border-t border-line">
            {[{ href: "/", label: "Početna" }, ...nav].map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center font-serif text-xl text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-1">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center text-[0.95rem] text-ink-soft"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
