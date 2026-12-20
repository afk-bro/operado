import Link from "next/link";
import { PanelsTopLeft } from "lucide-react";
import { Suspense } from "react";
import type { ReactNode } from "react";

import {
  PrimaryNavigation,
  PrimaryNavigationFallback,
} from "@/components/layout/primary-navigation";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-muted/30 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="border-b bg-sidebar text-sidebar-foreground lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:border-sidebar-border">
        <div className="px-4 py-4 lg:px-5 lg:py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Operado home"
          >
            <span className="grid size-9 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <PanelsTopLeft aria-hidden="true" className="size-5" />
            </span>
            <span className="text-base font-semibold tracking-tight">Operado</span>
          </Link>
          <Suspense fallback={<PrimaryNavigationFallback />}>
            <PrimaryNavigation />
          </Suspense>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex h-14 items-center border-b bg-background px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">Personal workspace</p>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
