import {
  BellRingIcon,
  ClipboardListIcon,
  CookieIcon,
  FactoryIcon,
  FilesIcon,
  GaugeIcon,
  GavelIcon,
  HouseIcon,
  InboxIcon,
  InfoIcon,
  LandmarkIcon,
  type LucideIcon,
  MailPlusIcon,
  NotebookPenIcon,
  PencilLineIcon,
  ScrollTextIcon,
  SendIcon,
  ShieldCheckIcon,
  SheetIcon,
  SignatureIcon,
} from "lucide-react";

import type { TimelineEvent } from "@/content/bodies";
import type { Category } from "@/content/documents";

/** One icon per page, used in navigation and as the page's title mark. */
export const pageIcon: Record<string, LucideIcon> = {
  "/": HouseIcon,
  "/zahtjevi": LandmarkIcon,
  "/dokumenti": FilesIcon,
  "/o-projektu": InfoIcon,
  "/pravne-napomene": GavelIcon,
  "/privatnost": ShieldCheckIcon,
  "/uvjeti-koristenja": ScrollTextIcon,
  "/kolacici": CookieIcon,
  "/ispravci": PencilLineIcon,
};

export const eventIcon: Record<TimelineEvent["kind"], LucideIcon> = {
  zahtjev: SendIcon,
  pozurnica: BellRingIcon,
  odgovor: InboxIcon,
  dopuna: MailPlusIcon,
  zalba: GavelIcon,
};

export const categoryIcon: Record<Category, LucideIcon> = {
  odluka: GavelIcon,
  ugovor: SignatureIcon,
  "izvješće": ClipboardListIcon,
  mjerenje: GaugeIcon,
  "obavijest operatera": FactoryIcon,
  zapisnik: NotebookPenIcon,
  registar: SheetIcon,
};
