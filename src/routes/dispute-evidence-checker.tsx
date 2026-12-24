import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

type CheckItem = {
  id: string;
  label: string;
  weight: number;
  tip: string;
};

const CHECKS: CheckItem[] = [
  {
    id: "receipt",
    label: "I have the order confirmation, invoice, or billing statement showing the exact dollar amount.",
    weight: 20,
    tip: "Screenshot your email receipt or bank statement line — banks need proof of the exact charge.",
  },
  {
    id: "window",
    label: "My statement date (or transaction date) is within the last 60 days (or 120 days for card network rules).",
    weight: 20,
    tip: "Check your exact dates in our free Deadline Calculator right away — waiting past 60 days weakens federal FCBA protection.",
  },
  {
    id: "merchant",
    label: "I already contacted the merchant in writing (email, chat, or ticket) asking for a refund or fix.",
    weight: 20,
    tip: "Send one short email to the merchant today requesting a refund by a specific date so you have a dated paper trail.",
  },
  {
    id: "proof",
    label: "I have visual proof of the problem (dead tracking, defect photos, cancellation confirmation, or denial email).",
    weight: 20,
    tip: "Capture screenshots showing dates, tracking numbers, or cancellation confirmations before links expire.",
  },
  {
    id: "timeline",
    label: "My events are organized into a dated chronological timeline (not a wall of text).",
    weight: 10,
    tip: "Claims agents skim fast — a clean Date | What Happened | Exhibit table gets approved far more often than long paragraphs.",
  },
  {
    id: "singlepdf",
    label: "All exhibits are labeled (Exhibit A, B, C) and combined into one clean PDF under 8 MB.",
    weight: 10,
    tip: "DisputePack compiles your cover letter, timeline, Exhibit Index, and compressed screenshots into one bank-ready PDF in 2 minutes.",
  },
];

export const Route = createFileRoute("/dispute-evidence-checker")({
  head: () => ({
    meta: [
      { title: "Free Chargeback Evidence Strength Checker — DisputePack" },
      {
        name: "description",
        content:
          "Will your bank approve your chargeback? Score your dispute evidence in 30 seconds and see what’s missing before you submit to your card issuer.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.disputepack.org/dispute-evidence-checker" },
    ],
    links: [{ rel: "canonical", href: "https://www.disputepack.org/dispute-evidence-checker" }],
  }),
  component: EvidenceChecker,
});

function EvidenceChecker() {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    receipt: true,
    window: true,
  });

  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const score = CHECKS.reduce((sum, item) => sum + (checked[item.id] ? item.weight : 0), 0);
  const missing = CHECKS.filter((item) => !checked[item.id]);

  const verdict =
    score >= 85
      ? { label: "Strong case — ready to submit", tone: "text-[#1f5c32]" }
      : score >= 55
        ? { label: "Decent start — tighten the gaps below", tone: "text-[#b4522a]" }
        : { label: "High denial risk — gather proof first", tone: "text-[#9c4522]" };

  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-baseline text-lg font-semibold tracking-tight">
          DisputePack<span className="text-[#b4522a]">.org</span>
        </Link>
        <Link
          to="/build"
          className="rounded-full bg-[#16181d] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#2c3038]"
        >
          Build my packet
        </Link>
      </header>

      <main className="mx-auto max-w-4xl px-6 pt-8 pb-20">
        <p className="inline-block rounded-full border border-[#e2ded6] bg-white px-3 py-1 text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
          Free Consumer Tool
        </p>
        <h1 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.02em] sm:text-5xl">
          Chargeback <span className="text-[#b4522a]">Evidence Strength Checker</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#54565c]">
          Check off what you currently have for your dispute. We’ll score your readiness and show
          the exact gaps banks use to deny claims.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-3 rounded-2xl border border-[#e6e2da] bg-white p-6">
            {CHECKS.map((item) => {
              const isOn = Boolean(checked[item.id]);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                    isOn
                      ? "border-[#b4522a] bg-[#fbf6f3]"
                      : "border-[#e6e2da] bg-white hover:border-[#c9c2b5]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isOn}
                    onChange={() => toggle(item.id)}
                    className="mt-1 h-4 w-4 accent-[#b4522a]"
                  />
                  <span className="text-sm leading-relaxed text-[#16181d]">{item.label}</span>
                </label>
              );
            })}
          </div>

          <aside className="flex flex-col justify-between rounded-2xl border border-[#e0c8bc] bg-[#fbf6f3] p-6 lg:sticky lg:top-8 lg:self-start">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#b4522a] uppercase">
                Dispute Readiness Score
              </p>
              <p className="mt-2 font-mono text-5xl font-bold text-[#16181d]">{score}%</p>
              <p className={`mt-1 text-sm font-semibold ${verdict.tone}`}>{verdict.label}</p>

              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#e6e2da]">
                <div
                  className="h-full bg-[#b4522a] transition-all"
                  style={{ width: `${score}%` }}
                />
              </div>

              {missing.length > 0 && (
                <div className="mt-5 border-t border-[#e8d5cb] pt-4">
                  <p className="text-xs font-semibold tracking-wide text-[#16181d] uppercase">
                    How to boost your odds
                  </p>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#3c3f45]">
                    {missing.map((m) => (
                      <li key={m.id}>• {m.tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-2.5">
              <Link
                to="/build"
                className="block rounded-full bg-[#b4522a] px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-[#9c4522]"
              >
                Turn my proof into one clean PDF — $9
              </Link>
              <Link
                to="/dispute-deadline-calculator"
                className="block text-center text-xs font-medium text-[#54565c] underline underline-offset-4 hover:text-[#16181d]"
              >
                Check your 60-day FCBA / Reg E deadline →
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-[#e2ded6]">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-[#6b6a66]">
          <Link to="/" className="hover:text-[#16181d]">
            ← Back to DisputePack.org
          </Link>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/how-to-dispute-a-credit-card-charge" className="hover:text-[#16181d]">
              Full dispute guide
            </Link>
            <Link to="/dispute-deadline-calculator" className="hover:text-[#16181d]">
              Deadline calculator
            </Link>
            <Link to="/chargeback-reason-code-finder" className="hover:text-[#16181d]">
              Reason codes
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
