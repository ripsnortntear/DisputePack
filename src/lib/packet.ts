// Dispute packet domain model. Everything here runs in the browser only.

export type DisputeTypeId =
  | "never-arrived"
  | "not-as-described"
  | "cancelled-subscription"
  | "double-charge"
  | "service-not-rendered"
  | "travel-refund"
  | "warranty-denial"
  | "dispute-rebuttal";

export type Rail = "credit" | "debit" | "paypal" | "cashapp" | "venmo";

export type TimelineEvent = {
  id: string;
  date: string;
  text: string;
  exhibit: string; // "" or "A", "B", ...
};

export type Shot = {
  id: string;
  url: string;
  name: string;
  caption: string;
  date: string;
};

export type CaseBasics = {
  merchant: string;
  amount: string;
  txnDate: string;
  bank: string;
  last4: string;
  reference: string;
  rail: Rail;
};

export type Sender = {
  name: string;
  address: string;
  phone: string;
  email: string;
  narrative: string;
};

export type DisputeType = {
  id: DisputeTypeId;
  label: string;
  blurb: string;
  chips: string[];
};

export const DISPUTE_TYPES: DisputeType[] = [
  {
    id: "never-arrived",
    label: "Item never arrived",
    blurb: "You paid, waited, and the package never showed up.",
    chips: [
      "Placed the order",
      "Order confirmation received",
      "Delivery date passed",
      "Tracking stopped updating",
      "Emailed the seller",
      "No response from seller",
      "Asked for a refund",
      "Refund promised — never arrived",
    ],
  },
  {
    id: "not-as-described",
    label: "Defective / not as described",
    blurb: "What arrived isn't what the listing promised.",
    chips: [
      "Placed the order",
      "Item arrived",
      "Item was defective / not as described",
      "Sent photos to the seller",
      "Requested a replacement",
      "Replacement never sent",
      "Requested a refund",
      "Seller stopped responding",
    ],
  },
  {
    id: "cancelled-subscription",
    label: "Cancelled subscription still billing",
    blurb: "You cancelled, and the charges kept coming.",
    chips: [
      "Signed up for the subscription",
      "Cancelled the subscription",
      "Cancellation confirmation received",
      "Charged again after cancelling",
      "Contacted support about the charge",
      "Support refused to refund",
      "Cancelled a second time",
      "Charged again after second cancellation",
    ],
  },
  {
    id: "double-charge",
    label: "Double / unauthorized charge",
    blurb: "Charged twice, or charged for something you never bought.",
    chips: [
      "Noticed the charge",
      "Charged twice for one purchase",
      "Charged after I cancelled",
      "Called the merchant",
      "Merchant refused to reverse it",
      "Reported the charge to my bank",
    ],
  },
  {
    id: "service-not-rendered",
    label: "Service not rendered",
    blurb: "The work was paid for and never done.",
    chips: [
      "Booked the service",
      "Paid the invoice / deposit",
      "Service was scheduled",
      "Service was never performed",
      "Asked for a refund",
      "No refund received",
    ],
  },
  {
    id: "travel-refund",
    label: "Cancelled flight / travel refund",
    blurb: "Your flight or trip was cancelled or significantly changed, and they won't refund cash.",
    chips: [
      "Booked the flight / trip",
      "Airline / provider cancelled or changed the itinerary",
      "Declined travel voucher and requested a cash refund",
      "Contacted customer care for refund status",
      "Refund deadline passed with no credit",
      "Filed DOT / escalation inquiry",
    ],
  },
  {
    id: "warranty-denial",
    label: "Warranty claim denied",
    blurb: "Product failed within the warranty period and the seller or manufacturer refused to honor it.",
    chips: [
      "Purchased the product with stated warranty",
      "Product failed under normal use",
      "Submitted warranty claim with photos",
      "Warranty claim was denied or ignored",
      "Requested repair, replacement, or refund",
      "Seller refused resolution",
    ],
  },
  {
    id: "dispute-rebuttal",
    label: "Denied dispute / second-round appeal",
    blurb: "Your bank denied your first dispute after the merchant pushed back, and you are submitting rebuttal proof.",
    chips: [
      "Filed initial billing dispute with bank",
      "Bank denied dispute based on merchant response",
      "Reviewed merchant's rebuttal documentation",
      "Merchant's evidence is incomplete or inaccurate",
      "Gathered direct counter-evidence",
      "Submitted formal second-round rebuttal packet",
    ],
  },
];

