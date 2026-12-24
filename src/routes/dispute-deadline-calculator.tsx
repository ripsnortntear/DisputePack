import { Link, createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import type { Rail } from "~/lib/packet";
import { RAILS, formatDate, todayISO } from "~/lib/packet";

const CALC_FAQS = [
  {
    q: "How many days do I have to dispute a credit card charge?",
    a: "Under the federal Fair Credit Billing Act (15 U.S.C. §1666 / Reg Z), written notice of a billing error must reach your card issuer within 60 days after the first statement showing the error was sent. Many Visa/Mastercard/Amex network rules also allow up to 120 days from the transaction or expected delivery date.",
  },
  {
    q: "Is the deadline different for debit cards?",
    a: "Yes. Under Regulation E (12 C.F.R. §1005.11), you have 60 days from the statement date to report an error. For unauthorized debit transfers, reporting within 2 business days caps liability at $50 (up to $500 if reported within 60 days).",
  },
  {
    q: "What about PayPal, Venmo, or Cash App?",
    a: "Digital wallets are not covered by FCBA. PayPal Buyer Protection generally allows 180 days from the transaction date to open a dispute, while Cash App and Venmo typically enforce a 60-day reporting window under their user agreements.",
  },
];

export const Route = createFileRoute("/dispute-deadline-calculator")({
  head: () => ({
    meta: [
      { title: "Free FCBA & Reg E Dispute Deadline Calculator — DisputePack" },
      {
        name: "description",
        content:
          "Check how many days you have left to dispute a credit card (FCBA), debit card (Reg E), PayPal, Venmo, or Cash App charge — free calculator.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.disputepack.org/dispute-deadline-calculator" },
      {
        property: "og:title",
        content: "Free FCBA & Reg E Dispute Deadline Calculator — DisputePack",
      },
      {
        property: "og:description",
        content:
          "Enter your payment method and statement date to see your exact legal dispute deadline and days remaining.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://www.disputepack.org/dispute-deadline-calculator" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: CALC_FAQS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }),
      },
    ],
  }),
  component: DeadlineCalculator,
});

function addDaysISO(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(d.getTime())) return "";
  d.setDate(d.getDate() + days);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function diffDaysFromToday(targetISO: string): number {
  const now = new Date(`${todayISO()}T12:00:00`);
  const target = new Date(`${targetISO}T12:00:00`);
  return Math.round((target.getTime() - now.getTime()) / 86_400_000);
}

function defaultStartDate(): string {
  return addDaysISO(todayISO(), -25);
}

