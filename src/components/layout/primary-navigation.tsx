"use client";

import Link from "next/link";
import { Building2, Files } from "lucide-react";
import { usePathname } from "next/navigation";

const navigationItems = [
  { href: "/", label: "Buildings", icon: Building2 },
  { href: "/workbooks", label: "Workbooks", icon: Files },
] as const;

function NavigationLinks({ pathname }: { pathname?: string }) {
  return (
    <nav aria-label="Primary navigation" className="mt-4 lg:mt-10">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col">
        {navigationItems.map(({ href, label, icon: Icon }) => {
          const isActive =
            pathname !== undefined &&
            (href === "/" ? pathname === href : pathname.startsWith(href));

          return (
            <li key={href} className="shrink-0">
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-sidebar-foreground"
                }`}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function PrimaryNavigation() {
  const pathname = usePathname();
  return <NavigationLinks pathname={pathname} />;
}

export function PrimaryNavigationFallback() {
  return <NavigationLinks />;
}
