import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { GUIDE_LIST } from "~/lib/guides";
import type { DisputeTypeId } from "~/lib/packet";

const FAQS = [
  {
    q: "Does DisputePack upload my screenshots or bank details?",
    a: "Never. Every field you type and every screenshot you drop stays inside your own browser tab. The PDF is generated locally on your device — no account, no cloud AI, and no server storage.",
  },
  {
    q: "Does this work for debit cards, PayPal, Venmo, and Cash App?",
    a: "Yes. DisputePack automatically adjusts the legal basis for how you paid: FCBA / Reg Z for credit cards, EFTA / Reg E for debit cards, and formal user-agreement dispute language for PayPal, Cash App, and Venmo (never citing FCBA where it doesn't apply).",
  },
  {
    q: "Will the PDF fit my bank's upload file size limit?",
    a: "Yes. Most bank dispute portals cap uploads at 5–10 MB. DisputePack automatically compresses and scales exhibit screenshots onto US Letter pages while keeping text sharp and readable.",
  },
  {
    q: "Why is DisputePack $9 when AI dispute sites charge $29+?",
    a: "Because we don't upload your private documents to expensive cloud AI models or lock you into an account. Everything runs directly in your browser using structured US consumer billing rules, so we keep it a flat $9 one-time fee.",
  },
  {
    q: "Is DisputePack legal advice?",
    a: "No. DisputePack is self-service document formatting software that organizes your own facts and exhibits into a clean PDF record. You should review every date, amount, and exhibit before submitting it to your bank.",
  },
  {
    q: "What if I refresh the page or go to Stripe checkout?",
    a: "Your draft and screenshots are saved locally in your browser while you complete the $9 Stripe checkout. When Stripe redirects you back, your packet unlocks immediately — and you can wipe all local data in one click anytime.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DisputePack — Bank-Ready Chargeback PDF Packets ($9)" },
      {
        name: "description",
        content:
          "Turn messy receipts and screenshots into one bank-ready FCBA chargeback PDF in 2 minutes. One-time $9 — 100% private, nothing leaves your browser.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DisputePack" },
      { property: "og:url", content: "https://www.disputepack.org/" },
      {
        property: "og:title",
        content: "DisputePack — Bank-Ready Chargeback PDF Packets ($9)",
      },
      {
        property: "og:description",
        content:
          "Turn messy receipts and screenshots into one bank-ready FCBA chargeback PDF in 2 minutes. One-time $9 — 100% private, nothing leaves your browser.",
      },
      { name: "twitter:card", content: "summary" },
      {
        name: "twitter:title",
        content: "DisputePack — Bank-Ready Chargeback PDF Packets ($9)",
      },
      {
        name: "twitter:description",
        content:
          "Turn messy receipts and screenshots into one bank-ready FCBA chargeback PDF in 2 minutes. One-time $9 — 100% private, nothing leaves your browser.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.disputepack.org/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "DisputePack",
          url: "https://www.disputepack.org/",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          description:
            "Browser-only consumer chargeback and billing dispute evidence packet PDF builder with FCBA and Regulation E cover letters, chronological timelines, exhibit indexes, and numbered exhibits.",
          offers: {
            "@type": "Offer",
            price: "9.00",
            priceCurrency: "USD",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((item) => ({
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
  {
    id: "travel-refund",
    name: "Cancelled Flight / Travel Refund",
    blurb: "Flight or trip was cancelled and they refused a cash refund.",
  },
  {
    id: "warranty-denial",
    name: "Warranty Claim Denied",
    blurb: "Product failed under warranty and the seller refused to honor it.",
  },
  {
    id: "dispute-rebuttal",
    name: "Denied Dispute / Second-Round Appeal",
    blurb: "Your bank denied your first claim after the merchant pushed back.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Pick your dispute type",
    body: "Seven common chargeback situations. Choose the one that matches, and we load the right statute and quick-add events for it.",
  },
  {
    n: "02",
    title: "Add your timeline",
    body: "Quick-add the key moments — order date, delivery date, first contact, their final answer. Two minutes of typing, sorted into order.",
  },
  {
    n: "03",
    title: "Drop in your screenshots",
    body: "Receipts, order confirmations, support chats. They become an Exhibit Index and numbered exhibits — A, B, C — fitted cleanly onto US Letter pages.",
  },
];

type SampleTab = "cover" | "timeline" | "index" | "exhibit";

const SAMPLE_TABS: { id: SampleTab; num: string; label: string }[] = [
  { id: "cover", num: "01", label: "Cover letter" },
  { id: "timeline", num: "02", label: "Timeline" },
  { id: "index", num: "03", label: "Exhibit index" },
  { id: "exhibit", num: "04", label: "Exhibit A" },
];

function SamplePacketShowcase() {
  const [tab, setTab] = useState<SampleTab>("cover");

  return (
    <section id="sample" className="border-y border-[#e2ded6] bg-white">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#b4522a] uppercase">
              Sample output
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              See exactly what your bank receives.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#54565c]">
              Click through a fictional 6-page example (
              <span className="font-mono text-xs text-[#16181d]">
                DisputePacket_Ellis_2026-11-18.pdf
              </span>
              ). Clean US Letter layout, running headers, and cross-referenced exhibits.
            </p>
          </div>
          <Link
            to="/build"
            className="rounded-full bg-[#16181d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#2c3038]"
          >
            Build yours — free
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {SAMPLE_TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                  active
                    ? "border-[#16181d] bg-[#16181d] text-white"
                    : "border-[#e0dcd4] bg-[#fbfaf8] text-[#54565c] hover:border-[#c9c2b5]"
                }`}
              >
                <span className="mr-1.5 font-mono opacity-65">{t.num}</span>
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-[#e6e2da] bg-[#efede8] p-4 sm:p-8">
          <div className="dp-paper mx-auto max-w-2xl rounded-lg bg-white p-6 font-serif text-[#16181d] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_40px_-18px_rgba(0,0,0,0.22)] ring-1 ring-black/5 sm:p-10">
            <div className="mb-5 flex items-center justify-between border-b border-[#d9d5cd] pb-2 font-sans text-[10px] tracking-[0.08em] text-[#7c7a74] uppercase">
              <span>Dispute packet — Jordan M. Ellis — Account ending 4821</span>
              <span>Sample</span>
            </div>

            {tab === "cover" && (
              <div className="space-y-3 text-[13.5px] leading-[1.5]">
                <div className="font-sans text-[11.5px] leading-[1.5] text-[#3c3f45]">
                  <p className="font-semibold text-[#16181d]">Jordan M. Ellis</p>
                  <p>114 Alder Street, Portland, OR 97209</p>
                  <p>(503) 555-0194 · jordan.ellis@example.com</p>
                </div>
                <p>November 18, 2026</p>
                <div className="font-sans text-[11.5px] leading-[1.5] text-[#3c3f45]">
                  <p className="font-semibold text-[#16181d]">Chase Card Services</p>
                  <p>Disputes Department — Billing Error Resolution</p>
                </div>
                <p className="font-semibold">
                  Re: Formal billing dispute — Item never arrived — Northline Outdoor, $249.00, Oct
                  12, 2026; account ending 4821
                </p>
                <p>To the Disputes Department,</p>
                <p>
                  On October 12, 2026, Northline Outdoor charged my Chase account ending 4821
                  $249.00 for goods that were never delivered. I contacted the merchant about the
                  missing item more than once and received neither the goods nor a refund.
                </p>
                <p>
                  This is a written notice of a billing error made under the Fair Credit Billing
                  Act, 15 U.S.C. §1666, and its implementing rule, Regulation Z, 12 C.F.R.
                  §1026.13. Under those rules this written notice is timely, your bank must
                  acknowledge it within 30 days, and the dispute must be resolved within two billing
                  cycles (no more than 90 days).
                </p>
                <p>
                  <span className="font-semibold">What I am asking for:</span> a refund of $249.00
                  to my Chase account ending 4821, plus any interest or fees charged on this amount.
                </p>
                <p>
                  Supporting documentation is attached as Exhibits A–C, referenced in the timeline
                  that follows this letter.
                </p>
              </div>
            )}

            {tab === "timeline" && (
              <div>
                <p className="mb-3 font-sans text-[10px] tracking-[0.08em] text-[#7c7a74] uppercase">
                  Timeline
                </p>
                <table className="w-full border-collapse text-[12.5px] leading-[1.4]">
                  <thead>
                    <tr className="border-b border-[#16181d] text-left font-sans text-[10px] tracking-[0.08em] uppercase">
                      <th className="w-28 py-1.5 pr-2">Date</th>
                      <th className="py-1.5 pr-2">What happened</th>
                      <th className="w-24 py-1.5">Evidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Oct 12, 2026", "Placed order #NO-88412 for insulated jacket ($249.00).", "Exhibit A"],
                      ["Oct 19, 2026", "Promised delivery window passed; carrier tracking never moved past label created.", "Exhibit B"],
                      ["Oct 22, 2026", "Emailed Northline Outdoor support requesting shipment update or refund.", "Exhibit C"],
                      ["Nov 02, 2026", "Followed up a second time; merchant stopped responding.", "Exhibit C"],
                      ["Nov 18, 2026", "Submitted formal FCBA billing dispute packet to Chase.", "—"],
                    ].map(([d, what, ev]) => (
                      <tr key={d + what} className="border-b border-[#e6e2da] align-top">
                        <td className="py-2 pr-2 whitespace-nowrap text-[#3c3f45]">{d}</td>
                        <td className="py-2 pr-2">{what}</td>
                        <td className="py-2 whitespace-nowrap text-[#3c3f45]">{ev}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "index" && (
              <div>
                <p className="mb-3 font-sans text-[10px] tracking-[0.08em] text-[#7c7a74] uppercase">
                  Exhibit index
                </p>
                <table className="w-full border-collapse text-[12.5px] leading-[1.4]">
                  <thead>
                    <tr className="border-b border-[#16181d] text-left font-sans text-[10px] tracking-[0.08em] uppercase">
                      <th className="w-24 py-1.5 pr-2">Exhibit</th>
                      <th className="py-1.5 pr-2">Description</th>
                      <th className="w-28 py-1.5">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Exhibit A", "Order #NO-88412 confirmation receipt ($249.00)", "Oct 12, 2026"],
                      ["Exhibit B", "Carrier tracking page showing 'Label Created' only", "Oct 19, 2026"],
                      ["Exhibit C", "Two unanswered customer support emails requesting refund", "Nov 02, 2026"],
                    ].map(([ex, desc, d]) => (
                      <tr key={ex} className="border-b border-[#e6e2da] align-top">
                        <td className="py-2 pr-2 font-semibold whitespace-nowrap">{ex}</td>
                        <td className="py-2 pr-2">{desc}</td>
                        <td className="py-2 whitespace-nowrap text-[#3c3f45]">{d}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "exhibit" && (
              <div>
                <p className="text-[14px] font-semibold">
                  Exhibit A — Order #NO-88412 confirmation receipt ($249.00), Oct 12, 2026
                </p>
                <div className="mt-3 rounded border border-[#e6e2da] bg-[#fbfaf8] p-5 font-sans text-xs text-[#3c3f45]">
                  <div className="flex items-center justify-between border-b border-[#e6e2da] pb-3">
                    <span className="font-semibold text-[#16181d]">Northline Outdoor</span>
                    <span className="font-mono text-[#6b6a66]">Order #NO-88412</span>
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="flex justify-between">
                      <span>Alpine Insulated Shell (Size L)</span>
                      <span className="font-medium text-[#16181d]">$249.00</span>
                    </div>
                    <div className="flex justify-between text-[#6b6a66]">
                      <span>Estimated delivery</span>
                      <span>Oct 17–19, 2026</span>
                    </div>
                    <div className="flex justify-between border-t border-[#e6e2da] pt-2 font-semibold text-[#16181d]">
                      <span>Total charged (Card ending 4821)</span>
                      <span>$249.00</span>
                    </div>
                  </div>
                </div>
                <p className="mt-3 font-sans text-[10.5px] text-[#7c7a74]">
                  Exhibit A — order-confirmation.png. Submitted as provided, unedited.
                </p>
              </div>
            )}

            <div className="mt-6 border-t border-[#d9d5cd] pt-2 text-center font-sans text-[10px] text-[#7c7a74]">
              Page {tab === "cover" ? 1 : tab === "timeline" ? 2 : tab === "index" ? 3 : 4} of 6
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      {/* Nav */}
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-baseline text-lg font-semibold tracking-tight">
          DisputePack
          <span className="text-[#b4522a]">.org</span>
        </Link>
        <div className="flex items-center gap-5">
          <a href="#sample" className="hidden text-sm text-[#54565c] transition hover:text-[#16181d] sm:inline">
            Sample packet
          </a>
          <Link
            to="/dispute-deadline-calculator"
            className="hidden text-sm text-[#54565c] transition hover:text-[#16181d] md:inline"
          >
            Deadline calculator
          </Link>
          <a href="#faq" className="hidden text-sm text-[#54565c] transition hover:text-[#16181d] sm:inline">
            FAQ
          </a>
          <Link
            to="/build"
            className="rounded-full bg-[#16181d] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#2c3038]"
          >
            Build my packet
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-10 pb-16 sm:pt-16 sm:pb-20">
        <p className="mb-6 inline-block rounded-full border border-[#e2ded6] bg-white px-3 py-1 text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
          For Chase, Amex, Debit &amp; PayPal disputes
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
          <a
            href="#sample"
            className="rounded-full border border-[#e0dcd4] bg-white px-5 py-3 text-sm font-medium text-[#16181d] transition hover:border-[#c9c2b5]"
          >
            View sample packet
          </a>
          <p className="text-sm text-[#6b6a66]">
            Free to build. <span className="font-medium text-[#16181d]">$9</span> once to unlock
            the clean PDF.
          </p>
        </div>

        {/* Before vs. After */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#e6e2da] bg-white p-6">
            <p className="text-xs font-semibold tracking-wide text-[#8b8880] uppercase">
              Before · What usually gets denied
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#54565c]">
              <li>• 9 unlabelled phone screenshots uploaded out of order</li>
              <li>• Missing dates, missing claim amount, no clear timeline</li>
              <li>• Wrong legal rule cited (or none at all)</li>
              <li>• Oversized image files rejected by bank upload portals</li>
            </ul>
          </div>
          <div className="rounded-xl border border-[#e0c8bc] bg-[#fbf6f3] p-6">
            <p className="text-xs font-semibold tracking-wide text-[#b4522a] uppercase">
              After · One bank-ready DisputePack PDF
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#16181d]">
              <li>• Formal FCBA / Reg E / User Agreement cover letter</li>
              <li>• Clean chronological timeline table cross-referenced to proof</li>
              <li>• Dedicated Exhibit Index + numbered pages (Exhibits A–N)</li>
              <li>• Auto-compressed US Letter PDF built 100% in your browser</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Sample Packet */}
      <SamplePacketShowcase />

      {/* Dispute types */}
      <section id="types" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Which one is yours?</h2>
        <p className="mt-3 max-w-lg text-[#54565c]">
          Each dispute type gets its own cover-letter language and quick-add timeline events. Pick
          one to start your packet.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {DISPUTE_TYPES.map((type, i) => (
            <li key={type.id} className={i === 0 ? "sm:col-span-2" : undefined}>
              <Link
                to="/build"
                search={{ type: type.id }}
                className="group flex h-full items-start justify-between gap-6 rounded-xl border border-[#e6e2da] bg-white p-5 transition hover:border-[#c9c2b5] hover:bg-[#f6f3ee]"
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
      </section>

      {/* How it works */}
      <section className="border-y border-[#e2ded6] bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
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
              What comes out: an FCBA or Regulation E cover letter, a dated timeline, an exhibit
              index, and numbered exhibits with captions — one PDF you can attach to your bank's
              dispute form or email straight to claims.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="mx-auto grid max-w-5xl gap-8 px-6 py-16 sm:grid-cols-[1fr_1.2fr] sm:py-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Nothing leaves your browser.
        </h2>
        <div className="space-y-4 text-[#54565c]">
          <p>
            Your screenshots, receipts and bank details are the most sensitive files you own. Other
            tools charge $29 to upload them to cloud AI servers. We never touch your files.
          </p>
          <p>
            The whole packet is assembled inside this browser tab. No account, no upload, no copy
            of your evidence sitting in someone else's storage. Clear your data anytime with one
            click.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-y border-[#e2ded6] bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
          <div className="grid gap-8 sm:grid-cols-[1.1fr_1fr] sm:items-center">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Build it free. Pay once, when it's ready.
              </h2>
              <p className="mt-3 max-w-md leading-relaxed text-[#54565c]">
                Pick your dispute type, build your timeline, drop your screenshots, and verify your
                packet structure free. When everything looks right, $9 unlocks your clean,
                bank-ready PDF.
              </p>
            </div>
            <div className="rounded-xl border border-[#e6e2da] bg-[#fbfaf8] p-6">
              <p className="text-sm font-medium tracking-wide text-[#6b6a66] uppercase">
                One packet
              </p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight">$9</span>
                <span className="text-sm text-[#6b6a66]">one-time</span>
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#54565c]">
                <li>Cover letter, timeline, exhibit index &amp; exhibits</li>
                <li>No subscription, no account, zero uploads</li>
                <li>Clean US Letter PDF, compressed for bank portals</li>
              </ul>
              <Link
                to="/build"
                className="mt-6 block rounded-full bg-[#b4522a] px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-[#9c4522]"
              >
                Start my packet
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Frequently asked questions
        </h2>
        <dl className="mt-10 grid gap-6 sm:grid-cols-2">
          {FAQS.map((item) => (
            <div key={item.q} className="rounded-xl border border-[#e6e2da] bg-white p-6">
              <dt className="font-medium text-[#16181d]">{item.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#54565c]">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Free Tools & Dispute Guides (Internal SEO links) */}
      <section className="border-t border-[#e2ded6] bg-white">
        <div className="mx-auto max-w-5xl px-6 py-10 space-y-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
              Free consumer tools &amp; guides
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                to="/how-to-dispute-a-credit-card-charge"
                className="rounded-full border border-[#e0c8bc] bg-[#fbf6f3] px-3.5 py-1.5 text-xs font-semibold text-[#b4522a] transition hover:border-[#b4522a]"
              >
                Complete Credit Card Dispute Guide
              </Link>
              <Link
                to="/dispute-deadline-calculator"
                className="rounded-full border border-[#e0dcd4] bg-[#fbfaf8] px-3.5 py-1.5 text-xs font-medium text-[#16181d] transition hover:border-[#b4522a] hover:text-[#b4522a]"
              >
                FCBA / Reg E Deadline Calculator
              </Link>
              <Link
                to="/chargeback-reason-code-finder"
                className="rounded-full border border-[#e0dcd4] bg-[#fbfaf8] px-3.5 py-1.5 text-xs font-medium text-[#16181d] transition hover:border-[#b4522a] hover:text-[#b4522a]"
              >
                Chargeback Reason Code Finder
              </Link>
              <Link
                to="/dispute-evidence-checker"
                className="rounded-full border border-[#e0dcd4] bg-[#fbfaf8] px-3.5 py-1.5 text-xs font-medium text-[#16181d] transition hover:border-[#b4522a] hover:text-[#b4522a]"
              >
                Evidence Strength Checker
              </Link>
              <Link
                to="/dispute-denied-appeal"
                className="rounded-full border border-[#e0dcd4] bg-[#fbfaf8] px-3.5 py-1.5 text-xs font-medium text-[#16181d] transition hover:border-[#b4522a] hover:text-[#b4522a]"
              >
                Denied Dispute Appeal Decoder
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
              Dispute guides by bank &amp; situation
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {GUIDE_LIST.map((g) => (
                <Link
                  key={g.slug}
                  to={`/${g.slug}`}
                  className="rounded-full border border-[#e0dcd4] bg-[#fbfaf8] px-3.5 py-1.5 text-xs font-medium text-[#3c3f45] transition hover:border-[#b4522a] hover:text-[#b4522a]"
                >
                  {g.navLabel}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e2ded6]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-[#6b6a66] sm:flex-row sm:items-center sm:justify-between">
          <p>
            DisputePack — evidence packets for everyday chargebacks. Runs entirely in your browser.
          </p>
          <div className="flex flex-wrap items-center gap-5">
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
