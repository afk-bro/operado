"use client";

import { useMemo, useState } from "react";
import { Building2, MapPin, Search, X } from "lucide-react";
import Link from "next/link";

import { sampleBuildings } from "@/features/buildings/lib/sample-buildings";

export function BuildingDirectory() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const buildings = useMemo(
    () =>
      sampleBuildings.filter((building) =>
        [building.number, building.name, building.address, building.city, building.postalCode].some(
          (value) => value.toLocaleLowerCase().includes(normalizedQuery),
        ),
      ),
    [normalizedQuery],
  );

  return (
    <div className="space-y-7">
      <header className="space-y-2">
        <p className="text-sm font-medium text-primary">Property portfolio</p>
        <h1 className="text-3xl font-semibold tracking-tight">Buildings</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Search the portfolio by building number, name, or city.
        </p>
      </header>

      <section aria-label="Building directory" className="space-y-4">
        <div className="relative max-w-xl">
          <label className="sr-only" htmlFor="building-search">
            Search buildings
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="building-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, K-number, or city"
            className="h-12 w-full rounded-xl border border-input bg-background pl-10 pr-11 text-sm shadow-sm outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear building search"
              className="absolute right-2 top-1/2 inline-grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-b pb-3">
          <p className="text-sm font-medium">
            {buildings.length} {buildings.length === 1 ? "building" : "buildings"}
          </p>
          <p className="text-xs text-muted-foreground">
            {query ? `Matching “${query.trim()}”` : "Sample portfolio"}
          </p>
        </div>

        {buildings.length > 0 ? (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {buildings.map((building) => (
              <li key={building.number}>
                <Link
                  href={`/buildings/${building.number}`}
                  className="group block h-full rounded-xl border bg-card p-4 shadow-sm transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40 sm:p-5"
                  aria-label={`Open ${building.name}, ${building.number}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-2">
                      <p className="font-mono text-xs font-semibold tracking-wide text-primary">
                        {building.number}
                      </p>
                      <h2 className="text-lg font-semibold leading-snug tracking-tight">
                        {building.name}
                      </h2>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground transition-colors group-hover:bg-sidebar-accent">
                      <Building2 aria-hidden="true" className="size-5" />
                    </span>
                  </div>

                  <div className="mt-4 flex gap-2.5 text-sm text-muted-foreground">
                    <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                    <p className="leading-5">
                      {building.address}
                      <br />
                      {building.city}, AB {building.postalCode}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t pt-3 text-xs">
                    <span className="rounded-full bg-secondary px-2.5 py-1 font-medium text-secondary-foreground">
                      {building.propertyType}
                    </span>
                    <span className="text-muted-foreground">
                      {building.totalSquareFeet.toLocaleString()} sq ft
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed bg-card px-5 py-12 text-center">
            <Search aria-hidden="true" className="mx-auto size-5 text-muted-foreground" />
            <h2 className="mt-3 text-sm font-semibold">No buildings found</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a different building number, name, or city.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
