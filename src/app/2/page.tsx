import { PrototypeNav } from "@/components/prototype-nav";
import { Check, Star } from "lucide-react";

const features = [
  "Unlimited projects",
  "Priority support",
  "Advanced analytics",
  "Custom integrations",
  "API access",
];

const testimonials = [
  { name: "Sarah K.", role: "Designer", text: "Paid for itself in the first week." },
  { name: "James R.", role: "Developer", text: "The lifetime deal was a no-brainer." },
  { name: "Maria L.", role: "Founder", text: "Best tool investment this year." },
];

export default function Prototype2() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pb-24">
      <div className="mx-auto max-w-3xl text-center mb-12">
        <div className="inline-flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
          ))}
          <span className="ml-2 text-sm text-muted-foreground">
            Loved by 2,400+ users
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          One price. Forever yours.
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Join thousands who chose lifetime access over monthly bills.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 max-w-2xl w-full">
        {/* Monthly */}
        <div className="rounded-xl border border-border bg-card p-8 flex flex-col">
          <p className="text-sm font-medium text-muted-foreground">Monthly</p>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-bold">$9</span>
            <span className="text-muted-foreground">/mo</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            $108/year if you stay subscribed
          </p>

          <ul className="mt-8 space-y-3 flex-1">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <Check className="h-4 w-4 text-muted-foreground" />
                {f}
              </li>
            ))}
          </ul>

          <button className="mt-8 w-full rounded-lg border border-border py-3 text-sm font-medium transition-colors hover:bg-accent">
            Start monthly
          </button>
        </div>

        {/* Lifetime — highlighted */}
        <div className="rounded-xl border-2 border-primary bg-card p-8 flex flex-col relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
              Most popular
            </span>
          </div>
          <p className="text-sm font-medium text-muted-foreground">Lifetime</p>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-bold">$149</span>
            <span className="text-muted-foreground">once</span>
          </div>
          <p className="mt-1 text-xs text-green-400">
            Save $149+ vs 2 years of monthly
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

      {/* Testimonials */}
      <div className="mt-16 grid gap-4 sm:grid-cols-3 max-w-3xl w-full">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="rounded-xl border border-border bg-card/50 p-5"
          >
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            <p className="text-sm text-foreground">&ldquo;{t.text}&rdquo;</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {t.name} &middot; {t.role}
            </p>
          </div>
        ))}
      </div>

      <PrototypeNav />
    </div>
  );
}
