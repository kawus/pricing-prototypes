"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const prototypes = [
  { href: "/", label: "1", title: "Clean Minimal" },
  { href: "/2", label: "2", title: "Social Proof" },
  { href: "/3", label: "3", title: "Feature Grid" },
  { href: "/4", label: "4", title: "Single Card Toggle" },
  { href: "/5", label: "5", title: "Launch Urgency" },
];

export function PrototypeNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 rounded-full border border-border bg-card/80 backdrop-blur-lg px-2 py-2 shadow-2xl">
        {prototypes.map((p) => {
          const isActive = pathname === p.href;
          return (
            <Link
              key={p.href}
              href={p.href}
              className={cn(
                "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <span>{p.label}</span>
              <span className="hidden sm:inline">{p.title}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
