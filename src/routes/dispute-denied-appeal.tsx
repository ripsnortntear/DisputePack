import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

type RebuttalCase = {
  id: string;
  merchantClaim: string;
  whyBanksBuyIt: string;
  howToBeatIt: string[];
};

const REBUTTALS: RebuttalCase[] = [
  {
    id: "delivered",
    merchantClaim: "“Carrier tracking shows Delivered” (but you never got it)",
    whyBanksBuyIt:
      "Automated merchant software (Chargeflow, Chargebacks911) dumps a generic tracking status into the bank portal without proving it went to your actual street address.",
    howToBeatIt: [
      "Screenshot the carrier’s proof-of-delivery photo (if it shows a different porch/door) or GPS/weight details.",
      "Ask the carrier for a written missing-package investigation number or confirmation that the shipping label address does not match yours.",
      "Attach your order confirmation showing your correct shipping address alongside the carrier mismatch.",
    ],
  },
  {
    id: "norefunds",
    merchantClaim: "“Our Terms of Service say No Refunds / All Sales Final”",
    whyBanksBuyIt:
      "Merchants paste a screenshot of their checkout Terms of Service hoping the bank stops reading.",
    howToBeatIt: [
      "A ‘No Refunds’ policy does NOT override federal billing-error rights when an item is defective, materially not as described, or never delivered.",
      "Attach photos comparing the listing’s exact promise against what actually arrived.",
      "Show dated emails proving you gave the merchant a fair chance to fix or replace the item before disputing.",
    ],
  },
  {
    id: "didntcancel",
    merchantClaim: "“The customer never cancelled in time”",
    whyBanksBuyIt:
      "Subscription merchants send internal billing logs showing an active account without mentioning your cancellation request.",
    howToBeatIt: [
      "Attach your cancellation confirmation email, support ticket, or account-settings screenshot with the visible date.",
      "If they forced a phone-only or broken cancellation flow, attach screenshots of the error page or emails requesting cancellation.",
      "Highlight the gap between your cancellation date and the subsequent charge date in your Timeline table.",
    ],
  },
  {
    id: "authorized",
    merchantClaim: "“IP address / device matched, so the customer authorized it”",
    whyBanksBuyIt:
      "Merchant fraud platforms (Sift, Verifi) attach IP logs to argue 'friendly fraud' — even when the dispute is about a duplicate charge or unperformed service.",
    howToBeatIt: [
      "Clarify whether you are disputing a duplicate charge, an unrendered service, or an unauthorized renewal — IP logs from an earlier valid purchase do not authorize a later error.",
      "Attach your single order receipt next to the bank statement showing two identical charges.",
      "State clearly in your cover letter that you are requesting a formal second-round review under Regulation Z §1026.13.",
    ],
  },
];

export const Route = createFileRoute("/dispute-denied-appeal")({
  head: () => ({
    meta: [
      { title: "Credit Card Dispute Denied? How to Appeal & Win ($9 PDF)" },
      {
        name: "description",
        content:
          "Bank denied your chargeback after a merchant rebuttal? See how merchant software fights claims and build a second-round appeal PDF in 2 minutes ($9).",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://www.disputepack.org/dispute-denied-appeal" },
    ],
    links: [{ rel: "canonical", href: "https://www.disputepack.org/dispute-denied-appeal" }],
  }),
  component: DisputeDeniedAppeal,
});

function DisputeDeniedAppeal() {
  const [selected, setSelected] = useState<string>(REBUTTALS[0].id);
  const active = REBUTTALS.find((r) => r.id === selected) ?? REBUTTALS[0];

  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-baseline text-lg font-semibold tracking-tight">
          DisputePack<span className="text-[#b4522a]">.org</span>
        </Link>
        <Link
          to="/build"
          search={{ type: "dispute-rebuttal", rail: "credit" }}
          className="rounded-full bg-[#16181d] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#2c3038]"
        >
          Build rebuttal packet
        </Link>
      </header>

      <main className="mx-auto max-w-4xl px-6 pt-8 pb-20">
        <p className="inline-block rounded-full border border-[#e2ded6] bg-white px-3 py-1 text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
          Second-Round Appeal · Merchant Rebuttal Decoder
        </p>
        <h1 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.02em] sm:text-5xl">
          Credit Card Dispute Denied?{" "}
          <span className="text-[#b4522a]">How to Beat a Merchant Rebuttal</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#54565c]">
          Merchants use automated representment platforms (like Chargebacks911, Chargeflow, Verifi,
          and Sift) to fire back boilerplate rebuttals. Pick what the merchant claimed below to see
          how to counter it in a crisp second-round appeal PDF.
        </p>

        <div className="mt-8 grid gap-6 rounded-2xl border border-[#e6e2da] bg-white p-6 sm:grid-cols-2 sm:p-8">
          <div className="space-y-2.5">
            <p className="text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
              What did the merchant claim?
            </p>
            {REBUTTALS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelected(r.id)}
                className={`flex w-full items-start justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${
                  selected === r.id
                    ? "border-[#b4522a] bg-[#fbf6f3] text-[#16181d]"
                    : "border-[#e6e2da] bg-white text-[#54565c] hover:border-[#c9c2b5]"
                }`}
              >
                <span>{r.merchantClaim}</span>
                <span className="shrink-0 text-xs text-[#b4522a]">
                  {selected === r.id ? "✓" : "→"}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#e0c8bc] bg-[#fbf6f3] p-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#b4522a] uppercase">
                Why banks accept this at first
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#3c3f45]">{active.whyBanksBuyIt}</p>

              <div className="mt-5 border-t border-[#e8d5cb] pt-4">
                <p className="text-xs font-semibold tracking-wide text-[#16181d] uppercase">
                  How to counter it in your appeal PDF
                </p>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#3c3f45]">
                  {active.howToBeatIt.map((step) => (
                    <li key={step}>• {step}</li>
                  ))}
                </ul>
              </div>
            </div>

            <Link
              to="/build"
              search={{ type: "dispute-rebuttal", rail: "credit" }}
              className="mt-6 block rounded-full bg-[#b4522a] px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-[#9c4522]"
            >
              Build my second-round appeal PDF — $9
            </Link>
          </div>
        </div>

        <section className="mt-10 rounded-xl border border-[#e6e2da] bg-white p-6 text-sm leading-relaxed text-[#3c3f45]">
          <h2 className="text-lg font-semibold text-[#16181d]">
            Always request the merchant’s evidence first
          </h2>
          <p className="mt-2">
            Under Regulation Z (12 C.F.R. §1026.13), if your card issuer denies your billing-error
            claim, you have the right to request copies of the documents the merchant submitted.
            Address the merchant’s exact claim point-by-point in one concise PDF — and if the bank
            ignored federal timelines or failed to conduct a reasonable investigation, you can also
            file a complaint with the Consumer Financial Protection Bureau (CFPB).
          </p>
        </section>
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
