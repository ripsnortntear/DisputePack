// 100% browser-only PDF generator using pdf-lib.
// Nothing (text, images, or PDF bytes) ever leaves the user's browser.

import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import type { PDFFont, PDFPage } from "pdf-lib";

import type { CaseBasics, DisputeTypeId, Sender, Shot, TimelineEvent } from "~/lib/packet";
import {
  DISPUTE_TYPES,
  disputeStatement,
  exhibitLetter,
  formatDate,
  formatDateShort,
  legalBasis,
  money,
  packetFileName,
  sortedEvents,
  todayISO,
} from "~/lib/packet";

const PAGE_W = 612; // 8.5 in * 72 pt
const PAGE_H = 792; // 11 in * 72 pt
const MARGIN_X = 64.8; // 0.9 in
const MARGIN_TOP = 54;
const MARGIN_BOTTOM = 54;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const HEADER_Y = PAGE_H - 36;
const FOOTER_Y = 30;
const BODY_TOP = PAGE_H - MARGIN_TOP - 22;
const BODY_BOTTOM = MARGIN_BOTTOM + 18;

const INK = rgb(0.086, 0.094, 0.114); // #16181d
const MUTED = rgb(0.486, 0.478, 0.455); // #7c7a74
const SUBTLE = rgb(0.235, 0.247, 0.271); // #3c3f45
const RULE = rgb(0.85, 0.835, 0.804); // #d9d5cd
const ACCENT = rgb(0.706, 0.322, 0.165); // #b4522a
const BOX_BG = rgb(0.984, 0.98, 0.973); // #fbfaf8

export type PacketInput = {
  type: DisputeTypeId | null;
  basics: CaseBasics;
  sender: Sender;
  events: TimelineEvent[];
  shots: Shot[];
  watermarked: boolean;
};

/**
 * Standard PDF Type1 fonts use WinAnsi encoding.
 * Normalize common typography and strip unsupported glyphs (e.g. emoji) so export never throws.
 */
function safeText(input: string): string {
  return input
    .replace(/\r\n?/g, "\n")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, " — ")
    .replace(/\u2013/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u2022/g, "*")
    .replace(/\u00A0/g, " ")
    // Keep printable ASCII + common WinAnsi range (0xA0-0xFF) + em-dash (0x2014) + middle dot (0x00B7) + section (0x00A7)
    .replace(/[^\x0A\x20-\x7E\u00A0-\u00FF\u2014]/g, "");
}

function wrapLines(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const cleaned = safeText(text);
  const paragraphs = cleaned.split("\n");
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push("");
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        // Break overly long unbroken tokens (URLs, tracking numbers)
        if (font.widthOfTextAtSize(word, size) > maxWidth) {
          let chunk = "";
          for (const ch of word) {
            if (font.widthOfTextAtSize(chunk + ch, size) <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines;
}

/**
 * Convert any browser-supported image URL (blob/data URL: PNG, WebP, HEIC-decoded, JPEG)
 * into a clean JPEG Uint8Array sized so multi-exhibit packets stay well under bank 8 MB limits.
 */
async function imageToJpegBytes(
  url: string,
  maxDim: number,
  quality: number,
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = "anonymous";
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Could not decode exhibit image."));
    el.src = url;
  });

  const srcW = img.naturalWidth || img.width || 1;
  const srcH = img.naturalHeight || img.height || 1;
  const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
  const outW = Math.max(1, Math.round(srcW * scale));
  const outH = Math.max(1, Math.round(srcH * scale));

  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable.");

  // Fill white behind transparent PNGs
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, outW, outH);
  ctx.drawImage(img, 0, 0, outW, outH);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Failed to encode exhibit image."))),
      "image/jpeg",
      quality,
    );
  });

  const buf = await blob.arrayBuffer();
  return { bytes: new Uint8Array(buf), width: outW, height: outH };
}

