import type { ReactNode } from "react";

import type { CaseBasics, DisputeTypeId, Sender, Shot, TimelineEvent } from "~/lib/packet";
import {
  DISPUTE_TYPES,
  disputeStatement,
  exhibitLetter,
  formatDate,
  formatDateShort,
  legalBasis,
  money,
  sortedEvents,
  todayISO,
} from "~/lib/packet";

type Props = {
  type: DisputeTypeId | null;
  basics: CaseBasics;
  sender: Sender;
  events: TimelineEvent[];
  shots: Shot[];
  watermarked?: boolean;
};

const PAGE_W = 816;
const PAGE_H = 1056;

function Watermark() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="grid h-full w-full grid-cols-2 grid-rows-6 place-items-center">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="-rotate-[28deg] font-sans text-[15px] font-bold tracking-[0.12em] whitespace-nowrap text-[#b4522a] opacity-[0.15]"
          >
            LOCKED PREVIEW — DISPUTEPACK
          </span>
        ))}
      </div>
    </div>
  );
}

function RedactedBar({ width = "100%" }: { width?: string }) {
  return (
    <span
      aria-hidden
      className="inline-block h-[13px] rounded bg-[#e6e2da] align-middle"
      style={{ width }}
    />
  );
}

function LockedNotice({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="my-5 rounded-xl border border-[#e0c8bc] bg-[#fbf6f3] px-5 py-4 font-sans text-[#16181d]">
      <p className="text-xs font-semibold tracking-wide text-[#b4522a] uppercase">
        Locked in free preview
      </p>
      <p className="mt-1 text-sm font-semibold">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-[#54565c]">{detail}</p>
    </div>
  );
}

function Page({
  header,
  pageNo,
  total,
  watermarked = true,
  children,
}: {
  header: string;
  pageNo: number;
  total: number;
  watermarked?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className="dp-paper relative shrink-0 overflow-hidden bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_40px_-18px_rgba(0,0,0,0.25)] ring-1 ring-black/5"
      style={{ width: PAGE_W, minHeight: PAGE_H }}
    >
      <div
        className="flex flex-col px-[86px] py-[64px] font-serif text-[#16181d]"
        style={{ minHeight: PAGE_H }}
      >
        <div className="mb-5 border-b border-[#d9d5cd] pb-2 font-sans text-[10px] tracking-[0.08em] text-[#7c7a74] uppercase">
          {header}
        </div>
        <div className="flex-1 text-[14.7px] leading-[1.4]">{children}</div>
        <div className="mt-5 border-t border-[#d9d5cd] pt-2 text-center font-sans text-[10px] text-[#7c7a74]">
          Page {pageNo} of {total}
        </div>
      </div>
      {watermarked && <Watermark />}
    </div>
  );
}

function CoverLetter({
  type,
  basics,
  sender,
  events,
  locked,
}: Omit<Props, "shots" | "watermarked"> & { locked: boolean }) {
  const basis = legalBasis(basics.rail);
  const typeLabel = DISPUTE_TYPES.find((t) => t.id === type)?.label ?? "Chargeback dispute";
  const statement = disputeStatement(type, basics, events, sender.narrative);
  const contact = [sender.phone.trim(), sender.email.trim()].filter(Boolean).join(" · ");

  return (
    <div className="space-y-3 text-[14.7px] leading-[1.4]">
      <div className="font-sans text-[12.5px] leading-[1.5] text-[#3c3f45]">
        <p className="font-semibold text-[#16181d]">{sender.name || "Your name"}</p>
        <p className="whitespace-pre-line">{sender.address || "Your mailing address"}</p>
        {contact && <p>{contact}</p>}
      </div>

      <p>{formatDate(todayISO())}</p>

      <div className="font-sans text-[12.5px] leading-[1.5] text-[#3c3f45]">
        <p className="font-semibold text-[#16181d]">{basics.bank || "Your bank"}</p>
        <p>Disputes Department — Billing Error Resolution</p>
      </div>

      <p className="font-semibold">
        Re: Formal billing dispute — {typeLabel} — {basics.merchant || "merchant"},{" "}
        {money(basics.amount)}, {formatDateShort(basics.txnDate)}; account ending{" "}
        {basics.last4 || "____"}
      </p>
      {basics.reference.trim() && (
        <p className="text-[13px] text-[#3c3f45]">Your reference / case number: {basics.reference}</p>
      )}

      <p>To the Disputes Department,</p>

      {locked ? (
        <>
          <p className="text-justify">
            {statement.slice(0, 125)}
            {statement.length > 125 ? "…" : ""}
          </p>

          <LockedNotice
            title="Full dispute statement, statute citation & signature block are included in the $9 PDF"
            detail={`Your final PDF cites ${basis.short}, states your exact refund demand (${money(basics.amount)}), cross-references every exhibit, and includes a print-ready signature block.`}
          />

          <div aria-hidden className="space-y-2.5 opacity-60">
            <div className="space-y-1.5">
              <RedactedBar width="96%" />
              <RedactedBar width="91%" />
              <RedactedBar width="74%" />
            </div>
            <div className="space-y-1.5 pt-2">
              <RedactedBar width="94%" />
              <RedactedBar width="86%" />
            </div>
            <div className="space-y-1.5 pt-2">
              <RedactedBar width="88%" />
              <RedactedBar width="52%" />
            </div>
            <div className="pt-4">
              <RedactedBar width="110px" />
              <div className="mt-7 w-56 border-b border-[#d9d5cd]" />
              <div className="mt-2">
                <RedactedBar width="150px" />
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <p className="text-justify">{statement}</p>

          <p className="text-justify">
            This is a written notice of a billing error made under {basis.cite}. {basis.deadline}
          </p>

          <p>
            <span className="font-semibold">What I am asking for:</span> a refund of{" "}
            {money(basics.amount)} to my {basics.bank || "bank"} account ending{" "}
            {basics.last4 || "____"}, plus any interest or fees charged on this amount.
          </p>

          <p>
            Supporting documentation is attached as numbered exhibits, referenced in the timeline
            that follows this letter.
          </p>

          <p>
            I confirm that the statements in this letter are true and correct to the best of my
            knowledge, and that I have already attempted to resolve this with the merchant.
          </p>

          <div className="pt-2">
            <p>Sincerely,</p>
            <div className="mt-8 w-56 border-b border-[#16181d]" />
            <p className="mt-1 font-semibold">{sender.name || "Your name"}</p>
            {contact && <p className="font-sans text-[11.5px] text-[#54565c]">{contact}</p>}
          </div>

          <p className="pt-1 font-sans text-[10.5px] leading-[1.45] text-[#7c7a74]">
            Prepared by the cardholder. This packet is a factual record of the dispute and is not
            legal advice.
          </p>
        </>
      )}
    </div>
  );
}

function TimelineTable({
  events,
  locked,
  hiddenCount = 0,
}: {
  events: TimelineEvent[];
  locked: boolean;
  hiddenCount?: number;
}) {
  return (
    <div>
      <table className="w-full border-collapse text-[12.5px] leading-[1.35]">
        <thead>
          <tr className="border-b border-[#16181d] text-left">
            <th className="w-[104px] py-1.5 pr-2 font-sans text-[10px] tracking-[0.08em] uppercase">
              Date
            </th>
            <th className="py-1.5 pr-2 font-sans text-[10px] tracking-[0.08em] uppercase">
              What happened
            </th>
            <th className="w-[84px] py-1.5 font-sans text-[10px] tracking-[0.08em] uppercase">
              Evidence
            </th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id} className="border-b border-[#e6e2da] align-top">
              <td className="py-1.5 pr-2 whitespace-nowrap text-[#3c3f45]">
                {formatDateShort(event.date)}
              </td>
              <td className="py-1.5 pr-2">{event.text}</td>
              <td className="py-1.5 text-[#3c3f45]">
                {event.exhibit ? `Exhibit ${event.exhibit}` : "—"}
              </td>
            </tr>
          ))}
          {locked &&
            hiddenCount > 0 &&
            Array.from({ length: Math.min(hiddenCount, 4) }).map((_, idx) => (
              <tr key={`locked-${idx}`} className="border-b border-[#e6e2da] opacity-55">
                <td className="py-2 pr-2">
                  <RedactedBar width="74px" />
                </td>
                <td className="py-2 pr-2">
                  <RedactedBar width={idx % 2 === 0 ? "82%" : "68%"} />
                </td>
                <td className="py-2">
                  <RedactedBar width="54px" />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      {locked && hiddenCount > 0 && (
        <LockedNotice
          title={`+${hiddenCount} more timeline event${hiddenCount === 1 ? "" : "s"} formatted in your final PDF`}
          detail="Unlock the clean PDF to include every chronological row without redactions."
        />
      )}
    </div>
  );
}

function ExhibitIndexTable({ shots }: { shots: Shot[] }) {
  return (
    <table className="w-full border-collapse text-[12.5px] leading-[1.35]">
      <thead>
        <tr className="border-b border-[#16181d] text-left">
          <th className="w-[88px] py-1.5 pr-2 font-sans text-[10px] tracking-[0.08em] uppercase">
            Exhibit
          </th>
          <th className="py-1.5 pr-2 font-sans text-[10px] tracking-[0.08em] uppercase">
            Description
          </th>
          <th className="w-[104px] py-1.5 font-sans text-[10px] tracking-[0.08em] uppercase">
            Date
          </th>
        </tr>
      </thead>
      <tbody>
        {shots.map((shot, i) => (
          <tr key={shot.id} className="border-b border-[#e6e2da] align-top">
            <td className="py-1.5 pr-2 font-semibold whitespace-nowrap">
              Exhibit {exhibitLetter(i)}
            </td>
            <td className="py-1.5 pr-2">{shot.caption || "Screenshot"}</td>
            <td className="py-1.5 whitespace-nowrap text-[#3c3f45]">
              {formatDateShort(shot.date)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ExhibitPage({ shot, index }: { shot: Shot; index: number }) {
  const letter = exhibitLetter(index);
  return (
    <div>
      <p className="font-semibold">
        Exhibit {letter} — {shot.caption || "Screenshot"}
        {shot.date ? `, ${formatDateShort(shot.date)}` : ""}
      </p>
      <div className="mt-3 flex items-start justify-center border border-[#e6e2da] bg-[#fbfaf8] p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={shot.url}
          alt={`Exhibit ${letter} — ${shot.caption}`}
          className="max-h-[720px] w-auto max-w-full object-contain"
        />
      </div>
      <p className="mt-3 font-sans text-[10.5px] text-[#7c7a74]">
        Exhibit {letter} — {shot.name}. Submitted as provided, unedited.
      </p>
    </div>
  );
}

export function PacketPreview({
  type,
  basics,
  sender,
  events,
  shots,
  watermarked = true,
}: Props) {
  const sorted = sortedEvents(events);
  const rowsPerPage = 22;
  const chunks: TimelineEvent[][] = [];
  for (let i = 0; i < sorted.length; i += rowsPerPage) chunks.push(sorted.slice(i, i + rowsPerPage));
  if (chunks.length === 0) chunks.push([]);

  const hasIndex = shots.length > 0;
  const totalFullPages = 1 + chunks.length + (hasIndex ? 1 : 0) + shots.length;
  const header = `Dispute packet — ${sender.name.trim() || "Cardholder"} — Account ending ${
    basics.last4 || "____"
  }`;

  const locked = watermarked;
  let page = 1;

  return (
    <div
      className={`flex flex-col items-center gap-8 ${locked ? "select-none print:hidden" : ""}`}
      onCopy={locked ? (e) => e.preventDefault() : undefined}
      onContextMenu={locked ? (e) => e.preventDefault() : undefined}
    >
      <Page header={header} pageNo={page++} total={totalFullPages} watermarked={locked}>
        <CoverLetter type={type} basics={basics} sender={sender} events={events} locked={locked} />
      </Page>

      {locked ? (
        <Page header={header} pageNo={page++} total={totalFullPages} watermarked>
          <p className="mb-3 font-sans text-[10px] tracking-[0.08em] text-[#7c7a74] uppercase">
            Timeline
          </p>
          {sorted.length > 0 ? (
            <TimelineTable
              events={sorted.slice(0, 2)}
              locked
              hiddenCount={Math.max(0, sorted.length - 2)}
            />
          ) : (
            <p className="text-[#7c7a74]">No timeline events added yet.</p>
          )}
          {hasIndex && (
            <div className="mt-8">
              <p className="mb-3 font-sans text-[10px] tracking-[0.08em] text-[#7c7a74] uppercase">
                Exhibit index ({shots.length} exhibit{shots.length === 1 ? "" : "s"} ready)
              </p>
              <ExhibitIndexTable shots={shots} />
              <LockedNotice
                title={`${shots.length} full-page exhibit${shots.length === 1 ? "" : "s"} (${exhibitLetter(0)}${shots.length > 1 ? `–${exhibitLetter(shots.length - 1)}` : ""}) ready for export`}
                detail="Each screenshot is automatically compressed, fitted to US Letter with aspect ratio preserved, and appended to your final clean PDF."
              />
            </div>
          )}
        </Page>
      ) : (
        <>
          {chunks.map((chunk, i) => (
            <Page key={`t-${i}`} header={header} pageNo={page++} total={totalFullPages} watermarked={false}>
              <p className="mb-3 font-sans text-[10px] tracking-[0.08em] text-[#7c7a74] uppercase">
                Timeline{chunks.length > 1 ? ` (${i + 1} of ${chunks.length})` : ""}
              </p>
              {chunk.length > 0 ? (
                <TimelineTable events={chunk} locked={false} />
              ) : (
                <p className="text-[#7c7a74]">No timeline events added yet.</p>
              )}
            </Page>
          ))}

          {hasIndex && (
            <Page header={header} pageNo={page++} total={totalFullPages} watermarked={false}>
              <p className="mb-3 font-sans text-[10px] tracking-[0.08em] text-[#7c7a74] uppercase">
                Exhibit index
              </p>
              <ExhibitIndexTable shots={shots} />
            </Page>
          )}

          {shots.map((shot, i) => (
            <Page key={shot.id} header={header} pageNo={page++} total={totalFullPages} watermarked={false}>
              <ExhibitPage shot={shot} index={i} />
            </Page>
          ))}
        </>
      )}
    </div>
  );
}
