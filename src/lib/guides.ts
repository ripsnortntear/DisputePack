import type { DisputeTypeId, Rail } from "~/lib/packet";

export type GuideSlug =
  | "chase-dispute"
  | "amex-dispute"
  | "paypal-dispute"
  | "cancelled-subscription"
  | "flight-refund";

export type GuideSpec = {
  slug: GuideSlug;
  navLabel: string;
  badge: string;
  title: string;
  metaDescription: string;
  h1Lead: string;
  h1Accent: string;
  intro: string;
  ctaLabel: string;
  prefill: {
    bank?: string;
    rail?: Rail;
    type?: DisputeTypeId;
  };
  whatTheyAskFor: string[];
  mistakes: string[];
  faqs: { q: string; a: string }[];
};

export const GUIDES: Record<GuideSlug, GuideSpec> = {
  "chase-dispute": {
    slug: "chase-dispute",
    navLabel: "Chase Dispute",
    badge: "Chase Card Services · FCBA & Reg E",
    title: "Chase Chargeback Evidence PDF Builder ($9) — DisputePack",
    metaDescription:
      "Turn receipts and screenshots into one Chase-ready chargeback PDF with FCBA cover letter, timeline, and exhibits. $9 one-time, 100% browser-local.",
    h1Lead: "Build a Chase-ready chargeback packet —",
    h1Accent: "in 2 minutes.",
    intro:
      "When Chase asks you to upload supporting documents for a credit or debit card dispute, loose phone screenshots get overlooked. DisputePack formats your facts into one clean US Letter PDF with an FCBA or Regulation E cover letter, dated timeline, and labeled exhibits.",
    ctaLabel: "Start my Chase dispute packet — free",
    prefill: { bank: "Chase", rail: "credit" },
    whatTheyAskFor: [
      "A clear written summary stating the transaction date, merchant name, exact dollar amount, and last 4 digits of your Chase card.",
      "Proof you attempted to resolve the issue with the merchant first (emails, support tickets, or chat logs).",
      "Chronological timeline linking each date to a labeled exhibit (order receipt, tracking status, refund denial).",
      "A single, clean PDF under Chase’s portal upload limit instead of multiple unlabelled phone images.",
    ],
    mistakes: [
      "Uploading 8+ unlabelled screenshots out of order with no explanation.",
      "Leaving out the exact dollar refund requested or your Chase case/reference number.",
      "Citing credit card FCBA rules on a Chase debit card dispute (DisputePack automatically uses Regulation E for debit cards).",
    ],
    faqs: [
      {
        q: "Does DisputePack work for both Chase credit and Chase debit cards?",
        a: "Yes. Select Credit card on Step 1 to cite the Fair Credit Billing Act (15 U.S.C. §1666 / Reg Z), or Debit card to cite the Electronic Fund Transfer Act (Reg E §1005.11).",
      },
      {
        q: "Will the PDF fit Chase’s document upload portal?",
        a: "Yes. DisputePack automatically compresses and scales exhibit screenshots onto US Letter pages so the final PDF stays well under bank upload limits.",
      },
      {
        q: "Do my Chase screenshots get uploaded to your servers?",
        a: "Never. Everything is assembled inside your browser tab, and closing the tab wipes your local draft.",
      },
    ],
  },

  "amex-dispute": {
    slug: "amex-dispute",
    navLabel: "Amex Dispute",
    badge: "American Express · FCBA Billing Disputes",
    title: "Amex Dispute Evidence Packet PDF Builder ($9) — DisputePack",
    metaDescription:
      "Format receipts, emails, and screenshots into one American Express dispute PDF with an FCBA cover letter, timeline, and exhibits. $9 one-time.",
    h1Lead: "Organize your Amex dispute evidence into",
    h1Accent: "one clean PDF.",
    intro:
      "American Express reviews disputes quickly when the record is clear. Instead of attaching scattered screenshots to the Amex Dispute Center, assemble a formal FCBA cover letter, chronological timeline, Exhibit Index, and numbered exhibits in 2 minutes.",
    ctaLabel: "Start my Amex dispute packet — free",
    prefill: { bank: "American Express", rail: "credit" },
    whatTheyAskFor: [
      "Your Amex card last 4 digits, merchant name, charge date, exact disputed amount, and Amex inquiry number (if opened).",
      "Clear documentation of what went wrong (never delivered, defective, cancelled subscription, or cancelled travel).",
      "Screenshots of merchant correspondence showing you requested a refund or cancellation before opening the dispute.",
      "One organized PDF packet so the Amex claims specialist can verify every exhibit in one pass.",
    ],
    mistakes: [
      "Writing a long emotional paragraph instead of a dated, fact-first timeline.",
      "Forgetting to cross-reference screenshots (Exhibit A, Exhibit B) to specific dates.",
      "Uploading massive uncompressed photos that exceed portal size caps.",
    ],
    faqs: [
      {
        q: "Can I include my Amex Inquiry Reference Number on the cover letter?",
        a: "Yes. Enter your Amex case or reference number on Step 1 and it appears directly beneath the subject line on Page 1.",
      },
      {
        q: "Why pay $9 instead of typing a Word doc?",
        a: "DisputePack formats the formal FCBA cover letter, auto-sorts your timeline, builds an Exhibit Index, and compresses all screenshots onto clean US Letter pages in 2 minutes.",
      },
      {
        q: "Is any of my Amex data stored on a server?",
        a: "No. Everything runs 100% locally in your browser tab with zero server uploads and no account required.",
      },
    ],
  },

  "paypal-dispute": {
    slug: "paypal-dispute",
    navLabel: "PayPal Dispute",
    badge: "PayPal · Buyer Protection Evidence",
    title: "PayPal Dispute Evidence Packet PDF Builder ($9) — DisputePack",
    metaDescription:
      "Build a clean PayPal Resolution Center evidence PDF with timeline, Exhibit Index, and labeled screenshots. $9 one-time, 100% private in browser.",
    h1Lead: "Win your PayPal dispute with",
    h1Accent: "one organized PDF.",
    intro:
      "PayPal disputes are decided under PayPal’s User Agreement and Buyer Protection rules — not the Fair Credit Billing Act. DisputePack automatically uses the right non-FCBA language and compiles your order receipt, tracking, and seller chats into one clean evidence PDF.",
    ctaLabel: "Start my PayPal dispute packet — free",
    prefill: { bank: "PayPal", rail: "paypal" },
    whatTheyAskFor: [
      "Transaction date, seller name, exact amount paid, and PayPal Transaction or Case ID.",
      "Clear chronology of the purchase, delivery or defect issue, and every message sent to the seller.",
      "Labeled exhibits showing the original listing description vs. what arrived (or dead tracking for non-delivery).",
      "Accurate Buyer Protection dispute framing without mistakenly citing credit-card-only FCBA statutes.",
    ],
    mistakes: [
      "Citing FCBA on a PayPal balance dispute (which doesn’t apply and makes claims look copy-pasted).",
      "Uploading cropped chat screenshots with no dates or captions.",
      "Missing the 180-day PayPal Buyer Protection window or failing to escalate a dispute to a claim.",
    ],
    faqs: [
      {
        q: "Why doesn’t DisputePack cite FCBA for PayPal?",
        a: "Because federal FCBA rules apply to credit cards, not digital wallets. When you select PayPal (or Venmo / Cash App), DisputePack automatically writes a formal dispute notice under the provider’s User Agreement.",
      },
      {
        q: "What if I funded my PayPal purchase with a credit card?",
        a: "If you are filing directly with your credit card issuer instead of PayPal’s Resolution Center, select Credit card on Step 1 so the letter cites FCBA.",
      },
      {
        q: "Do my PayPal screenshots stay private?",
        a: "Yes — nothing is ever uploaded to a server. Your PDF is generated 100% inside your browser.",
      },
    ],
  },

  "cancelled-subscription": {
    slug: "cancelled-subscription",
    navLabel: "Cancelled Subscription",
    badge: "Recurring Billing · Post-Cancellation Charges",
    title: "Cancelled Subscription Still Charging? Dispute PDF ($9)",
    metaDescription:
      "Still getting billed after cancelling a gym, app, or SaaS? Build a bank-ready FCBA/Reg E dispute PDF with cancellation proof in 2 minutes ($9).",
    h1Lead: "Cancelled a subscription and",
    h1Accent: "still getting charged?",
    intro:
      "Gyms, streaming apps, and software subscriptions routinely keep billing after you cancel. DisputePack pairs your cancellation confirmation with the unauthorized follow-up charge in one clean bank-ready PDF so your card issuer can reverse it.",
    ctaLabel: "Start my subscription dispute — free",
    prefill: { type: "cancelled-subscription", rail: "credit" },
    whatTheyAskFor: [
      "The exact date you cancelled the subscription and any confirmation email, ticket number, or screenshot.",
      "The date and dollar amount of every charge billed after your cancellation.",
      "Proof you contacted the merchant to request a refund and stop recurring billing.",
      "A clean cover letter citing FCBA (credit card) or Reg E (debit card) demanding reversal of the unauthorized charge.",
    ],
    mistakes: [
      "Forgetting to include the cancellation confirmation date in the opening summary.",
      "Submitting only the bank statement line without proving you cancelled before the billing cycle.",
      "Sending unorganized screenshots of account settings pages without captions explaining what they show.",
    ],
    faqs: [
      {
        q: "What if the merchant never sent a cancellation email?",
        a: "Screenshot your account settings showing the cancelled status, or your email/chat telling them to cancel, and add it as Exhibit A with the date.",
      },
      {
        q: "Does this work for gym memberships and fitness apps?",
        a: "Yes. Cancelled gym memberships, SaaS trials, and recurring memberships are among the most common post-cancellation billing disputes.",
      },
      {
        q: "How much does it cost?",
        a: "Free to build and verify your packet structure; $9 one-time to unlock and download the clean, unwatermarked PDF.",
      },
    ],
  },

  "flight-refund": {
    slug: "flight-refund",
    navLabel: "Flight & Travel Refund",
    badge: "Cancelled Flights & Travel · Cash Refund Disputes",
    title: "Cancelled Flight Refund Dispute PDF Builder ($9) — DisputePack",
    metaDescription:
      "Airline cancelled your flight and only offered a voucher? Build a bank-ready FCBA chargeback PDF with timeline and exhibits in 2 minutes ($9).",
    h1Lead: "Airline cancelled your trip and",
    h1Accent: "won’t refund cash?",
    intro:
      "When an airline or travel provider cancels or significantly changes your itinerary and pushes a travel voucher instead of refunding your card, a clean credit card dispute packet gets your refund moving. Build the full FCBA packet in 2 minutes.",
    ctaLabel: "Start my travel refund packet — free",
    prefill: { type: "travel-refund", rail: "credit" },
    whatTheyAskFor: [
      "Original booking confirmation showing flight numbers, dates, passenger name, and total amount charged.",
      "Cancellation or schedule-change notice from the airline or booking platform.",
      "Proof you declined a voucher/credit and requested a cash refund to your original payment method.",
      "Chronological timeline showing the refund deadline passed with no credit issued.",
    ],
    mistakes: [
      "Not explicitly stating that you declined a travel voucher and requested a refund to your original card.",
      "Attaching a 10-page booking email dump instead of a 1-page summary + cleanly labeled exhibits.",
      "Waiting past the 60-day Fair Credit Billing Act statement window to submit written notice.",
    ],
    faqs: [
      {
        q: "Does this work for hotels, Airbnbs, and travel booking sites too?",
        a: "Yes. You can use the Cancelled flight / travel refund type for airlines, hotels, cruises, car rentals, or third-party booking portals.",
      },
      {
        q: "Should I attach the cancellation email and original itinerary?",
        a: "Yes — drop screenshots of both on Step 3. DisputePack labels them Exhibit A and Exhibit B, lists them in the Exhibit Index, and fits them cleanly onto US Letter pages.",
      },
      {
        q: "Are my travel confirmations stored anywhere?",
        a: "No. Everything stays 100% inside your browser tab and clears automatically when you close the tab.",
      },
    ],
  },
};

export const GUIDE_LIST: GuideSpec[] = Object.values(GUIDES);