function DeadlineCalculator() {
  const [rail, setRail] = useState<Rail>("credit");
  const [baseDate, setBaseDate] = useState<string>(defaultStartDate);

  const result = useMemo(() => {
    if (!baseDate) return null;

    if (rail === "credit") {
      const fcbaDate = addDaysISO(baseDate, 60);
      const networkDate = addDaysISO(baseDate, 120);
      const ackDate = addDaysISO(todayISO(), 30);
      const resolveDate = addDaysISO(todayISO(), 90);
      return {
        rule: "Fair Credit Billing Act (15 U.S.C. §1666 / Reg Z §1026.13)",
        primaryLabel: "60-day FCBA written notice deadline",
        primaryDate: fcbaDate,
        daysLeft: diffDaysFromToday(fcbaDate),
        secondaryNote: `Card network chargeback rules (Visa/Mastercard/Amex) often extend up to 120 days (${formatDate(networkDate)}), but written FCBA notice within 60 days gives you the strongest federal protection.`,
        bankResponse:
          "Your card issuer must acknowledge within 30 days and resolve within 2 billing cycles (max 90 days).",
        milestones: [
          { label: "Statement date", date: formatDate(baseDate) },
          { label: "60-day FCBA deadline", date: formatDate(fcbaDate) },
          { label: "If filed today → bank must acknowledge by", date: formatDate(ackDate) },
          { label: "If filed today → bank must resolve by (90d)", date: formatDate(resolveDate) },
        ],
      };
    }

    if (rail === "debit") {
      const regEDate = addDaysISO(baseDate, 60);
      const ackDate = addDaysISO(todayISO(), 14);
      const resolveDate = addDaysISO(todayISO(), 45);
      return {
        rule: "Electronic Fund Transfer Act (Reg E, 12 C.F.R. §1005.11)",
        primaryLabel: "60-day Regulation E statement deadline",
        primaryDate: regEDate,
        daysLeft: diffDaysFromToday(regEDate),
        secondaryNote:
          "For unauthorized debit transfers, reporting within 2 business days of noticing caps liability at $50 (up to $500 if reported within 60 days).",
        bankResponse:
          "Your bank must investigate and resolve within 10 business days (or up to 45 days if provisional credit is issued).",
        milestones: [
          { label: "Statement date", date: formatDate(baseDate) },
          { label: "60-day Reg E deadline", date: formatDate(regEDate) },
          { label: "If filed today → 10-business-day target", date: formatDate(ackDate) },
          { label: "Max resolution w/ provisional credit (45d)", date: formatDate(resolveDate) },
        ],
      };
    }

    if (rail === "paypal") {
      const ppDate = addDaysISO(baseDate, 180);
      const escalateDate = addDaysISO(todayISO(), 20);
      return {
        rule: "PayPal User Agreement & Buyer Protection (FCBA does not apply)",
        primaryLabel: "180-day PayPal Buyer Protection deadline",
        primaryDate: ppDate,
        daysLeft: diffDaysFromToday(ppDate),
        secondaryNote:
          "Once opened in the Resolution Center, you must escalate a PayPal dispute to a claim within 20 days if the seller doesn’t resolve it.",
        bankResponse:
          "PayPal reviews under its Buyer Protection rules. If you paid with a credit card through PayPal, you may also have a 60-day FCBA right with your card issuer.",
        milestones: [
          { label: "Transaction date", date: formatDate(baseDate) },
          { label: "180-day PayPal dispute window", date: formatDate(ppDate) },
          { label: "If opened today → escalate to claim by (20d)", date: formatDate(escalateDate) },
        ],
      };
    }

    const walletDate = addDaysISO(baseDate, 60);
    const label = rail === "venmo" ? "Venmo" : "Cash App";
    return {
      rule: `${label} User Agreement (FCBA does not cover wallet balances)`,
      primaryLabel: `60-day ${label} dispute window`,
      primaryDate: walletDate,
      daysLeft: diffDaysFromToday(walletDate),
      secondaryNote: `Report unauthorized or undelivered ${label} transactions as soon as possible. If funded by a linked credit card, you may also file an FCBA dispute directly with your card issuer.`,
      bankResponse: `${label} reviews claims under its User Agreement timelines (or Reg E if billed to a Cash Card / Venmo Debit Card).`,
      milestones: [
        { label: "Transaction date", date: formatDate(baseDate) },
        { label: `60-day ${label} reporting window`, date: formatDate(walletDate) },
      ],
    };
  }, [rail, baseDate]);

  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-baseline text-lg font-semibold tracking-tight">
          DisputePack<span className="text-[#b4522a]">.org</span>
        </Link>
        <Link
          to="/build"
          search={{ rail }}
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
          Chargeback &amp; Billing Dispute{" "}
          <span className="text-[#b4522a]">Deadline Calculator</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#54565c]">
          Check how many days you have left to file a formal credit card (FCBA), debit card (Reg E),
          PayPal, Venmo, or Cash App dispute — 100% free, runs in your browser.
        </p>

        <div className="mt-8 grid gap-6 rounded-2xl border border-[#e6e2da] bg-white p-6 sm:grid-cols-2 sm:p-8">
          <div className="space-y-5">
            <div>
              <span className="block text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
                1. How did you pay?
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {RAILS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRail(r.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                      rail === r.id
                        ? "border-[#16181d] bg-[#16181d] text-white"
                        : "border-[#e0dcd4] bg-[#fbfaf8] text-[#54565c] hover:border-[#c9c2b5]"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block">
                <span className="block text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
                  2.{" "}
                  {rail === "credit" || rail === "debit"
                    ? "Statement date showing the charge"
                    : "Transaction date"}
                </span>
                <input
                  type="date"
                  value={baseDate}
                  onChange={(e) => setBaseDate(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#e0dcd4] bg-white px-3 py-2.5 text-sm text-[#16181d] outline-none focus:border-[#b4522a] focus:ring-2 focus:ring-[#b4522a]/15"
                />
              </label>
              <p className="mt-1.5 text-xs text-[#8b8880]">
                {rail === "credit" || rail === "debit"
                  ? "Use the date on the first monthly statement where the error appeared."
                  : "Use the date the payment was sent."}
              </p>
            </div>
          </div>

          {result && (
            <div className="flex flex-col justify-between rounded-xl border border-[#e0c8bc] bg-[#fbf6f3] p-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#b4522a] uppercase">
                  {result.primaryLabel}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-[#16181d]">
                  {formatDate(result.primaryDate)}
                </p>
                <p className="mt-1 text-sm font-medium">
                  {result.daysLeft > 0 ? (
                    <span className="text-[#1f5c32]">
                      {result.daysLeft} day{result.daysLeft === 1 ? "" : "s"} remaining
                    </span>
                  ) : result.daysLeft === 0 ? (
                    <span className="text-[#b4522a]">Deadline is today — submit today</span>
                  ) : (
                    <span className="text-[#9c4522]">
                      {Math.abs(result.daysLeft)} day{Math.abs(result.daysLeft) === 1 ? "" : "s"}{" "}
                      past the primary window
                    </span>
                  )}
                </p>

                <div className="mt-4 space-y-2 border-t border-[#e8d5cb] pt-3 text-xs leading-relaxed text-[#3c3f45]">
                  <p>
                    <strong className="text-[#16181d]">Rule:</strong> {result.rule}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {result.milestones.map((m) => (
                      <li key={m.label} className="flex items-center justify-between gap-2">
                        <span className="text-[#54565c]">{m.label}</span>
                        <span className="font-mono font-semibold text-[#16181d]">{m.date}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="pt-1">{result.secondaryNote}</p>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <Link
                  to="/build"
                  search={{ rail }}
                  className="block rounded-full bg-[#b4522a] px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-[#9c4522]"
                >
                  {result.daysLeft > 0
                    ? `Build my dispute PDF before it expires — $9`
                    : "Build my dispute PDF anyway — $9"}
                </Link>
                <div className="flex justify-center gap-4 pt-1 text-xs">
                  <Link
                    to="/chargeback-reason-code-finder"
                    className="font-medium text-[#54565c] underline underline-offset-4 hover:text-[#16181d]"
                  >
                    Find reason code
                  </Link>
                  <Link
                    to="/dispute-evidence-checker"
                    className="font-medium text-[#54565c] underline underline-offset-4 hover:text-[#16181d]"
                  >
                    Score my evidence
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">Common deadline questions</h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            {CALC_FAQS.map((item) => (
              <div key={item.q} className="rounded-xl border border-[#e6e2da] bg-white p-5">
                <dt className="text-sm font-semibold text-[#16181d]">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#54565c]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10 text-xs text-[#8b8880]">
          Informational calculator only — not legal advice. Always check your cardholder or user
          agreement for exact filing rules.
        </p>
      </main>

      <footer className="border-t border-[#e2ded6]">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-[#6b6a66]">
          <Link to="/" className="hover:text-[#16181d]">
            ← Back to DisputePack.org
          </Link>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[#16181d]">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-[#16181d]">
              Terms
            </Link>
            <a href="mailto:support@disputepack.org" className="hover:text-[#16181d]">
              support@disputepack.org
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