export const RAILS: { id: Rail; label: string }[] = [
  { id: "credit", label: "Credit card" },
  { id: "debit", label: "Debit card" },
  { id: "paypal", label: "PayPal" },
  { id: "cashapp", label: "Cash App" },
  { id: "venmo", label: "Venmo" },
];

export type LegalBasis = {
  short: string;
  cite: string;
  deadline: string;
  requestLine: string;
};

const FCBA: LegalBasis = {
  short: "FCBA — 15 U.S.C. §1666 / Reg Z §1026.13",
  cite: "the Fair Credit Billing Act, 15 U.S.C. §1666, and its implementing rule, Regulation Z, 12 C.F.R. §1026.13",
  deadline:
    "Under those rules this written notice is timely, your bank must acknowledge it within 30 days, and the dispute must be resolved within two billing cycles (no more than 90 days).",
  requestLine: "I am requesting a refund of",
};

const EFTA: LegalBasis = {
  short: "EFTA — Reg E §1005.11",
  cite: "the Electronic Fund Transfer Act, 15 U.S.C. §1693f, and Regulation E, 12 C.F.R. §1005.11",
  deadline:
    "Under Regulation E my liability is limited to $50 because I am reporting this within two business days of noticing the charge, and your bank must resolve the claim within 10 business days (45 days if provisional credit is issued).",
  requestLine: "I am requesting a refund of",
};

const WALLET: LegalBasis = {
  short: "Provider user agreement (FCBA does not cover this payment method)",
  cite: "your user agreement and its buyer / unauthorized-transaction protection terms",
  deadline:
    "The Fair Credit Billing Act does not cover this payment method, so I am asking for a decision under your user agreement and the timelines it sets out.",
  requestLine: "I am requesting a refund of",
};

/** Payment rail decides the statute: FCBA for credit, Reg E for debit, the provider's own terms for wallets. */
export function legalBasis(rail: Rail): LegalBasis {
  if (rail === "paypal" || rail === "cashapp" || rail === "venmo") return WALLET;
  if (rail === "debit") return EFTA;
  return FCBA;
}

export function isWallet(rail: Rail) {
  return rail === "paypal" || rail === "cashapp" || rail === "venmo";
}

export function exhibitLetter(index: number) {
  let n = Math.max(0, Math.floor(index));
  let label = "";
  do {
    label = String.fromCharCode(65 + (n % 26)) + label;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return label;
}

export function money(amount: string) {
  const n = Number(String(amount).replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n) || n <= 0) return "$0.00";
  return `$${n.toFixed(2)}`;
}

