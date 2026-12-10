import { Link } from "@tanstack/react-router";

import type { GuideSpec } from "~/lib/guides";
import { GUIDE_LIST } from "~/lib/guides";

export function guideHead(guide: GuideSpec) {
  const url = `https://www.disputepack.org/${guide.slug}`;
  return {
    meta: [
      { title: guide.title },
      { name: "description", content: guide.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DisputePack" },
      { property: "og:url", content: url },
      { property: "og:title", content: guide.title },
      { property: "og:description", content: guide.metaDescription },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: guide.title },
      { name: "twitter:description", content: guide.metaDescription },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((item) => ({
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
  };
}

export function GuidePage({ guide }: { guide: GuideSpec }) {
  const others = GUIDE_LIST.filter((g) => g.slug !== guide.slug);

  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-baseline text-lg font-semibold tracking-tight">
          DisputePack<span className="text-[#b4522a]">.org</span>
        </Link>
        <Link
          to="/build"
          search={guide.prefill}
          className="rounded-full bg-[#16181d] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#2c3038]"
        >
          Build my packet
        </Link>
      </header>

      <main className="mx-auto max-w-5xl px-6 pt-8 pb-20">
        <p className="inline-block rounded-full border border-[#e2ded6] bg-white px-3 py-1 text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
          {guide.badge}
        </p>
        <h1 className="mt-5 max-w-3xl text-3xl leading-[1.08] font-semibold tracking-[-0.02em] sm:text-5xl">
          {guide.h1Lead} <span className="text-[#b4522a]">{guide.h1Accent}</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#54565c]">{guide.intro}</p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/build"
            search={guide.prefill}
            className="rounded-full bg-[#b4522a] px-6 py-3 text-base font-medium text-white shadow-sm transition hover:bg-[#9c4522]"
          >
            {guide.ctaLabel}
          </Link>
          <p className="text-sm text-[#6b6a66]">
            Free to build. <span className="font-medium text-[#16181d]">$9</span> one-time for the
            clean PDF. Nothing leaves your browser.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <section className="rounded-xl border border-[#e6e2da] bg-white p-6">
            <h2 className="text-lg font-semibold">What reviewers look for</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3c3f45]">
              {guide.whatTheyAskFor.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[#e0c8bc] bg-[#fbf6f3] p-6">
            <h2 className="text-lg font-semibold">Common reasons claims get denied</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3c3f45]">
              {guide.mistakes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-12 rounded-xl bg-[#16181d] p-6 text-white sm:p-8">
          <h2 className="text-xl font-semibold">What’s inside your $9 DisputePack PDF</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#d9d5cd]">
            Page 1: Formal cover letter with the right statutory basis and refund demand. Page 2:
            Chronological timeline cross-referenced to your proof. Page 3: Exhibit Index. Remaining
            pages: Your screenshots formatted cleanly as Exhibits A–N and compressed to fit portal
            size limits.
          </p>
          <Link
            to="/build"
            search={guide.prefill}
            className="mt-5 inline-block rounded-full bg-[#b4522a] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#9c4522]"
          >
            {guide.ctaLabel}
          </Link>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            {guide.faqs.map((item) => (
              <div key={item.q} className="rounded-xl border border-[#e6e2da] bg-white p-5">
                <dt className="text-sm font-semibold text-[#16181d]">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#54565c]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14 border-t border-[#e2ded6] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
              Other dispute guides
            </p>
            <Link
              to="/dispute-deadline-calculator"
              className="text-xs font-medium text-[#b4522a] underline underline-offset-4 hover:text-[#9c4522]"
            >
              Free FCBA / Reg E Deadline Calculator →
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                to={`/${other.slug}`}
                className="rounded-full border border-[#e0dcd4] bg-white px-3.5 py-1.5 text-xs font-medium text-[#3c3f45] transition hover:border-[#b4522a] hover:text-[#b4522a]"
              >
                {other.navLabel}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e2ded6]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-[#6b6a66] sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="hover:text-[#16181d]">
            ← Back to DisputePack.org
          </Link>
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
