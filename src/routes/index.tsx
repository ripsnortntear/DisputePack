import { createFileRoute, Link } from "@tanstack/react-router";

import type { DisputeTypeId } from "~/lib/packet";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DisputePack — Turn messy screenshots into one bank-ready chargeback PDF" },
      {
        name: "description",
        content:
          "Build a formal credit card, debit card, or PayPal chargeback dispute packet in 2 minutes: FCBA or Reg E cover letter, chronological timeline, and numbered exhibits. 100% private in your browser.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DisputePack" },
      { property: "og:url", content: "https://disputepack.org/" },
      {
        property: "og:title",
        content: "DisputePack — Turn messy screenshots into one bank-ready chargeback PDF",
      },
      {
        property: "og:description",
        content:
          "Organize receipts, timelines, and screenshots into one bank-ready FCBA/Reg E dispute PDF in 2 minutes. Nothing leaves your browser.",
      },
      { name: "twitter:card", content: "summary" },
      {
        name: "twitter:title",
        content: "DisputePack — Bank-Ready Chargeback Evidence Packet Builder",
      },
      {
        name: "twitter:description",
        content:
          "Turn messy screenshots into one bank-ready chargeback PDF with an FCBA cover letter, timeline, and numbered exhibits. 100% browser-local.",
      },
    ],
    links: [{ rel: "canonical", href: "https://disputepack.org/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "DisputePack",
          url: "https://disputepack.org/",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          description:
            "Browser-only consumer chargeback and billing dispute evidence packet PDF builder with FCBA and Regulation E cover letters, timelines, and numbered exhibits.",
          offers: {
            "@type": "Offer",
            price: "9.00",
            priceCurrency: "USD",
          },
        }),
      },
    ],
  }),
  component: Home,
});

const DISPUTE_TYPES: { id: DisputeTypeId; name: string; blurb: string }[] = [
  {
    id: "never-arrived",
    name: "Item Never Arrived",
    blurb: "Paid, waited, and the package never showed up.",
  },
  {
    id: "not-as-described",
    name: "Defective / Not as Described",
    blurb: "What arrived isn't what the listing promised.",
  },
  {
    id: "cancelled-subscription",
    name: "Cancelled Subscription Still Billing",
    blurb: "You cancelled, and the charges kept coming.",
  },
  {
    id: "double-charge",
    name: "Double / Unauthorized Charge",
    blurb: "Charged twice, or charged for something you never bought.",
  },
  {
    id: "service-not-rendered",
    name: "Service Not Rendered",
    blurb: "The work was paid for and never done.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Pick your dispute type",
    body: "Five common chargeback situations. Choose the one that matches, and we load the right structure and language for it.",
  },
  {
    n: "02",
    title: "Add your timeline",
    body: "Quick-add the key moments — order date, delivery date, first contact, their final answer. Two minutes of typing, sorted into order.",
  },
  {
    n: "03",
    title: "Drop in your screenshots",
    body: "Receipts, order confirmations, support chats. They become numbered exhibits — A, B, C — with captions, in the packet.",
  },
];

