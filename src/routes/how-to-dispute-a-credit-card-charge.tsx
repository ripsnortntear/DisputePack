import { Link, createFileRoute } from "@tanstack/react-router";

const PILLAR_FAQS = [
  {
    q: "When does the 60-day FCBA clock actually start?",
    a: "The 60-day Fair Credit Billing Act clock starts on the date your card issuer sent the first monthly billing statement that showed the error — not the transaction date. Filing within 60 days of that statement date locks in your strongest federal rights.",
  },
  {
    q: "Is calling my credit card company enough, or do I need a written notice?",
    a: "Calling opens a card-network chargeback under bank policy, but federal FCBA protections (15 U.S.C. §1666) legally require written notice — or uploading a written dispute packet through the issuer's online dispute portal — within 60 days of the statement date.",
  },
  {
    q: "Do I have to pay the disputed charge while the bank investigates?",
    a: "No. Under FCBA / Regulation Z, you do not have to pay the disputed amount (or any interest or finance charges on it) while the investigation is open. You must still pay the undisputed portion of your bill on time.",
  },
  {
    q: "Will disputing a credit card charge hurt my credit score?",
    a: "No. Under 15 U.S.C. §1666a, a card issuer is prohibited from reporting a properly disputed amount as delinquent or threatening your credit rating while the billing-error investigation is pending.",
  },
  {
    q: "What is the difference between a chargeback and an FCBA billing-error dispute?",
    a: "A chargeback is a card-network policy (Visa, Mastercard, Amex, Discover) that often allows up to 120 days. An FCBA billing-error dispute is federal law (60-day statement window) that legally forces the bank to acknowledge in 30 days, resolve within 2 billing cycles (max 90 days), and freeze interest and credit reporting on the disputed amount.",
  },
  {
    q: "Do I have to contact the merchant before disputing a charge?",
    a: "Yes — for non-fraud disputes (item never arrived, defective goods, cancelled subscriptions, service not rendered), banks expect a good-faith attempt to resolve the issue with the merchant first. Attaching screenshots of those emails or chats dramatically improves approval odds.",
  },
  {
    q: "How is a debit card dispute different from a credit card dispute?",
    a: "Debit cards are governed by the Electronic Fund Transfer Act (Regulation E, 12 C.F.R. §1005.11), not FCBA. Reg E covers unauthorized transfers and processing errors with fast 10-business-day bank timelines, but provides weaker federal protection for 'not as described' quality disputes compared to credit cards.",
  },
  {
    q: "What if my bank denies my dispute?",
    a: "Request the merchant's rebuttal evidence in writing (you have the right to see what the merchant submitted). If the merchant provided weak or misleading proof, submit a concise appeal packet addressing their exact claim — and if the bank violated FCBA/Reg E timelines, you can file a complaint with the CFPB.",
  },
];

