import { PrototypeNav } from "@/components/prototype-nav";
import { Check } from "lucide-react";

const features = [
  "Unlimited projects",
  "Priority support",
  "Advanced analytics",
  "Custom integrations",
  "API access",
];

export default function Prototype1() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pb-24">
      <div className="mx-auto max-w-3xl text-center mb-12">
        <p className="text-sm font-medium text-muted-foreground mb-3 tracking-wider uppercase">
          Pricing
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Simple, transparent pricing
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Choose monthly flexibility or pay once, use forever.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 max-w-2xl w-full">
        {/* Monthly */}
        <div className="rounded-xl border border-border bg-card p-8 flex flex-col">
          <p className="text-sm font-medium text-muted-foreground">Monthly</p>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-bold">$9</span>
            <span className="text-muted-foreground">/month</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Cancel anytime. No commitment.
          </p>

          <ul className="mt-8 space-y-3 flex-1">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <Check className="h-4 w-4 text-muted-foreground" />
                {f}
              </li>
            ))}
          </ul>

          <button className="mt-8 w-full rounded-lg border border-border bg-secondary py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-accent">
            Start monthly
          </button>
        </div>

        {/* Lifetime */}
        <div className="rounded-xl border border-primary/30 bg-card p-8 flex flex-col relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Best value
            </span>
          </div>
          <p className="text-sm font-medium text-muted-foreground">Lifetime</p>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-bold">$149</span>
            <span className="text-muted-foreground">once</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Pay once, use forever. Free updates included.
          </p>

          <ul className="mt-8 space-y-3 flex-1">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <Check className="h-4 w-4 text-primary" />
                {f}
              </li>
            ))}
          </ul>

          <button className="mt-8 w-full rounded-lg bg-primary py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Get lifetime access
          </button>
        </div>
      </div>

      <p className="mt-8 text-xs text-muted-foreground">
        30-day money-back guarantee. No questions asked.
      </p>

      <PrototypeNav />
    </div>
  );
}