export function formatDate(value: string) {
  if (!value) return "";
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function formatDateShort(value: string) {
  if (!value) return "—";
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function daysSince(value: string) {
  if (!value) return 0;
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return 0;
  return Math.max(0, Math.round((Date.now() - d.getTime()) / 86_400_000));
}

export function sortedEvents(events: TimelineEvent[]) {
  return events
    .filter((e) => e.text.trim() || e.date)
    .slice()
    .sort((a, b) => {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return a.date.localeCompare(b.date);
    });
}

function findEvent(events: TimelineEvent[], pattern: RegExp) {
  return events.find((e) => pattern.test(e.text));
}

/** 2–4 sentence statement of the dispute, in the user's facts. */
export function disputeStatement(
  type: DisputeTypeId | null,
  basics: CaseBasics,
  events: TimelineEvent[],
  narrative: string,
) {
  const merchant = basics.merchant.trim() || "the merchant";
  const amount = money(basics.amount);
  const bank = basics.bank.trim() || "my bank";
  const last4 = basics.last4.trim() || "____";
  const txn = formatDate(basics.txnDate);
  const sentences: string[] = [];

  switch (type) {
    case "never-arrived": {
      sentences.push(
        `On ${txn || "the date shown on my statement"}, ${merchant} charged my ${bank} account ending ${last4} ${amount} for goods that were never delivered.`,
      );
      sentences.push(
        "I contacted the merchant about the missing item more than once and received neither the goods nor a refund.",
      );
      const days = daysSince(basics.txnDate);
      if (days > 0) sentences.push(`As of today ${days} days have passed since the charge.`);
      break;
    }
    case "not-as-described": {
      sentences.push(
        `On ${txn || "the date shown on my statement"}, ${merchant} charged my ${bank} account ending ${last4} ${amount} for an item that arrived defective and materially different from how it was described at the point of sale.`,
      );
      sentences.push(
        "I sent the merchant photographs of the problem and asked for a replacement or a refund; neither was provided.",
      );
      break;
    }
    case "cancelled-subscription": {
      const cancel = findEvent(events, /cancel/i);
      sentences.push(
        `I cancelled my subscription with ${merchant}${cancel && cancel.date ? ` on ${formatDate(cancel.date)}` : ""}${cancel && /confirm/i.test(cancel.text) ? " and received confirmation of the cancellation" : ""}.`,
      );
      sentences.push(
        `Despite that cancellation, ${merchant} charged my ${bank} account ending ${last4} ${amount}${txn ? ` on ${txn}` : ""} for a service I had cancelled and did not use.`,
      );
      sentences.push("I asked the merchant to reverse the charge and it has not been reversed.");
      break;
    }
    case "double-charge": {
      sentences.push(
        `${merchant} charged my ${bank} account ending ${last4} ${amount}${txn ? ` on ${txn}` : ""} — a charge I did not authorise.`,
      );
      sentences.push(
        "I did not make this charge, received no goods or services in return for it, and did not give anyone permission to use my account.",
      );
      sentences.push("I contacted the merchant to have it reversed and it has not been reversed.");
      break;
    }
    case "service-not-rendered": {
      sentences.push(
        `On ${txn || "the date shown on my statement"}, ${merchant} charged my ${bank} account ending ${last4} ${amount} for a service that was never performed.`,
      );
      sentences.push(
        "I asked the merchant to carry out the work or return my money, and neither has happened.",
      );
      break;
    }
    case "travel-refund": {
      sentences.push(
        `On ${txn || "the date shown on my statement"}, ${merchant} charged my ${bank} account ending ${last4} ${amount} for travel that was cancelled or significantly changed by the provider.`,
      );
      sentences.push(
        "I declined a voucher and requested a full refund to my original payment method, which has not been issued.",
      );
      break;
    }
    case "warranty-denial": {
      sentences.push(
        `On ${txn || "the date shown on my statement"}, ${merchant} charged my ${bank} account ending ${last4} ${amount} for a product that failed within its stated warranty period.`,
      );
      sentences.push(
        "I documented the defect and submitted a timely warranty claim, but the merchant refused to repair, replace, or refund the defective item.",
      );
      break;
    }
    case "dispute-rebuttal": {
      sentences.push(
        `I am submitting this formal rebuttal and request for reconsideration regarding the ${amount} charge from ${merchant} on ${txn || "the date shown on my statement"} to my ${bank} account ending ${last4}.`,
      );
      sentences.push(
        "The merchant's prior representment response does not resolve the underlying billing error, and the attached exhibits directly refute their claim.",
      );
      break;
    }
    default: {
      sentences.push(
        `A charge of ${amount} from ${merchant} appears on my ${bank} account ending ${last4}.`,
      );
    }
  }

  if (narrative.trim()) sentences.push(narrative.trim().replace(/\s+/g, " "));
  return sentences.join(" ");
}

export function missingFields(basics: CaseBasics, sender: Sender, events: TimelineEvent[]) {
  const missing: string[] = [];
  if (!basics.merchant.trim()) missing.push("merchant name");
  if (!(Number(String(basics.amount).replace(/[^0-9.]/g, "")) > 0)) missing.push("charge amount");
  if (!basics.txnDate) missing.push("transaction date");
  if (!basics.bank.trim()) missing.push("bank name");
  if (!/^\d{4}$/.test(basics.last4.trim())) missing.push("account last 4 digits");
  if (!sender.name.trim()) missing.push("your full name");
  if (!sender.address.trim()) missing.push("your mailing address");
  if (!sender.phone.trim() && !sender.email.trim()) missing.push("a phone number or email");
  if (!events.some((e) => e.text.trim())) missing.push("at least one timeline event");
  return missing;
}

export function packetFileName(sender: Sender, today: string) {
  const last = sender.name.trim().split(/\s+/).slice(-1)[0] || "Cardholder";
  return `DisputePacket_${last.replace(/[^A-Za-z0-9]/g, "")}_${today}.pdf`;
}

export function todayISO() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
