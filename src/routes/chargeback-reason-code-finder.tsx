import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import type { DisputeTypeId } from "~/lib/packet";

type Network = "visa" | "mastercard" | "amex" | "discover";

type ReasonEntry = {
  id: DisputeTypeId;
  label: string;
  codes: Record<Network, { code: string; name: string; window: string }>;
  winningProof: string[];
};

const NETWORKS: { id: Network; label: string }[] = [
  { id: "visa", label: "Visa" },
  { id: "mastercard", label: "Mastercard" },
  { id: "amex", label: "American Express" },
  { id: "discover", label: "Discover" },
];

const REASONS: ReasonEntry[] = [
  {
    id: "never-arrived",
    label: "Item Never Arrived",
    codes: {
      visa: { code: "13.1", name: "Merchandise / Services Not Received", window: "120 days from expected delivery (60d FCBA)" },
      mastercard: { code: "4855", name: "Goods or Services Not Provided", window: "120 days from expected delivery (60d FCBA)" },
      amex: { code: "C08", name: "Goods/Services Not Received or Only Partially Received", window: "120 days (60d FCBA written notice)" },
      discover: { code: "RG", name: "Non-Receipt of Goods or Services", window: "120 days (60d FCBA written notice)" },
    },
    winningProof: [
      "Order confirmation showing the promised delivery date and shipping address.",
      "Carrier tracking screenshot showing 'Label Created', stalled transit, or wrong city.",
      "Screenshots of emails/chats asking the merchant to reship or refund with no resolution.",
    ],
  },
  {
    id: "not-as-described",
    label: "Defective / Not as Described",
    codes: {
      visa: { code: "13.3", name: "Not as Described or Defective Merchandise", window: "120 days from receipt (60d FCBA)" },
      mastercard: { code: "4853", name: "Cardholder Dispute — Defective / Not as Described", window: "120 days from receipt (60d FCBA)" },
      amex: { code: "C31 / C32", name: "Goods/Services Not as Described or Damaged", window: "120 days (60d FCBA written notice)" },
      discover: { code: "RM", name: "Quality of Goods or Services", window: "120 days (60d FCBA written notice)" },
    },
    winningProof: [
      "Screenshot of the original product listing or written promise.",
      "Clear photos showing the defect, damage, or mismatch.",
      "Proof you contacted the seller to return or exchange it (and return tracking if sent back).",
    ],
  },
  {
    id: "cancelled-subscription",
    label: "Cancelled Subscription Still Billing",
    codes: {
      visa: { code: "13.2", name: "Cancelled Recurring Transaction", window: "120 days from charge date (60d FCBA)" },
      mastercard: { code: "4841", name: "Cancelled Recurring or Digital Goods Transactions", window: "120 days from charge date (60d FCBA)" },
      amex: { code: "C28", name: "Cancelled Recurring Billing", window: "120 days (60d FCBA written notice)" },
      discover: { code: "DP / UA", name: "Cancelled Recurring Transaction", window: "120 days (60d FCBA written notice)" },
    },
    winningProof: [
      "Cancellation confirmation email, account-settings screenshot, or written cancellation notice with date.",
      "Statement screenshot showing the charge posted after your cancellation date.",
      "Follow-up email/chat asking the merchant to reverse the post-cancellation charge.",
    ],
  },
  {
    id: "double-charge",
    label: "Double / Unauthorized Charge",
    codes: {
      visa: { code: "12.6.1 / 10.4", name: "Duplicate Processing / Other Fraud — Card Absent", window: "120 days (60d FCBA written notice)" },
      mastercard: { code: "4834 / 4837", name: "Duplicate Processing / No Cardholder Authorization", window: "120 days (60d FCBA written notice)" },
      amex: { code: "P08 / F29", name: "Duplicate Charge / Card Not Present Fraud", window: "120 days (60d FCBA written notice)" },
      discover: { code: "DP / UA02", name: "Duplicate Processing / Fraud Card-Not-Present", window: "120 days (60d FCBA written notice)" },
    },
    winningProof: [
      "Billing statement showing both identical charges (same merchant, amount, and date).",
      "Single order receipt proving you only authorized one purchase.",
      "Merchant message refusing or failing to void the duplicate charge.",
    ],
  },
  {
    id: "service-not-rendered",
    label: "Service Not Rendered / Contractor",
    codes: {
      visa: { code: "13.1", name: "Services Not Received", window: "120 days from expected service date (60d FCBA)" },
      mastercard: { code: "4855", name: "Goods or Services Not Provided", window: "120 days from expected service date (60d FCBA)" },
      amex: { code: "C08", name: "Services Not Received", window: "120 days (60d FCBA written notice)" },
      discover: { code: "RG", name: "Non-Receipt of Services", window: "120 days (60d FCBA written notice)" },
    },
    winningProof: [
      "Signed contract, estimate, or invoice showing the scheduled work and deposit paid.",
      "Chronological log of missed dates and unanswered calls/texts.",
      "Written demand requesting completion or a refund of your deposit.",
    ],
  },
  {
    id: "travel-refund",
    label: "Cancelled Flight / Travel Refund",
    codes: {
      visa: { code: "13.1 / 13.6", name: "Services Not Received / Credit Not Processed", window: "120 days from travel date (60d FCBA)" },
      mastercard: { code: "4855 / 4860", name: "Services Not Provided / Credit Not Processed", window: "120 days from travel date (60d FCBA)" },
      amex: { code: "C08 / C04", name: "Services Not Received / Credit Not Processed", window: "120 days (60d FCBA written notice)" },
      discover: { code: "RG / RN2", name: "Non-Receipt of Services / Credit Not Processed", window: "120 days (60d FCBA written notice)" },
    },
    winningProof: [
      "Original booking confirmation showing flight/stay dates and total paid.",
      "Cancellation or significant schedule-change notice from the airline or travel provider.",
      "Proof you declined a voucher and requested a cash refund to your original card.",
    ],
  },
];