export const Route = createFileRoute("/how-to-dispute-a-credit-card-charge")({
  head: () => ({
    meta: [
      { title: "How to Dispute a Credit Card Charge: Deadlines & PDF ($9)" },
      {
        name: "description",
        content:
          "Complete guide to disputing a credit card charge: 60-day FCBA vs 120-day chargeback deadlines, credit vs debit rules, what to attach, and a $9 PDF builder.",
      },
      { property: "og:type", content: "article" },
      {
        property: "og:url",
        content: "https://www.disputepack.org/how-to-dispute-a-credit-card-charge",
      },
      {
        property: "og:title",
        content: "How to Dispute a Credit Card Charge: Deadlines, Rights & Evidence Guide",
      },
      {
        property: "og:description",
        content:
          "Understand the 60-day FCBA clock, 30/90-day bank investigation rules, credit vs debit differences, and how to assemble a bank-ready PDF packet.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://www.disputepack.org/how-to-dispute-a-credit-card-charge" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: PILLAR_FAQS.map((item) => ({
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
  component: PillarGuide,
});

function PillarGuide() {
  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-baseline text-lg font-semibold tracking-tight">
          DisputePack<span className="text-[#b4522a]">.org</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/dispute-deadline-calculator"
            className="hidden text-sm text-[#54565c] transition hover:text-[#16181d] sm:inline"
          >
            Deadline calculator
          </Link>
          <Link
            to="/build"
            className="rounded-full bg-[#16181d] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#2c3038]"
          >
            Build my packet
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 pt-8 pb-20">
        <p className="inline-block rounded-full border border-[#e2ded6] bg-white px-3 py-1 text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
          Complete Consumer Guide · FCBA, Reg Z &amp; Chargebacks
        </p>
        <h1 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.02em] sm:text-5xl">
          How to Dispute a Credit Card Charge:{" "}
          <span className="text-[#b4522a]">Deadlines, Rights &amp; Winning Evidence</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[#54565c]">
          Most valid chargebacks aren’t denied because the customer was wrong — they’re denied
          because the customer called instead of submitting written notice, missed the 60-day FCBA
          clock, or uploaded loose phone screenshots with no timeline. Here is the exact playbook
          for protecting your money.
        </p>

        {/* Free Tools Quick Strip */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <Link
            to="/dispute-deadline-calculator"
            className="rounded-xl border border-[#e6e2da] bg-white p-4 transition hover:border-[#b4522a]"
          >
            <p className="text-xs font-semibold tracking-wide text-[#b4522a] uppercase">Free tool</p>
            <p className="mt-1 font-medium">Deadline Calculator →</p>
            <p className="mt-1 text-xs text-[#6b6a66]">Check your exact 60-day FCBA &amp; Reg E window</p>
          </Link>
          <Link
            to="/chargeback-reason-code-finder"
            className="rounded-xl border border-[#e6e2da] bg-white p-4 transition hover:border-[#b4522a]"
          >
            <p className="text-xs font-semibold tracking-wide text-[#b4522a] uppercase">Free tool</p>
            <p className="mt-1 font-medium">Reason Code Finder →</p>
            <p className="mt-1 text-xs text-[#6b6a66]">Find your Visa, Mastercard, Amex or Discover code</p>
          </Link>
          <Link
            to="/dispute-evidence-checker"
            className="rounded-xl border border-[#e6e2da] bg-white p-4 transition hover:border-[#b4522a]"
          >
            <p className="text-xs font-semibold tracking-wide text-[#b4522a] uppercase">Free tool</p>
            <p className="mt-1 font-medium">Evidence Strength Checker →</p>
            <p className="mt-1 text-xs text-[#6b6a66]">Score your proof before submitting to your bank</p>
          </Link>
        </div>

        <div className="mt-12 space-y-12 text-[15.5px] leading-relaxed text-[#3c3f45]">
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-[#16181d]">
              1. What Legally Counts as a Billing Error (FCBA)
            </h2>
            <p>
              Under the federal <strong>Fair Credit Billing Act (15 U.S.C. §1666)</strong> and{" "}
              <strong>Regulation Z (12 C.F.R. §1026.13)</strong>, credit card billing errors
              include:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Goods or services never delivered</strong> as agreed (item never arrived,
                cancelled flight, contractor took a deposit and disappeared).
              </li>
              <li>
                <strong>Goods not accepted or not delivered as described</strong> at the point of
                sale (defective, counterfeit, or materially different from the listing).
              </li>
              <li>
                <strong>Unauthorized charges</strong> or charges made after you cancelled a
                recurring subscription or gym membership.
              </li>
              <li>
                <strong>Duplicate charges, wrong dollar amounts,</strong> or refunds/credits the
                merchant promised that never posted to your statement.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-[#16181d]">
              2. The 60-Day Clock — and Exact Investigation Timeline
            </h2>
            <p>
              Your written billing-error notice must reach your card issuer within{" "}
              <strong>60 days of the date the first statement showing the error was sent</strong>.
              Once received, federal law locks the bank into strict deadlines:
            </p>
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-xl border border-[#e6e2da] bg-white p-4">
                <p className="font-mono text-xs font-semibold text-[#b4522a]">DAY 0 – 60</p>
                <p className="mt-1 font-semibold text-[#16181d]">You send written notice</p>
                <p className="mt-1 text-xs text-[#6b6a66]">
                  Upload your formal PDF packet via your bank’s portal or send written notice within
                  60 days of the statement date.
                </p>
              </div>
              <div className="rounded-xl border border-[#e6e2da] bg-white p-4">
                <p className="font-mono text-xs font-semibold text-[#b4522a]">WITHIN 30 DAYS</p>
                <p className="mt-1 font-semibold text-[#16181d]">Bank must acknowledge</p>
                <p className="mt-1 text-xs text-[#6b6a66]">
                  The card issuer must acknowledge your dispute in writing within 30 days (unless
                  they already resolved it).
                </p>
              </div>
              <div className="rounded-xl border border-[#e6e2da] bg-white p-4">
                <p className="font-mono text-xs font-semibold text-[#b4522a]">MAX 90 DAYS</p>
                <p className="mt-1 font-semibold text-[#16181d]">Final resolution</p>
                <p className="mt-1 text-xs text-[#6b6a66]">
                  Must be resolved within two complete billing cycles (never more than 90 days),
                  with interest &amp; credit reporting frozen while pending.
                </p>
              </div>
            </div>
            <p className="pt-1 text-sm">
              Not sure how many days you have left?{" "}
              <Link
                to="/dispute-deadline-calculator"
                className="font-medium text-[#b4522a] underline underline-offset-4"
              >
                Check your exact dates in our free Deadline Calculator →
              </Link>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-[#16181d]">
              3. Credit Card vs. Debit Card vs. PayPal/Venmo
            </h2>
            <p>
              Citing the wrong law makes a dispute look copy-pasted. Always match your legal basis
              to how you actually paid:
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#e6e2da] bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#e6e2da] bg-[#fbfaf8] text-xs tracking-wide text-[#6b6a66] uppercase">
                    <th className="px-4 py-3">Payment Method</th>
                    <th className="px-4 py-3">Governing Rule</th>
                    <th className="px-4 py-3">Filing Window</th>
                    <th className="px-4 py-3">Bank Resolution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece4]">
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#16181d]">Credit Card</td>
                    <td className="px-4 py-3">FCBA (15 U.S.C. §1666 / Reg Z)</td>
                    <td className="px-4 py-3">60 days from statement (up to 120d network)</td>
                    <td className="px-4 py-3">≤2 billing cycles (max 90 days)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#16181d]">Debit Card</td>
                    <td className="px-4 py-3">EFTA (Reg E §1005.11)</td>
                    <td className="px-4 py-3">2 business days ($50 cap) / 60 days</td>
                    <td className="px-4 py-3">10 business days (45d w/ credit)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#16181d]">PayPal / Venmo / Cash App</td>
                    <td className="px-4 py-3">Provider User Agreement (not FCBA)</td>
                    <td className="px-4 py-3">PayPal: 180d · Venmo/Cash App: 60d</td>
                    <td className="px-4 py-3">Per provider buyer-protection rules</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-[#16181d]">
              4. What to Include So Your Bank Approves in One Read
            </h2>
            <p>
              Merchants use automated chargeback software to reply with slick, structured PDFs. To
              beat a merchant rebuttal, combine everything into <strong>one single PDF</strong>{" "}
              under 8 MB in this exact order:
            </p>
            <ol className="list-decimal space-y-1.5 pl-5">
              <li>
                <strong>1-Page Formal Cover Letter:</strong> Sender details, bank disputes
                department, card last 4, merchant, amount, date, dispute summary, statute citation,
                refund demand, and signature line.
              </li>
              <li>
                <strong>Chronological Timeline Table:</strong> Every date from purchase to merchant
                outreach to refund refusal, linked to an Exhibit letter.
              </li>
              <li>
                <strong>Exhibit Index:</strong> A 1-page table listing Exhibits A–N with captions
                and dates.
              </li>
              <li>
                <strong>Labeled Exhibits (A–N):</strong> Order receipt, tracking page, cancellation
                confirmation, defect photos, and support emails — one per page, compressed cleanly.
              </li>
            </ol>
          </section>

          {/* Mid-article CTA */}
          <div className="rounded-2xl bg-[#16181d] p-6 text-white sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-[#df7448] uppercase">
              Skip fighting Word &amp; PDF mergers
            </p>
            <h2 className="mt-2 text-2xl font-semibold">
              Build your complete bank-ready PDF in 2 minutes.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#d9d5cd]">
              DisputePack runs 100% locally in your browser — zero server uploads, no account
              required. Free to build and verify; flat $9 one-time ($4.50 with code{" "}
              <span className="font-mono font-semibold text-white">LAUNCH50</span>) to download the
              clean PDF.
            </p>
            <Link
              to="/build"
              className="mt-5 inline-block rounded-full bg-[#b4522a] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#9c4522]"
            >
              Start my dispute packet — free
            </Link>
          </div>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-[#16181d]">
              5. What If Your Dispute Is Denied?
            </h2>
            <p>
              A first-round denial is not always final. Under Regulation Z, you have the right to
              request copies of the documents the merchant used to fight your claim. Check for
              generic boilerplate, wrong tracking addresses, or missing cancellation records — then
              submit a short, factual rebuttal packet directly refuting the merchant’s claim. If
              your bank ignored federal FCBA or Reg E timelines, you can also escalate via the{" "}
              <strong>Consumer Financial Protection Bureau (CFPB)</strong>.
            </p>
          </section>

          {/* FAQ */}
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-[#16181d]">
              Frequently Asked Questions
            </h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {PILLAR_FAQS.map((item) => (
                <div key={item.q} className="rounded-xl border border-[#e6e2da] bg-white p-5">
                  <dt className="text-sm font-semibold text-[#16181d]">{item.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[#54565c]">{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </article>

      <footer className="border-t border-[#e2ded6]">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-[#6b6a66]">
          <Link to="/" className="hover:text-[#16181d]">
            ← Back to DisputePack.org
          </Link>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/dispute-deadline-calculator" className="hover:text-[#16181d]">
              Deadline calculator
            </Link>
            <Link to="/chargeback-reason-code-finder" className="hover:text-[#16181d]">
              Reason codes
            </Link>
            <Link to="/dispute-evidence-checker" className="hover:text-[#16181d]">
              Evidence checker
            </Link>
            <Link to="/privacy" className="hover:text-[#16181d]">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-[#16181d]">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
