import { PrototypeNav } from "@/components/prototype-nav";
import { Check, Zap } from "lucide-react";

const features = [
  "Unlimited projects",
  "Priority support",
  "Advanced analytics",
  "Custom integrations",
  "API access",
  "Lifetime updates",
];

export default function Prototype5() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pb-24">
      <div className="mx-auto max-w-3xl text-center mb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-1.5 text-sm text-yellow-400 mb-6">
          <Zap className="h-3.5 w-3.5" />
          Launch pricing — limited time
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Get in early. Lock in the price.
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Early supporters get the lowest price. It goes up as we grow.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 max-w-2xl w-full">
        {/* Monthly */}
        <div className="rounded-xl border border-border bg-card p-8 flex flex-col">
          <p className="text-sm font-medium text-muted-foreground">Monthly</p>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-bold">$5</span>
            <span className="text-muted-foreground">/mo</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Launch price. Will increase to $9/mo.
          </p>

          <ul className="mt-8 space-y-3 flex-1">
            {features.slice(0, 4).map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <Check className="h-4 w-4 text-muted-foreground" />
                {f}
              </li>
            ))}
          </ul>

          <button className="mt-8 w-full rounded-lg border border-border py-3 text-sm font-medium transition-colors hover:bg-accent">
            Start for $5/mo
          </button>
        </div>

        {/* Lifetime — urgency */}
        <div className="rounded-xl border border-yellow-500/30 bg-card p-8 flex flex-col relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-yellow-500 to-orange-500" />

          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Lifetime
            </p>
            <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-medium text-yellow-400">
              Early bird
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-bold">$79</span>
            <span className="text-sm text-muted-foreground line-through">
              $149
            </span>
          </div>
          <p className="mt-1 text-xs text-yellow-400">
            47% off — only during launch
          </p>

          <ul className="mt-8 space-y-3 flex-1">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <Check className="h-4 w-4 text-yellow-500" />
                {f}
              </li>
            ))}
          </ul>

          <button className="mt-8 w-full rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90">
            Lock in $79 forever
          </button>

          <div className="mt-4 text-center">
            <p className="text-xs text-muted-foreground">
              <span className="font-mono text-yellow-400">127</span> of 200 early bird spots left
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 max-w-md text-center">
        <p className="text-sm text-muted-foreground">
          Price increases after the first 200 customers.
          <br />
          Your price is locked in forever — no surprises.
        </p>
      </div>

      <PrototypeNav />
    </div>
  );
}