export const Route = createFileRoute("/chargeback-reason-code-finder")({
  head: () => ({
    meta: [
      { title: "Free Chargeback Reason Code Finder (Visa, MC, Amex, Discover)" },
      {
        name: "description",
        content:
          "Look up the exact Visa, Mastercard, Amex, or Discover chargeback reason code for your dispute, see the filing window, and see what proof wins.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://www.disputepack.org/chargeback-reason-code-finder",
      },
    ],
    links: [
      { rel: "canonical", href: "https://www.disputepack.org/chargeback-reason-code-finder" },
    ],
  }),
  component: ReasonCodeFinder,
});

function ReasonCodeFinder() {
  const [network, setNetwork] = useState<Network>("visa");
  const [reasonId, setReasonId] = useState<DisputeTypeId>("never-arrived");

  const activeReason = REASONS.find((r) => r.id === reasonId) ?? REASONS[0];
  const match = activeReason.codes[network];

  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-baseline text-lg font-semibold tracking-tight">
          DisputePack<span className="text-[#b4522a]">.org</span>
        </Link>
        <Link
          to="/build"
          search={{ type: activeReason.id, rail: "credit" }}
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
          Chargeback <span className="text-[#b4522a]">Reason Code Finder</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#54565c]">
          Select your card network and what went wrong to see the official Visa, Mastercard, Amex,
          or Discover chargeback reason code, filing window, and the exact evidence that wins.
        </p>

        <div className="mt-8 grid gap-6 rounded-2xl border border-[#e6e2da] bg-white p-6 sm:grid-cols-2 sm:p-8">
          <div className="space-y-6">
            <div>
              <span className="block text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
                1. Card network
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {NETWORKS.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setNetwork(n.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                      network === n.id
                        ? "border-[#16181d] bg-[#16181d] text-white"
                        : "border-[#e0dcd4] bg-[#fbfaf8] text-[#54565c] hover:border-[#c9c2b5]"
                    }`}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
                2. What happened?
              </span>
              <div className="mt-2.5 space-y-2">
                {REASONS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setReasonId(r.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition ${
                      reasonId === r.id
                        ? "border-[#b4522a] bg-[#fbf6f3] text-[#16181d]"
                        : "border-[#e6e2da] bg-white text-[#54565c] hover:border-[#c9c2b5]"
                    }`}
                  >
                    <span>{r.label}</span>
                    <span className="text-xs text-[#b4522a]">{reasonId === r.id ? "✓" : "→"}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#e0c8bc] bg-[#fbf6f3] p-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#b4522a] uppercase">
                {NETWORKS.find((n) => n.id === network)?.label} Reason Code
              </p>
              <p className="mt-2 font-mono text-3xl font-bold text-[#16181d]">{match.code}</p>
              <p className="mt-1 text-base font-semibold text-[#16181d]">{match.name}</p>
              <p className="mt-2 text-xs text-[#54565c]">
                <strong>Filing window:</strong> {match.window}
              </p>

              <div className="mt-5 border-t border-[#e8d5cb] pt-4">
                <p className="text-xs font-semibold tracking-wide text-[#16181d] uppercase">
                  Evidence that wins this code
                </p>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#3c3f45]">
                  {activeReason.winningProof.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <Link
                to="/build"
                search={{ type: activeReason.id, rail: "credit" }}
                className="block rounded-full bg-[#b4522a] px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-[#9c4522]"
              >
                Build my {activeReason.label} PDF — $9
              </Link>
              <Link
                to="/dispute-evidence-checker"
                className="block text-center text-xs font-medium text-[#54565c] underline underline-offset-4 hover:text-[#16181d]"
              >
                Check if your evidence is strong enough →
              </Link>
            </div>
          </div>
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
            <Link to="/dispute-evidence-checker" className="hover:text-[#16181d]">
              Evidence checker
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
