import { PrototypeNav } from "@/components/prototype-nav";
import { Check, Minus } from "lucide-react";

const rows = [
  { feature: "Projects", monthly: "Unlimited", lifetime: "Unlimited" },
  { feature: "Storage", monthly: "10 GB", lifetime: "50 GB" },
  { feature: "API access", monthly: true, lifetime: true },
  { feature: "Priority support", monthly: false, lifetime: true },
  { feature: "Custom domain", monthly: false, lifetime: true },
  { feature: "Advanced analytics", monthly: false, lifetime: true },
  { feature: "Early access to new features", monthly: false, lifetime: true },
  { feature: "Lifetime updates", monthly: false, lifetime: true },
];

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-sm">{value}</span>;
  }
  if (value) {
    return <Check className="h-4 w-4 text-primary mx-auto" />;
  }
  return <Minus className="h-4 w-4 text-muted-foreground/40 mx-auto" />;
}

export default function Prototype3() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pb-24">
      <div className="mx-auto max-w-3xl text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Compare plans
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          See exactly what you get with each option.
        </p>
      </div>

      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="grid grid-cols-3 gap-4 mb-2 px-4">
          <div />
          <div className="text-center">
            <p className="text-sm font-medium text-muted-foreground">Monthly</p>
            <p className="text-2xl font-bold mt-1">$9<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-primary">Lifetime</p>
            <p className="text-2xl font-bold mt-1">$149<span className="text-sm font-normal text-muted-foreground"> once</span></p>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          {rows.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 gap-4 px-6 py-4 ${
                i !== rows.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <p className="text-sm">{row.feature}</p>
              <div className="text-center">
                <CellValue value={row.monthly} />
              </div>
              <div className="text-center">
                <CellValue value={row.lifetime} />
              </div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="grid grid-cols-3 gap-4 mt-6 px-4">
          <div />
          <button className="w-full rounded-lg border border-border py-3 text-sm font-medium transition-colors hover:bg-accent">
            Start monthly
          </button>
          <button className="w-full rounded-lg bg-primary py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Get lifetime
          </button>
        </div>
      </div>

      <PrototypeNav />
    </div>
  );
}
