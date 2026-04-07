"use client";

import { PrototypeNav } from "@/components/prototype-nav";
import { Check } from "lucide-react";
import { useState } from "react";

const features = [
  "Unlimited projects",
  "Priority support",
  "Advanced analytics",
  "Custom integrations",
  "API access",
  "Lifetime updates",
];

export default function Prototype4() {
  const [isLifetime, setIsLifetime] = useState(false);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pb-24">
      <div className="mx-auto max-w-xl text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Pro Plan
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Everything you need. One plan, your choice of billing.
        </p>
      </div>

      {/* Toggle */}
      <div className="flex items-center gap-3 mb-10">
        <button
          onClick={() => setIsLifetime(false)}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
            !isLifetime
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setIsLifetime(true)}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
            isLifetime
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Lifetime
        </button>
      </div>

      {/* Single card */}
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-10 text-center">
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-5xl font-bold">
            {isLifetime ? "$149" : "$9"}
          </span>
          <span className="text-lg text-muted-foreground">
            {isLifetime ? " once" : "/month"}
          </span>
        </div>

        {isLifetime ? (
          <p className="mt-2 text-sm text-green-400">
            Equivalent to $6.21/mo over 2 years
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Cancel anytime
          </p>
        )}

        <div className="my-8 h-px bg-border" />

        <ul className="space-y-3 text-left">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-3 text-sm">
              <Check className="h-4 w-4 shrink-0 text-primary" />
              {f}
            </li>
          ))}
        </ul>

        <button className="mt-10 w-full rounded-lg bg-primary py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          {isLifetime ? "Get lifetime access" : "Start monthly plan"}
        </button>

        <p className="mt-4 text-xs text-muted-foreground">
          30-day money-back guarantee
        </p>
      </div>

      <PrototypeNav />
    </div>
  );
}
