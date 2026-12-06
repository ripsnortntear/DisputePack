import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — DisputePack" },
      {
        name: "description",
        content:
          "Terms of Service, non-legal-advice notice, and refund policy for DisputePack (disputepack.org).",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-baseline gap-1 text-lg font-semibold tracking-tight">
          DisputePack<span className="text-[#b4522a]">.</span>
        </Link>
        <Link
          to="/build"
          className="rounded-full bg-[#16181d] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#2c3038]"
        >
          Build my packet
        </Link>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10 pb-20">
        <p className="text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
          Terms of Service
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Plain-English terms for using DisputePack.
        </h1>
        <p className="mt-3 text-sm text-[#6b6a66]">Effective date: December 2026 · disputepack.org</p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-[#3c3f45]">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">1. Not Legal Advice</h2>
            <p>
              DisputePack is a self-service document formatting tool. We are not a law firm, we do
              not provide legal advice, and using DisputePack does not create an attorney-client
              relationship. You are responsible for reviewing every fact, date, dollar amount, and
              exhibit in your generated PDF before submitting it to your bank, card issuer, or
              payment provider.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">2. No Guarantee of Outcome</h2>
            <p>
              Chargeback and billing error decisions are made solely by your financial institution
              or payment platform under their rules and applicable law. DisputePack helps you present
              your factual record cleanly, but we cannot guarantee that any dispute will be approved
              or refunded.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">3. Truthful Submissions Only</h2>
            <p>
              You agree to use DisputePack only for genuine, truthful disputes and never to create
              fraudulent chargebacks, fabricated receipts, or misleading claims.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">4. Pricing &amp; Refunds</h2>
            <p>
              Building and previewing your packet (including downloading a watermarked preview PDF)
              is free. Unlocking the clean, unwatermarked PDF costs a one-time fee of $9 USD,
              processed by our Merchant of Record, Lemon Squeezy. If you experience a technical
              issue that prevents you from downloading your clean PDF, email{" "}
              <a
                href="mailto:contact@disputepack.org"
                className="font-medium text-[#b4522a] underline underline-offset-4"
              >
                contact@disputepack.org
              </a>{" "}
              within 14 days with your order number and we will either resolve it or issue a full
              refund.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">5. Contact</h2>
            <p>
              For support or refund requests, contact{" "}
              <a
                href="mailto:contact@disputepack.org"
                className="font-medium text-[#b4522a] underline underline-offset-4"
              >
                contact@disputepack.org
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-[#e2ded6]">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-[#6b6a66]">
          <Link to="/" className="hover:text-[#16181d]">
            ← Back to DisputePack
          </Link>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[#16181d]">
              Privacy
            </Link>
            <a href="mailto:contact@disputepack.org" className="hover:text-[#16181d]">
              contact@disputepack.org
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