function drawChromeAndWatermark(
  page: PDFPage,
  header: string,
  pageNo: number,
  totalPages: number,
  sans: PDFFont,
  sansBold: PDFFont,
  watermarked: boolean,
) {
  // Running header
  page.drawText(safeText(header).toUpperCase(), {
    x: MARGIN_X,
    y: HEADER_Y,
    size: 7.5,
    font: sans,
    color: MUTED,
  });
  page.drawLine({
    start: { x: MARGIN_X, y: HEADER_Y - 7 },
    end: { x: PAGE_W - MARGIN_X, y: HEADER_Y - 7 },
    thickness: 0.6,
    color: RULE,
  });

  // Running footer
  page.drawLine({
    start: { x: MARGIN_X, y: FOOTER_Y + 14 },
    end: { x: PAGE_W - MARGIN_X, y: FOOTER_Y + 14 },
    thickness: 0.6,
    color: RULE,
  });
  const footerText = `Page ${pageNo} of ${totalPages}`;
  const footerW = sans.widthOfTextAtSize(footerText, 8);
  page.drawText(footerText, {
    x: (PAGE_W - footerW) / 2,
    y: FOOTER_Y,
    size: 8,
    font: sans,
    color: MUTED,
  });

  if (watermarked) {
    const stamp = "PREVIEW — NOT FOR SUBMISSION";
    const cols = [75, 340];
    const rows = [140, 310, 480, 650];
    for (const y of rows) {
      for (const x of cols) {
        page.drawText(stamp, {
          x,
          y,
          size: 13,
          font: sansBold,
          color: ACCENT,
          opacity: 0.17,
          rotate: degrees(28),
        });
      }
    }
  }
}

