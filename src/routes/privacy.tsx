import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — DisputePack" },
      {
        name: "description",
        content:
          "DisputePack processes your dispute details, screenshots, and PDFs 100% locally in your browser. Nothing is uploaded to our servers.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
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
        <p className="text-xs font-medium tracking-wide text-[#6b6a66] uppercase">Privacy Policy</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Your evidence never leaves your browser.
        </h1>
        <p className="mt-3 text-sm text-[#6b6a66]">Effective date: December 2026 · disputepack.org</p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-[#3c3f45]">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">1. Local-Only Packet Assembly</h2>
            <p>
              DisputePack is built so that your personal contact details, bank name, account last 4
              digits, dispute narrative, timeline events, and uploaded screenshots are processed
              exclusively inside your web browser. We never upload, store, inspect, or transmit your
              dispute packet contents or PDF files to our servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">2. Temporary Browser Storage</h2>
            <p>
              While you build a packet, your draft fields and exhibit images are saved locally in
              your browser&apos;s storage (<code>localStorage</code> and <code>IndexedDB</code>) so
              you do not lose your work if you refresh the page or complete checkout. You can erase
              all locally saved data at any time by clicking <strong>Clear data</strong> in the
              builder header or clearing your browser site data.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">3. Payment Processing</h2>
            <p>
              When you purchase a clean PDF export ($9 one-time), checkout and billing are handled
              by our Merchant of Record, <strong>Lemon Squeezy</strong> (and its payment partners,
              including Stripe). DisputePack does not collect or store your payment card details. We
              only verify your checkout token or receipt license key so your browser can unlock the
              unwatermarked PDF download.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">4. Server Logs &amp; Security</h2>
            <p>
              Standard web server and CDN (Cloudflare) access logs may record basic technical
              metadata such as IP address, browser user agent, and requested page paths to protect
              the service against abuse. These logs never contain your dispute form inputs or
              screenshots.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#16181d]">5. Contact</h2>
            <p>
              Questions about privacy or your order? Email us at{" "}
              <a
                href="mailto:support@disputepack.org"
                className="font-medium text-[#b4522a] underline underline-offset-4"
              >
                support@disputepack.org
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
