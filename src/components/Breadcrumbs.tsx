"use client";

import { ChevronRight, Home } from "lucide-react";

interface Crumb {
  label: string;
  href?: string;
  active?: boolean;
}

interface BreadcrumbsProps {
  crumbs: Crumb[];
}

export default function Breadcrumbs({ crumbs }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm py-3">
      <Home className="w-3.5 h-3.5 text-gray-400 shrink-0" />
      {crumbs.map((crumb, i) => (
        <span key={crumb.label} className="flex items-center gap-1">
          <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          {crumb.href && !crumb.active ? (
            <a
              href={crumb.href}
              className="text-gray-500 hover:text-[#4A90D9] transition-colors duration-200 font-medium"
            >
              {crumb.label}
            </a>
          ) : (
            <span
              className={crumb.active ? "text-[#4A90D9] font-semibold" : "text-gray-500 font-medium"}
            >
              {crumb.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
