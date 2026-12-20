"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import type { ContractorAssignment } from "@/features/buildings/types/building";

type ContractorDirectoryProps = {
  contractors: ContractorAssignment[];
};

const INITIAL_COUNT = 5;

export function ContractorDirectory({ contractors }: ContractorDirectoryProps) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredContractors = useMemo(
    () =>
      contractors.filter((contractor) =>
        [
          contractor.service,
          contractor.company,
          contractor.contactName,
          contractor.officePhone,
          contractor.email,
          contractor.cellPhone,
          contractor.notes,
        ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery)),
      ),
    [contractors, normalizedQuery],
  );
  const visibleContractors =
    normalizedQuery || showAll
      ? filteredContractors
      : filteredContractors.slice(0, INITIAL_COUNT);

  if (contractors.length === 0) {
    return (
      <div className="space-y-3">
        <h2 id="contractors-title" className="text-lg font-semibold">
          Contractors &amp; services
        </h2>
        <div className="rounded-xl border border-dashed bg-card px-5 py-9 text-center">
          <p className="text-sm font-medium">No sample contractor records for this building</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Contractor records will be linked by the building’s K-number.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="contractors-title" className="text-lg font-semibold">
          Contractors &amp; services
        </h2>
        {!normalizedQuery && filteredContractors.length > INITIAL_COUNT && (
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            className="min-h-10 shrink-0 rounded-lg px-3 text-sm font-medium text-primary transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {showAll ? "Show fewer services" : `Show all ${filteredContractors.length} services`}
          </button>
        )}
      </div>

      <div className="relative">
        <label htmlFor="contractor-search" className="sr-only">
          Search services and contractors
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          id="contractor-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setShowAll(false);
          }}
          placeholder="Search services or companies"
          className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-3 text-sm shadow-sm outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
        />
      </div>

      {visibleContractors.length > 0 ? (
        <ul className="space-y-2">
          {visibleContractors.map((contractor) => (
            <li key={`${contractor.service}-${contractor.company}`}>
              <article className="rounded-xl border bg-card p-3.5 sm:p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-semibold">{contractor.service}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{contractor.company}</p>
                  </div>
                  <a
                    href={`tel:${contractor.officePhone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex min-h-10 shrink-0 items-center rounded-lg border px-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Office {contractor.officePhone}
                  </a>
                </div>
                <details className="group mt-3 border-t pt-2">
                  <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                    <span>Contact details</span>
                    <span className="text-xs font-normal text-muted-foreground group-open:hidden">
                      Show
                    </span>
                    <span className="hidden text-xs font-normal text-muted-foreground group-open:inline">
                      Hide
                    </span>
                  </summary>
                  <div className="grid gap-2 pt-2 text-sm sm:grid-cols-2">
                    <p>
                      <span className="text-muted-foreground">Contact: </span>
                      {contractor.contactName}
                    </p>
                    <a className="break-all text-primary underline-offset-4 hover:underline" href={`mailto:${contractor.email}`}>
                      {contractor.email}
                    </a>
                    <a className="text-primary underline-offset-4 hover:underline" href={`tel:${contractor.cellPhone.replace(/[^\d+]/g, "")}`}>
                      Cell {contractor.cellPhone}
                    </a>
                    <p className="text-muted-foreground sm:col-span-2">{contractor.notes}</p>
                  </div>
                </details>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed bg-card p-7 text-center">
          <p className="text-sm font-medium">No matching contractors or services</p>
          <p className="mt-1 text-sm text-muted-foreground">Try another search.</p>
        </div>
      )}

    </div>
  );
}