function Home() {
  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      {/* Nav */}
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-baseline gap-1 text-lg font-semibold tracking-tight">
          DisputePack
          <span className="text-[#b4522a]">.</span>
        </Link>
        <Link
          to="/build"
          className="rounded-full bg-[#16181d] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#2c3038]"
        >
          Build my packet
        </Link>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-10 pb-16 sm:pt-16 sm:pb-24">
        <p className="mb-6 inline-block rounded-full border border-[#e2ded6] bg-white px-3 py-1 text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
          For Chase, Amex and PayPal disputes
        </p>
        <h1 className="max-w-3xl text-4xl leading-[1.05] font-semibold tracking-[-0.02em] sm:text-6xl">
          Turn your messy screenshots into one bank-ready PDF —{" "}
          <span className="text-[#b4522a]">and get your money back.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#54565c]">
          Banks don't reject you because you're wrong. They reject you because your evidence arrives
          as nine loose screenshots and a paragraph of frustration. DisputePack turns that into a
          formal packet a claims agent can approve in one read.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link
            to="/build"
            className="rounded-full bg-[#b4522a] px-6 py-3 text-base font-medium text-white shadow-sm transition hover:bg-[#9c4522]"
          >
            Start my packet — free
          </Link>
          <p className="text-sm text-[#6b6a66]">
            Free to build and preview. <span className="font-medium text-[#16181d]">$9</span> to
            download the clean PDF.
          </p>
        </div>

        <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 border-t border-[#e2ded6] pt-8 sm:grid-cols-3">
          {[
            ["One PDF, not nine", "Cover letter, timeline, exhibits."],
            ["2 minutes", "To a complete first draft."],
            ["Nothing uploaded", "Built entirely in your browser."],
          ].map(([term, desc]) => (
            <div key={term}>
              <dt className="text-sm font-semibold">{term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#6b6a66]">{desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Dispute types */}
      <section id="types" className="border-y border-[#e2ded6] bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Which one is yours?
          </h2>
          <p className="mt-3 max-w-lg text-[#54565c]">
            Each dispute type gets its own cover-letter language and evidence checklist. Pick one to
            start your packet.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {DISPUTE_TYPES.map((type, i) => (
              <li key={type.name} className={i === 0 ? "sm:col-span-2" : undefined}>
                <Link
                  to="/build"
                  search={{ type: type.id }}
                  className="group flex h-full items-start justify-between gap-6 rounded-xl border border-[#e6e2da] bg-[#fbfaf8] p-5 transition hover:border-[#c9c2b5] hover:bg-[#f6f3ee]"
                >
                  <span>
                    <span className="block font-medium">{type.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#6b6a66]">
                      {type.blurb}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-[#b4522a] transition group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">How it works</h2>
        <ol className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {STEPS.map((step) => (
            <li key={step.n} className="border-t-2 border-[#16181d] pt-5">
              <span className="font-mono text-xs tracking-widest text-[#b4522a]">{step.n}</span>
              <h3 className="mt-2 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#54565c]">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-xl bg-[#16181d] p-6 text-white sm:p-8">
          <p className="max-w-2xl text-lg leading-relaxed">
            What comes out: an FCBA cover letter, a dated timeline of what happened, and numbered
            exhibits with captions — one PDF you can attach to your bank's dispute form or email
            straight to claims.
          </p>
        </div>
      </section>

      {/* Privacy */}
      <section className="border-y border-[#e2ded6] bg-white">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 py-16 sm:grid-cols-[1fr_1.2fr] sm:py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Nothing leaves your browser.
          </h2>
          <div className="space-y-4 text-[#54565c]">
            <p>
              Your screenshots, receipts and bank details are the most sensitive files you own. So
              they never touch a server — not ours, not anyone's.
            </p>
            <p>
              The whole packet is assembled inside this browser tab. No account, no upload, no copy
              of your evidence sitting in someone else's storage. Close the tab and it's gone.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <div className="grid gap-8 sm:grid-cols-[1.1fr_1fr] sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Build it free. Pay once, when it's ready.
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-[#54565c]">
              Everything up to the download is free: pick your type, build the timeline, add your
              screenshots, preview the whole packet with a watermark. When it looks right, $9 gets
              you the clean, unwatermarked PDF.
            </p>
          </div>
          <div className="rounded-xl border border-[#e6e2da] bg-white p-6">
            <p className="text-sm font-medium tracking-wide text-[#6b6a66] uppercase">
              One packet
            </p>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight">$9</span>
              <span className="text-sm text-[#6b6a66]">one-time</span>
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[#54565c]">
              <li>Free to build and preview</li>
              <li>No subscription, no account</li>
              <li>Clean PDF, ready to attach</li>
            </ul>
            <Link
              to="/build"
              className="mt-6 block rounded-full bg-[#b4522a] px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-[#9c4522]"
            >
              Start my packet
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e2ded6]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-[#6b6a66] sm:flex-row sm:items-center sm:justify-between">
          <p>DisputePack — evidence packets for everyday chargebacks. Runs entirely in your browser.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-[#16181d]">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-[#16181d]">
              Terms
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
