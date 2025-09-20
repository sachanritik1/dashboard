"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";

export interface BreadcrumbItem {
  label: string;
  href: string;
  isActive: boolean;
}

export function useBreadcrumbs(): BreadcrumbItem[] {
  const pathname = usePathname();

  const breadcrumbs = useMemo(() => {
    // Split pathname into segments and filter out empty strings
    const segments = pathname.split("/").filter(Boolean);

    // Always start with "Dashboards" as the root
    const items: BreadcrumbItem[] = [
      {
        label: "Dashboards",
        href: "/",
        isActive: pathname === "/",
      },
    ];

    // Build breadcrumbs from path segments
    let currentPath = "";
    segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === segments.length - 1;

      // Capitalize and format segment names
      const label = segment
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      items.push({
        label,
        href: currentPath,
        isActive: isLast,
      });
    });

    return items;
  }, [pathname]);

  return breadcrumbs;
}