export async function generatePacketPdf(input: PacketInput): Promise<{
  bytes: Uint8Array;
  fileName: string;
  pageCount: number;
}> {
  const { type, basics, sender, events, shots, watermarked } = input;
  const pdf = await PDFDocument.create();

  const today = todayISO();
  const baseName = packetFileName(sender, today);
  const fileName = watermarked ? baseName.replace(/\.pdf$/i, "_PREVIEW.pdf") : baseName;

  pdf.setTitle(`Dispute Packet — ${sender.name.trim() || "Cardholder"}`);
  pdf.setCreator("DisputePack (disputepack.org)");
  pdf.setProducer("DisputePack Browser PDF Engine");

  const serif = await pdf.embedFont(StandardFonts.TimesRoman);
  const serifBold = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const sans = await pdf.embedFont(StandardFonts.Helvetica);
  const sansBold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const headerText = `Dispute packet — ${sender.name.trim() || "Cardholder"} — Account ending ${
    basics.last4.trim() || "____"
  }`;

  // ---------------------------------------------------------------------------
  // 1. COVER LETTER (Page 1)
  // ---------------------------------------------------------------------------
  const cover = pdf.addPage([PAGE_W, PAGE_H]);
  let y = BODY_TOP;

  const drawParagraph = (
    page: PDFPage,
    text: string,
    opts: {
      font?: PDFFont;
      size?: number;
      lineHeight?: number;
      color?: ReturnType<typeof rgb>;
      spaceAfter?: number;
    } = {},
  ) => {
    const font = opts.font ?? serif;
    const size = opts.size ?? 11;
    const lineHeight = opts.lineHeight ?? size * 1.4;
    const color = opts.color ?? INK;
    const lines = wrapLines(text, font, size, CONTENT_W);
    for (const line of lines) {
      if (line) {
        page.drawText(line, { x: MARGIN_X, y, size, font, color });
      }
      y -= lineHeight;
    }
    y -= opts.spaceAfter ?? 8;
  };

  const contact = [sender.phone.trim(), sender.email.trim()].filter(Boolean).join(" · ");
  const basis = legalBasis(basics.rail);
  const typeLabel = DISPUTE_TYPES.find((t) => t.id === type)?.label ?? "Chargeback dispute";
  const statement = disputeStatement(type, basics, events, sender.narrative);

  // Sender block
  drawParagraph(cover, sender.name.trim() || "Your name", {
    font: sansBold,
    size: 9.5,
    lineHeight: 13.5,
    spaceAfter: 0,
  });
  drawParagraph(cover, sender.address.trim() || "Your mailing address", {
    font: sans,
    size: 9.5,
    lineHeight: 13.5,
    color: SUBTLE,
    spaceAfter: contact ? 0 : 10,
  });
  if (contact) {
    drawParagraph(cover, contact, {
      font: sans,
      size: 9.5,
      lineHeight: 13.5,
      color: SUBTLE,
      spaceAfter: 10,
    });
  }

  // Date
  drawParagraph(cover, formatDate(today), { size: 11, spaceAfter: 10 });

  // Recipient block
  drawParagraph(cover, basics.bank.trim() || "Your bank", {
    font: sansBold,
    size: 9.5,
    lineHeight: 13.5,
    spaceAfter: 0,
  });
  drawParagraph(cover, "Disputes Department — Billing Error Resolution", {
    font: sans,
    size: 9.5,
    lineHeight: 13.5,
    color: SUBTLE,
    spaceAfter: 11,
  });

  // Subject line
  drawParagraph(
    cover,
    `Re: Formal billing dispute — ${typeLabel} — ${basics.merchant.trim() || "merchant"}, ${money(basics.amount)}, ${formatDateShort(basics.txnDate)}; account ending ${basics.last4.trim() || "____"}`,
    {
      font: serifBold,
      size: 11,
      lineHeight: 15,
      spaceAfter: basics.reference.trim() ? 3 : 10,
    },
  );
  if (basics.reference.trim()) {
    drawParagraph(cover, `Your reference / case number: ${basics.reference.trim()}`, {
      font: serif,
      size: 10,
      lineHeight: 14,
      color: SUBTLE,
      spaceAfter: 10,
    });
  }

  // Salutation & body
  drawParagraph(cover, "To the Disputes Department,", { spaceAfter: 9 });
  drawParagraph(cover, statement, { spaceAfter: 9 });
  drawParagraph(
    cover,
    `This is a written notice of a billing error made under ${basis.cite}. ${basis.deadline}`,
    { spaceAfter: 9 },
  );
  drawParagraph(
    cover,
    `What I am asking for: a refund of ${money(basics.amount)} to my ${basics.bank.trim() || "bank"} account ending ${basics.last4.trim() || "____"}, plus any interest or fees charged on this amount.`,
    { spaceAfter: 9 },
  );
  const exhibitSummary =
    shots.length > 0
      ? `Exhibits A${shots.length > 1 ? `-${exhibitLetter(shots.length - 1)}` : ""}`
      : "numbered exhibits";
  drawParagraph(
    cover,
    `Supporting documentation is attached as ${exhibitSummary}, referenced in the timeline that follows this letter.`,
    { spaceAfter: 9 },
  );
  drawParagraph(
    cover,
    "I confirm that the statements in this letter are true and correct to the best of my knowledge, and that I have already attempted to resolve this with the merchant.",
    { spaceAfter: 14 },
  );

  // Signature block
  drawParagraph(cover, "Sincerely,", { spaceAfter: 26 });
  cover.drawLine({
    start: { x: MARGIN_X, y: y + 10 },
    end: { x: MARGIN_X + 185, y: y + 10 },
    thickness: 0.8,
    color: INK,
  });
  drawParagraph(cover, sender.name.trim() || "Your name", {
    font: serifBold,
    size: 11,
    lineHeight: 14,
    spaceAfter: contact ? 0 : 12,
  });
  if (contact) {
    drawParagraph(cover, contact, {
      font: sans,
      size: 8.5,
      lineHeight: 12,
      color: SUBTLE,
      spaceAfter: 12,
    });
  }

  // Legal disclaimer at bottom of cover page
  const disclaimerY = Math.min(y, BODY_BOTTOM + 12);
  cover.drawText(
    "Prepared by the cardholder. This packet is a factual record of the dispute and is not legal advice.",
    {
      x: MARGIN_X,
      y: Math.max(BODY_BOTTOM, disclaimerY),
      size: 8,
      font: sans,
      color: MUTED,
    },
  );

  // ---------------------------------------------------------------------------
  // 2. TIMELINE TABLE (Pages 2+)
  // ---------------------------------------------------------------------------
  const sorted = sortedEvents(events);
  const colDateW = 86;
  const colEvW = 72;
  const colDescW = CONTENT_W - colDateW - colEvW - 16;

  let timelinePage = pdf.addPage([PAGE_W, PAGE_H]);
  let timelineChunk = 1;
  let ty = BODY_TOP;

  const drawTimelineHeader = (page: PDFPage, part: number) => {
    ty = BODY_TOP;
    page.drawText(part > 1 ? `TIMELINE (CONTINUED — PART ${part})` : "TIMELINE", {
      x: MARGIN_X,
      y: ty,
      size: 8,
      font: sansBold,
      color: MUTED,
    });
    ty -= 18;

    page.drawText("DATE", { x: MARGIN_X, y: ty, size: 7.5, font: sansBold, color: INK });
    page.drawText("WHAT HAPPENED", {
      x: MARGIN_X + colDateW + 8,
      y: ty,
      size: 7.5,
      font: sansBold,
      color: INK,
    });
    page.drawText("EVIDENCE", {
      x: MARGIN_X + colDateW + 8 + colDescW + 8,
      y: ty,
      size: 7.5,
      font: sansBold,
      color: INK,
    });
    ty -= 6;
    page.drawLine({
      start: { x: MARGIN_X, y: ty },
      end: { x: PAGE_W - MARGIN_X, y: ty },
      thickness: 0.9,
      color: INK,
    });
    ty -= 14;
  };

  drawTimelineHeader(timelinePage, timelineChunk);

  if (sorted.length === 0) {
    timelinePage.drawText("No timeline events added.", {
      x: MARGIN_X,
      y: ty,
      size: 10,
      font: serif,
      color: MUTED,
    });
  } else {
    for (const ev of sorted) {
      const descLines = wrapLines(ev.text || "—", serif, 10, colDescW);
      const rowHeight = Math.max(1, descLines.length) * 13.5 + 10;

      if (ty - rowHeight < BODY_BOTTOM) {
        timelineChunk += 1;
        timelinePage = pdf.addPage([PAGE_W, PAGE_H]);
        drawTimelineHeader(timelinePage, timelineChunk);
      }

      timelinePage.drawText(safeText(formatDateShort(ev.date)), {
        x: MARGIN_X,
        y: ty,
        size: 9.5,
        font: serif,
        color: SUBTLE,
      });

      let lineY = ty;
      for (const line of descLines) {
        timelinePage.drawText(line, {
          x: MARGIN_X + colDateW + 8,
          y: lineY,
          size: 10,
          font: serif,
          color: INK,
        });
        lineY -= 13.5;
      }

      timelinePage.drawText(ev.exhibit ? `Exhibit ${safeText(ev.exhibit)}` : "—", {
        x: MARGIN_X + colDateW + 8 + colDescW + 8,
        y: ty,
        size: 9.5,
        font: serif,
        color: SUBTLE,
      });

      ty -= rowHeight - 4;
      timelinePage.drawLine({
        start: { x: MARGIN_X, y: ty + 6 },
        end: { x: PAGE_W - MARGIN_X, y: ty + 6 },
        thickness: 0.4,
        color: RULE,
      });
      ty -= 6;
    }
  }

  // ---------------------------------------------------------------------------
  // 3. EXHIBIT INDEX (When exhibits exist; paginates across multiple pages if needed)
  // ---------------------------------------------------------------------------
  if (shots.length > 0) {
    const colExW = 68;
    const colDtW = 86;
    const colCapW = CONTENT_W - colExW - colDtW - 16;

    let idxPage = pdf.addPage([PAGE_W, PAGE_H]);
    let idxPart = 1;
    let iy = BODY_TOP;

    const drawIndexHeader = (page: PDFPage, part: number) => {
      iy = BODY_TOP;
      page.drawText(part > 1 ? `EXHIBIT INDEX (CONTINUED — PART ${part})` : "EXHIBIT INDEX", {
        x: MARGIN_X,
        y: iy,
        size: 8,
        font: sansBold,
        color: MUTED,
      });
      iy -= 18;

      page.drawText("EXHIBIT", { x: MARGIN_X, y: iy, size: 7.5, font: sansBold, color: INK });
      page.drawText("DESCRIPTION", {
        x: MARGIN_X + colExW + 8,
        y: iy,
        size: 7.5,
        font: sansBold,
        color: INK,
      });
      page.drawText("DATE", {
        x: MARGIN_X + colExW + 8 + colCapW + 8,
        y: iy,
        size: 7.5,
        font: sansBold,
        color: INK,
      });
      iy -= 6;
      page.drawLine({
        start: { x: MARGIN_X, y: iy },
        end: { x: PAGE_W - MARGIN_X, y: iy },
        thickness: 0.9,
        color: INK,
      });
      iy -= 14;
    };

    drawIndexHeader(idxPage, idxPart);

    for (let i = 0; i < shots.length; i++) {
      const s = shots[i];
      const letter = exhibitLetter(i);
      const capLines = wrapLines(s.caption.trim() || "Screenshot", serif, 10, colCapW);
      const rowH = Math.max(1, capLines.length) * 13.5 + 10;
      if (iy - rowH < BODY_BOTTOM) {
        idxPart += 1;
        idxPage = pdf.addPage([PAGE_W, PAGE_H]);
        drawIndexHeader(idxPage, idxPart);
      }

      idxPage.drawText(`Exhibit ${letter}`, {
        x: MARGIN_X,
        y: iy,
        size: 9.5,
        font: serifBold,
        color: INK,
      });
      let ly = iy;
      for (const line of capLines) {
        idxPage.drawText(line, {
          x: MARGIN_X + colExW + 8,
          y: ly,
          size: 10,
          font: serif,
          color: INK,
        });
        ly -= 13.5;
      }
      idxPage.drawText(safeText(formatDateShort(s.date)), {
        x: MARGIN_X + colExW + 8 + colCapW + 8,
        y: iy,
        size: 9.5,
        font: serif,
        color: SUBTLE,
      });
      iy -= rowH - 4;
      idxPage.drawLine({
        start: { x: MARGIN_X, y: iy + 6 },
        end: { x: PAGE_W - MARGIN_X, y: iy + 6 },
        thickness: 0.4,
        color: RULE,
      });
      iy -= 6;
    }
  }

  // ---------------------------------------------------------------------------
  // 4. EXHIBITS (1 per screenshot, auto-compressed to stay under bank 8 MB limits)
  // ---------------------------------------------------------------------------
  const maxDim = shots.length > 8 ? 1280 : 1600;
  const quality = shots.length > 8 ? 0.72 : 0.84;

  for (let i = 0; i < shots.length; i++) {
    const shot = shots[i];
    const letter = exhibitLetter(i);
    const exPage = pdf.addPage([PAGE_W, PAGE_H]);
    let ey = BODY_TOP;

    const title = `Exhibit ${letter} — ${shot.caption.trim() || "Screenshot"}${
      shot.date ? `, ${formatDateShort(shot.date)}` : ""
    }`;
    const titleLines = wrapLines(title, serifBold, 11.5, CONTENT_W);
    for (const line of titleLines) {
      exPage.drawText(line, { x: MARGIN_X, y: ey, size: 11.5, font: serifBold, color: INK });
      ey -= 15;
    }
    ey -= 8;

    const footerCaption = `Exhibit ${letter} — ${shot.name || "screenshot"}. Submitted as provided, unedited.`;
    const boxBottom = BODY_BOTTOM + 22;
    const boxHeight = Math.max(120, ey - boxBottom);

    // Subtle frame box
    exPage.drawRectangle({
      x: MARGIN_X,
      y: boxBottom,
      width: CONTENT_W,
      height: boxHeight,
      color: BOX_BG,
      borderColor: RULE,
      borderWidth: 0.75,
    });

    try {
      const { bytes, width, height } = await imageToJpegBytes(shot.url, maxDim, quality);
      const embedded = await pdf.embedJpg(bytes);
      const innerPad = 10;
      const availW = CONTENT_W - innerPad * 2;
      const availH = boxHeight - innerPad * 2;
      const scale = Math.min(availW / width, availH / height);
      const drawW = width * scale;
      const drawH = height * scale;
      const drawX = MARGIN_X + (CONTENT_W - drawW) / 2;
      const drawY = boxBottom + (boxHeight - drawH) / 2;

      exPage.drawImage(embedded, {
        x: drawX,
        y: drawY,
        width: drawW,
        height: drawH,
      });
    } catch {
      exPage.drawText("Image could not be rendered in this browser.", {
        x: MARGIN_X + 16,
        y: boxBottom + boxHeight / 2,
        size: 10,
        font: sans,
        color: MUTED,
      });
    }

    exPage.drawText(safeText(footerCaption), {
      x: MARGIN_X,
      y: BODY_BOTTOM + 4,
      size: 8.5,
      font: sans,
      color: MUTED,
    });
  }

  // ---------------------------------------------------------------------------
  // 4. STAMP RUNNING HEADERS, FOOTERS, AND OPTIONAL PREVIEW WATERMARK
  // ---------------------------------------------------------------------------
  const pages = pdf.getPages();
  const totalPages = pages.length;
  for (let i = 0; i < totalPages; i++) {
    drawChromeAndWatermark(pages[i], headerText, i + 1, totalPages, sans, sansBold, watermarked);
  }

  const bytes = await pdf.save();
  return { bytes, fileName, pageCount: totalPages };
}

export function triggerPdfDownload(bytes: Uint8Array, fileName: string) {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
