"use client";

import { LandmarkIcon, type LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { DocumentRow } from "@/components/document-row";
import { bodies, type BodyId } from "@/content/bodies";
import { type Category, categoryLabel, type Doc } from "@/content/documents";
import { categoryIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

function normalize(s: string) {
  return s.toLocaleLowerCase("hr").normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function DocumentBrowser({ docs }: { docs: Doc[] }) {
  const [body, setBody] = useState<BodyId | "sve">("sve");
  const [category, setCategory] = useState<Category | "sve">("sve");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(docs.map((d) => d.category))),
    [docs],
  );

  const shown = useMemo(() => {
    const q = normalize(query.trim());
    return docs.filter(
      (d) =>
        (body === "sve" || d.body === body) &&
        (category === "sve" || d.category === category) &&
        (!q || normalize(`${d.title} ${d.summary} ${d.author}`).includes(q)),
    );
  }, [docs, body, category, query]);

  return (
    <div>
      <div className="space-y-4">
        <div>
          <label htmlFor="pretraga" className="mb-1.5 block text-sm font-semibold text-ink">
            Pretraži dokumente
          </label>
          <input
            id="pretraga"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="npr. živa, Gospić, TOC"
            className="h-12 w-full max-w-md rounded-md border border-line bg-surface px-3 text-base text-ink placeholder:text-muted-ink"
          />
        </div>
        <FilterGroup
          label="Tijelo"
          value={body}
          onChange={(v) => setBody(v as BodyId | "sve")}
          options={[
            { value: "sve", label: "Sva tijela" },
            ...bodies
              .filter((b) => docs.some((d) => d.body === b.id))
              .map((b) => ({ value: b.id, label: b.short, icon: LandmarkIcon })),
          ]}
        />
        <FilterGroup
          label="Vrsta"
          value={category}
          onChange={(v) => setCategory(v as Category | "sve")}
          options={[
            { value: "sve", label: "Sve vrste" },
            ...categories.map((c) => ({ value: c, label: categoryLabel[c], icon: categoryIcon[c] })),
          ]}
        />
      </div>

      <p className="mt-8 text-sm text-muted-ink" aria-live="polite">
        {shown.length === docs.length
          ? `Prikazano svih ${docs.length} dokumenata`
          : `Prikazano ${shown.length} od ${docs.length} dokumenata`}
      </p>

      {shown.length > 0 ? (
        <ul className="mt-3">
          {shown.map((d) => (
            <DocumentRow key={d.slug} doc={d} />
          ))}
        </ul>
      ) : (
        <div className="mt-3 border-t border-line pt-6">
          <p className="text-ink-soft">Nijedan dokument ne odgovara odabiru.</p>
          <button
            type="button"
            className="text-link mt-2 min-h-11"
            onClick={() => {
              setBody("sve");
              setCategory("sve");
              setQuery("");
            }}
          >
            Poništi filtre
          </button>
        </div>
      )}
    </div>
  );
}

function FilterGroup({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string; icon?: LucideIcon }[];
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold text-ink">{label}</legend>
      <div className="-mx-1 flex flex-wrap gap-y-1">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={cn(
                "mx-1 inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 text-[0.95rem] transition-colors active:translate-y-px",
                active
                  ? "border-ink bg-ink text-surface"
                  : "border-line bg-surface text-ink-soft hover:border-ink/40 hover:text-ink",
              )}
            >
              {o.icon && <o.icon aria-hidden className="size-4" />}
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
