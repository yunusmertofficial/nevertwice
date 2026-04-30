"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://ckzsncsvtktxkgtaazil.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNrenNuY3N2dGt0eGtndGFhemlsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc1NzM1MTQsImV4cCI6MjA5MzE0OTUxNH0.DBOBQT64yjdwGCQlIYEuXrtb6-Mbc369d3O0cMwPLI8"
);

function WaitlistForm({ placement }: { placement: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "duplicate" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");

    const { error } = await supabase
      .from("waitlist")
      .insert({ email, placement });

    if (!error) {
      setStatus("success");
      setEmail("");
    } else if (error.code === "23505") {
      setStatus("duplicate");
    } else {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-5 py-4">
        <span className="text-xl">✓</span>
        <p className="text-amber-300 font-medium">You&apos;re on the list. We&apos;ll reach out when we&apos;re ready for you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        required
        className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-amber rounded-lg px-6 py-3 text-sm font-bold tracking-wide shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Joining…" : "Join Waitlist"}
      </button>
      {status === "duplicate" && (
        <p className="absolute mt-14 text-sm text-amber-400">Already on the list — we&apos;ll be in touch.</p>
      )}
      {status === "error" && (
        <p className="absolute mt-14 text-sm text-red-400">Something went wrong. Try again.</p>
      )}
    </form>
  );
}

export default function Home() {
  return (
    <div className="bg-[#0d0d0d] text-[#e8e8e8] min-h-screen">

      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0d0d0d]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-amber-500 font-black text-xl tracking-tight">Nevertwice</span>
          </div>
          <a href="#waitlist" className="btn-amber rounded-lg px-5 py-2 text-sm">
            Join Waitlist
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="grid-bg relative overflow-hidden pt-32 pb-24 px-6">
        {/* Amber radial glow */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="h-[600px] w-[600px] rounded-full bg-amber-500/5 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-1.5">
            <span className="badge-live h-2 w-2 rounded-full bg-amber-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">Early Access</span>
          </div>

          <h1 className="mb-6 text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Postmortem action items{" "}
            <span className="text-amber-gradient">that actually get done</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-white/60 sm:text-xl">
            Your team writes great postmortems — then the action items rot in a backlog until
            the same incident strikes again. Nevertwice enforces follow-through with automated
            escalation, recurring incident detection, and completion gates that block sign-off
            on new postmortems until prior fixes ship.{" "}
            <strong className="text-white/80">Stop documenting the same root cause twice.</strong>
          </p>

          <div id="waitlist" className="flex justify-center">
            <WaitlistForm placement="hero" />
          </div>

          <p className="mt-4 text-xs text-white/30">No credit card. No spam. Just early access.</p>
        </div>
      </section>

      {/* ── Problem ── */}
      <section className="border-t border-white/5 py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-500">The Pattern</p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              You&apos;ve documented this root cause before
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Incident fires",
                body: "Alerts go off at 2am. Team scrambles. Hours lost, SLAs burned, customers angry.",
              },
              {
                step: "02",
                title: "Great postmortem written",
                body: "Root cause identified. Action items assigned. Leadership feels good about the process.",
              },
              {
                step: "03",
                title: "Nothing ships",
                body: "Items sit in Jira. Everyone gets busy. Six weeks later — the exact same incident fires again.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="card-hover rounded-xl border border-white/8 bg-white/3 p-6"
              >
                <div className="mb-4 text-4xl font-black text-amber-500/30">{item.step}</div>
                <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-white/50">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-amber-500/20 bg-amber-500/5 p-6 text-center">
            <p className="text-base font-semibold text-amber-300">
              The third occurrence of the same incident is a solved problem that wasn&apos;t enforced. Nevertwice enforces it.
            </p>
          </div>
        </div>
      </section>

      {/* ── Solution ── */}
      <section className="border-t border-white/5 py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-500">How It Works</p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              Action items with teeth
            </h2>
            <p className="mt-4 text-lg text-white/50 max-w-2xl mx-auto">
              Nevertwice is the only incident follow-up tool that enforces postmortem action items
              with automated escalation and blocks repeat incidents by surfacing unfixed root causes
              before they bite you again.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                icon: "🔗",
                title: "Action Item Lifecycle Engine",
                body: "Auto-creates tickets in Jira or Linear. Sends daily Slack nudges to owners and weekly rollups to managers. New postmortem sign-off is blocked until prior items are resolved — or explicitly waived with a paper trail.",
                tag: "Core",
              },
              {
                icon: "🔍",
                title: "Recurrence Radar",
                body: "AI detects when a new incident matches a previous one. Surfaces the unfulfilled action items from last time. Shows the cumulative cost of inaction — downtime minutes, SLA burn, eng hours wasted — in one number.",
                tag: "Delight",
              },
              {
                icon: "📊",
                title: "Reliability Score",
                body: "Built from months of action item completion data, incident pattern history, and team accountability metrics. Your engineering org's single source of truth for operational health — not vibes, numbers.",
                tag: "Lock-in",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="card-hover rounded-xl border border-white/8 bg-white/3 p-8"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-3xl">{feat.icon}</span>
                  <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-400">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="mb-3 text-lg font-bold">{feat.title}</h3>
                <p className="text-sm leading-relaxed text-white/50">{feat.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comparison ── */}
      <section className="border-t border-white/5 py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-500">vs. The Rest</p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              They document. We enforce.
            </h2>
            <p className="mt-4 text-white/50">
              Rootly, FireHydrant, and incident.io treat postmortem follow-up as an afterthought.
              Nevertwice makes action item completion the core product.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/8">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/8">
                  <th className="px-6 py-4 text-left font-semibold text-white/50">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold text-white/50">Rootly / FireHydrant / incident.io</th>
                  <th className="px-6 py-4 text-center font-bold text-amber-400">Nevertwice</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Postmortem templates", true, true],
                  ["Incident timeline", true, true],
                  ["Action item creation", true, true],
                  ["Action item enforcement & escalation", false, true],
                  ["Daily Slack nudges to owners", false, true],
                  ["Blocks new postmortem if prior items open", false, true],
                  ["Recurrence radar (AI duplicate detection)", false, true],
                  ["Cumulative cost-of-inaction display", false, true],
                  ["Org reliability score", false, true],
                ].map(([label, others, us]) => (
                  <tr key={String(label)} className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors">
                    <td className="px-6 py-4 text-white/70">{String(label)}</td>
                    <td className="px-6 py-4 text-center">
                      {others ? (
                        <span className="text-white/40">✓</span>
                      ) : (
                        <span className="text-white/20">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {us ? (
                        <span className="text-amber-400 font-bold">✓</span>
                      ) : (
                        <span className="text-white/20">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Who It's For ── */}
      <section className="border-t border-white/5 py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-500">Built For</p>
          <h2 className="mb-8 text-4xl font-black tracking-tight sm:text-5xl">
            Senior SREs and Engineering Managers
          </h2>
          <p className="mb-12 text-lg text-white/50 max-w-2xl mx-auto">
            At 50–300 person B2B SaaS companies where the third occurrence of the same
            incident is the breaking point. You know what needs to change — you just need
            a system that makes sure it actually happens.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Team size", value: "50–300 people" },
              { label: "Pain frequency", value: "Weekly" },
              { label: "Budget", value: "$29–149/mo" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/8 bg-white/3 p-6">
                <div className="text-3xl font-black text-amber-400">{stat.value}</div>
                <div className="mt-1 text-sm text-white/40">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="border-t border-white/5 py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-500">Pricing</p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Simple, honest pricing</h2>
            <p className="mt-4 text-white/50">
              Early access members lock in founding rates. No surprise overages.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Starter",
                price: "$29",
                period: "/mo",
                description: "For small SRE teams getting serious about follow-through",
                features: [
                  "Up to 5 users",
                  "Action item lifecycle engine",
                  "Jira & Linear integration",
                  "Slack daily nudges",
                  "Basic recurrence detection",
                ],
                cta: "Join Waitlist",
                highlight: false,
              },
              {
                name: "Team",
                price: "$79",
                period: "/mo",
                description: "For eng orgs that need full accountability and visibility",
                features: [
                  "Up to 25 users",
                  "Everything in Starter",
                  "Manager weekly rollups",
                  "Postmortem completion gates",
                  "Recurrence radar with cost display",
                  "Reliability score dashboard",
                ],
                cta: "Join Waitlist",
                highlight: true,
              },
              {
                name: "Scale",
                price: "$149",
                period: "/mo",
                description: "For larger engineering orgs with complex incident patterns",
                features: [
                  "Unlimited users",
                  "Everything in Team",
                  "Custom escalation policies",
                  "SSO / SAML",
                  "Priority support",
                  "Custom integrations",
                ],
                cta: "Join Waitlist",
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-xl border p-8 ${
                  plan.highlight
                    ? "border-amber-500/40 bg-amber-500/5 shadow-[0_0_40px_rgba(245,158,11,0.08)]"
                    : "border-white/8 bg-white/3 card-hover"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-amber-500 px-4 py-1 text-xs font-black uppercase tracking-wide text-black">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="mb-1 text-lg font-bold">{plan.name}</h3>
                  <div className="flex items-end gap-1 mb-3">
                    <span className="text-4xl font-black text-amber-400">{plan.price}</span>
                    <span className="text-white/40 pb-1">{plan.period}</span>
                  </div>
                  <p className="text-sm text-white/50">{plan.description}</p>
                </div>
                <ul className="mb-8 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                      <span className="mt-0.5 shrink-0 text-amber-500">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#waitlist"
                  className={`block w-full rounded-lg py-3 text-center text-sm font-bold transition-all ${
                    plan.highlight
                      ? "btn-amber"
                      : "border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/25"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Footer ── */}
      <section className="border-t border-white/5 py-24 px-6">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-amber-500/20 bg-amber-500/5 p-12 text-center">
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="h-[400px] w-[400px] rounded-full bg-amber-500/10 blur-[100px]" />
          </div>
          <div className="relative">
            <h2 className="mb-4 text-4xl font-black tracking-tight sm:text-5xl">
              Stop writing the same postmortem twice
            </h2>
            <p className="mb-8 text-lg text-white/60 max-w-xl mx-auto">
              Join the waitlist. Be first to know when Nevertwice is ready.
              Founding members lock in early pricing forever.
            </p>
            <div className="flex justify-center">
              <WaitlistForm placement="cta-footer" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-amber-500 font-black text-lg tracking-tight">Nevertwice</span>
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Nevertwice. Stop documenting the same root cause twice.
          </p>
        </div>
      </footer>

    </div>
  );
}
