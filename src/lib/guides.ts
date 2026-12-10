import type { DisputeTypeId, Rail } from "~/lib/packet";

export type GuideSlug =
  | "chase-dispute"
  | "amex-dispute"
  | "paypal-dispute"
  | "cancelled-subscription"
  | "flight-refund"
  | "bank-of-america-dispute"
  | "capital-one-dispute"
  | "wells-fargo-dispute"
  | "citi-dispute"
  | "discover-dispute"
  | "venmo-dispute"
  | "cash-app-dispute"
  | "gym-membership-chargeback"
  | "contractor-deposit-dispute"
  | "airbnb-refund-dispute";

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

  "bank-of-america-dispute": {
    slug: "bank-of-america-dispute",
    navLabel: "Bank of America",
    badge: "Bank of America · FCBA & Reg E",
    title: "Bank of America Dispute Evidence PDF Builder ($9) — DisputePack",
    metaDescription:
      "Build a Bank of America credit or debit card dispute PDF with FCBA/Reg E cover letter, timeline, and labeled exhibits in 2 minutes ($9).",
    h1Lead: "Build a Bank of America dispute packet —",
    h1Accent: "ready to upload.",
    intro:
      "When Bank of America asks for documentation on a credit or debit card claim, loose phone screenshots slow down review. DisputePack turns your receipts, emails, and timeline into one formal US Letter PDF under portal size limits.",
    ctaLabel: "Start my Bank of America packet — free",
    prefill: { bank: "Bank of America", rail: "credit" },
    whatTheyAskFor: [
      "Card last 4 digits, merchant name, transaction date, exact amount disputed, and your Bank of America claim number.",
      "Written explanation of what happened and proof you tried to resolve it with the merchant first.",
      "Chronological timeline cross-referenced to labeled exhibits (receipts, tracking, cancellation proof).",
      "Correct legal citation: FCBA (credit card) or Regulation E (debit card).",
    ],
    mistakes: [
      "Sending scattered images with no dates or captions explaining what each screenshot proves.",
      "Mixing up credit card FCBA timelines with debit card Regulation E timelines.",
      "Waiting past 60 days from the statement date to send written notice.",
    ],
    faqs: [
      {
        q: "Does this work for Bank of America debit cards too?",
        a: "Yes — pick Debit card on Step 1 and DisputePack automatically cites Regulation E (12 C.F.R. §1005.11) instead of FCBA.",
      },
      {
        q: "Will my PDF fit Bank of America’s upload portal?",
        a: "Yes. Exhibit screenshots are automatically compressed onto US Letter pages so the PDF stays compact and sharp.",
      },
      {
        q: "Does anything get uploaded to a server?",
        a: "No. Everything is built 100% locally in your browser tab.",
      },
    ],
  },

  "capital-one-dispute": {
    slug: "capital-one-dispute",
    navLabel: "Capital One",
    badge: "Capital One · Credit & Debit Disputes",
    title: "Capital One Chargeback Evidence PDF Builder ($9) — DisputePack",
    metaDescription:
      "Turn receipts and screenshots into one Capital One dispute PDF with an FCBA/Reg E cover letter, timeline, and exhibits. $9 one-time.",
    h1Lead: "Win your Capital One dispute with",
    h1Accent: "one clean PDF.",
    intro:
      "Capital One dispute investigators review hundreds of files a day. Give them a 1-page FCBA cover letter, dated timeline, Exhibit Index, and labeled screenshots in a single PDF they can approve in one read.",
    ctaLabel: "Start my Capital One packet — free",
    prefill: { bank: "Capital One", rail: "credit" },
    whatTheyAskFor: [
      "Your Capital One account last 4 digits, merchant name, charge date, exact dollar amount, and case number.",
      "Clear summary of the billing error (item never arrived, defective, cancelled subscription, or unauthorized charge).",
      "Dated screenshots showing merchant outreach, refund refusal, or unanswered emails.",
      "One organized PDF packet with numbered exhibits A–N.",
    ],
    mistakes: [
      "Uploading multiple unnamed screenshots with no timeline connecting them.",
      "Forgetting to state the exact dollar refund requested.",
      "Leaving out proof of cancellation or return tracking.",
    ],
    faqs: [
      {
        q: "Can I add my Capital One dispute case number?",
        a: "Yes — enter it in the optional Reference / case number field on Step 1 and it prints prominently on Page 1.",
      },
      {
        q: "Does DisputePack work for Capital One 360 debit cards?",
        a: "Yes. Choose Debit card on Step 1 to cite Regulation E (EFTA) instead of FCBA.",
      },
      {
        q: "Is it a subscription?",
        a: "No — $9 one-time (or $4.50 with LAUNCH50), zero account required.",
      },
    ],
  },

  "wells-fargo-dispute": {
    slug: "wells-fargo-dispute",
    navLabel: "Wells Fargo",
    badge: "Wells Fargo · FCBA & Reg E Claims",
    title: "Wells Fargo Dispute Evidence PDF Builder ($9) — DisputePack",
    metaDescription:
      "Organize receipts, emails, and screenshots into one Wells Fargo credit or debit dispute PDF with FCBA/Reg E cover letter and timeline ($9).",
    h1Lead: "Build a Wells Fargo dispute packet —",
    h1Accent: "in 2 minutes.",
    intro:
      "Whether you’re disputing a Wells Fargo credit card charge under FCBA or a debit card error under Regulation E, DisputePack compiles your cover letter, timeline, Exhibit Index, and screenshots into one clean PDF.",
    ctaLabel: "Start my Wells Fargo packet — free",
    prefill: { bank: "Wells Fargo", rail: "credit" },
    whatTheyAskFor: [
      "Account last 4 digits, merchant name, transaction date, exact disputed amount, and Wells Fargo claim number.",
      "Clear factual statement citing FCBA (credit card) or Regulation E (debit card).",
      "Dated timeline of every attempt to resolve the issue with the merchant.",
      "Labeled exhibits (order receipt, tracking status, support chats) in one PDF.",
    ],
    mistakes: [
      "Uploading raw phone photos without captions or dates.",
      "Failing to report debit card errors promptly under Regulation E timelines.",
      "Submitting emotional narratives instead of a dated, verifiable chronology.",
    ],
    faqs: [
      {
        q: "Does this support Wells Fargo debit card Regulation E claims?",
        a: "Yes. Selecting Debit card on Step 1 cites 15 U.S.C. §1693f and Regulation E (12 C.F.R. §1005.11).",
      },
      {
        q: "Are my Wells Fargo account details saved anywhere?",
        a: "Never. Everything runs strictly in your browser tab and wipes when you close it.",
      },
      {
        q: "Can I preview before paying?",
        a: "Yes — build your entire packet and verify your details and Exhibit Index free before unlocking the clean PDF.",
      },
    ],
  },

  "citi-dispute": {
    slug: "citi-dispute",
    navLabel: "Citi Dispute",
    badge: "Citibank · FCBA Credit Card Disputes",
    title: "Citi Credit Card Dispute PDF Builder ($9) — DisputePack",
    metaDescription:
      "Format your Citibank chargeback evidence into one bank-ready FCBA PDF with cover letter, timeline, and numbered exhibits in 2 minutes ($9).",
    h1Lead: "Organize your Citi dispute evidence into",
    h1Accent: "one bank-ready PDF.",
    intro:
      "Citi’s dispute desk wants concise facts and clear supporting proof. Turn your messy receipts, tracking pages, and emails into a structured FCBA billing dispute PDF with numbered exhibits A–N in two minutes.",
    ctaLabel: "Start my Citi dispute packet — free",
    prefill: { bank: "Citibank", rail: "credit" },
    whatTheyAskFor: [
      "Citi card last 4 digits, merchant name, charge date, exact amount, and Citi dispute reference number.",
      "Formal written notice citing the Fair Credit Billing Act (15 U.S.C. §1666 / Reg Z).",
      "Chronological timeline linking each date to a labeled exhibit.",
      "Clean, legible screenshots fitted onto US Letter pages.",
    ],
    mistakes: [
      "Attaching unlabelled screenshots without an Exhibit Index.",
      "Missing the 60-day FCBA written notice window from the statement date.",
      "Omitting proof that you contacted the merchant first.",
    ],
    faqs: [
      {
        q: "Does DisputePack work for Citi Costco, Double Cash, and Custom Cash cards?",
        a: "Yes — every Citi consumer credit card is covered by the Fair Credit Billing Act (FCBA / Reg Z).",
      },
      {
        q: "How fast is it?",
        a: "Most packets take about 2 minutes using our quick-add timeline chips and drag-and-drop exhibit uploader.",
      },
      {
        q: "Is anything uploaded to your servers?",
        a: "No — 100% browser-local PDF generation.",
      },
    ],
  },

  "discover-dispute": {
    slug: "discover-dispute",
    navLabel: "Discover Dispute",
    badge: "Discover Card · FCBA Billing Disputes",
    title: "Discover Card Dispute Evidence PDF Builder ($9) — DisputePack",
    metaDescription:
      "Turn receipts and screenshots into one Discover-ready FCBA chargeback PDF with cover letter, timeline, and exhibits in 2 minutes ($9).",
    h1Lead: "Build a Discover dispute packet —",
    h1Accent: "in 2 minutes.",
    intro:
      "Give Discover’s dispute team a crystal-clear factual record instead of loose phone screenshots. DisputePack generates a formal FCBA cover letter, dated timeline, Exhibit Index, and labeled exhibits in one compact PDF.",
    ctaLabel: "Start my Discover dispute packet — free",
    prefill: { bank: "Discover", rail: "credit" },
    whatTheyAskFor: [
      "Discover card last 4 digits, merchant name, transaction date, exact amount, and reference number.",
      "Clear statement of what happened and proof of merchant contact.",
      "Chronological timeline referencing Exhibits A–N.",
      "A single print-ready PDF under portal size limits.",
    ],
    mistakes: [
      "Sending screenshots out of chronological order.",
      "Leaving out return shipping receipts or cancellation confirmations.",
      "Forgetting to state the exact refund amount requested.",
    ],
    faqs: [
      {
        q: "Does this cite the right law for Discover credit cards?",
        a: "Yes — it cites the Fair Credit Billing Act (15 U.S.C. §1666) and Regulation Z (12 C.F.R. §1026.13).",
      },
      {
        q: "What if I have a Discover debit card?",
        a: "Select Debit card on Step 1 and the letter automatically switches to Regulation E (EFTA).",
      },
      {
        q: "Is there any subscription?",
        a: "No — one flat $9 fee per unlocked PDF, no account needed.",
      },
    ],
  },

  "venmo-dispute": {
    slug: "venmo-dispute",
    navLabel: "Venmo Dispute",
    badge: "Venmo · User Agreement & Purchase Protection",
    title: "Venmo Dispute Evidence Packet PDF Builder ($9) — DisputePack",
    metaDescription:
      "Build a clean Venmo dispute evidence PDF with timeline, Exhibit Index, and labeled screenshots using accurate User Agreement wording ($9).",
    h1Lead: "Organize your Venmo dispute into",
    h1Accent: "one clear PDF.",
    intro:
      "Venmo disputes follow Venmo’s User Agreement and Purchase Protection rules — not credit card FCBA law. DisputePack automatically uses accurate wallet-dispute language and organizes your receipts, chats, and payment screenshots into one clean PDF.",
    ctaLabel: "Start my Venmo dispute packet — free",
    prefill: { bank: "Venmo", rail: "venmo" },
    whatTheyAskFor: [
      "Payment date, recipient/merchant name, exact dollar amount, and Venmo Transaction ID.",
      "Clear timeline showing what was promised, what went wrong, and your attempts to resolve it.",
      "Screenshots of the Venmo payment receipt, item listing, and chat messages labeled as Exhibits A–N.",
      "Formal dispute notice referencing Venmo’s User Agreement (not inapplicable FCBA statutes).",
    ],
    mistakes: [
      "Citing FCBA on a Venmo wallet dispute (FCBA only covers credit cards).",
      "Uploading cropped text-message screenshots without dates or context.",
      "Leaving out the Venmo Transaction ID.",
    ],
    faqs: [
      {
        q: "What if I paid on Venmo with a credit card and am disputing with my card issuer?",
        a: "Select Credit card on Step 1 and enter your card issuer (e.g. Chase or Amex) so the letter cites FCBA.",
      },
      {
        q: "Does DisputePack store my Venmo screenshots?",
        a: "Never — everything stays inside your browser tab.",
      },
      {
        q: "How long does it take to build?",
        a: "About 2 minutes from start to PDF download.",
      },
    ],
  },

  "cash-app-dispute": {
    slug: "cash-app-dispute",
    navLabel: "Cash App Dispute",
    badge: "Cash App · Cash Card & User Agreement",
    title: "Cash App Dispute Evidence Packet PDF Builder ($9) — DisputePack",
    metaDescription:
      "Turn Cash App receipts and merchant chats into one organized dispute evidence PDF with timeline and labeled exhibits in 2 minutes ($9).",
    h1Lead: "Build a Cash App dispute packet —",
    h1Accent: "clear and organized.",
    intro:
      "Cash App support denies vague or disorganized dispute claims fast. DisputePack formats your transaction details, timeline, and labeled chat/receipt screenshots into one clean PDF using accurate User Agreement (or Reg E debit) wording.",
    ctaLabel: "Start my Cash App dispute packet — free",
    prefill: { bank: "Cash App", rail: "cashapp" },
    whatTheyAskFor: [
      "Transaction date, merchant or $Cashtag, exact dollar amount, and Cash App receipt ID.",
      "Dated chronology of what happened and your contact attempts with the merchant.",
      "Labeled screenshots of receipts, tracking, or seller conversations (Exhibits A–N).",
      "Clear written request for reversal under Cash App’s User Agreement (or Reg E for Cash Card debit errors).",
    ],
    mistakes: [
      "Uploading raw screenshots without explaining what each image proves.",
      "Citing credit card FCBA statutes on a Cash App balance transfer.",
      "Omitting the exact date and amount of the disputed transaction.",
    ],
    faqs: [
      {
        q: "What if the charge was on my Cash App Visa Debit Card?",
        a: "Choose Debit card on Step 1 if you want the letter to cite Regulation E (EFTA) debit card protections.",
      },
      {
        q: "Do my Cash App screenshots leave my device?",
        a: "No — 100% browser-local generation with zero uploads.",
      },
      {
        q: "Is there a monthly fee?",
        a: "No — $9 one-time per clean PDF.",
      },
    ],
  },

  "gym-membership-chargeback": {
    slug: "gym-membership-chargeback",
    navLabel: "Gym Membership",
    badge: "Gym & Fitness · Post-Cancellation Billing",
    title: "Gym Still Charging After Cancellation? Dispute PDF ($9)",
    metaDescription:
      "Gym won’t stop billing after you cancelled? Build a bank-ready FCBA/Reg E chargeback PDF with your cancellation proof and timeline ($9).",
    h1Lead: "Cancelled your gym membership and",
    h1Accent: "still getting billed?",
    intro:
      "Gyms are notorious for ignoring cancellation requests or continuing monthly and annual fees after you quit. DisputePack pairs your cancellation proof with the unauthorized charges in one bank-ready PDF your card issuer can act on immediately.",
    ctaLabel: "Start my gym dispute packet — free",
    prefill: { type: "cancelled-subscription", rail: "credit" },
    whatTheyAskFor: [
      "Date and proof of cancellation (signed form, certified mail receipt, email, or portal screenshot).",
      "Exact dates and amounts of every monthly or annual fee billed after cancellation.",
      "Proof you contacted the gym or billing processor to request a refund.",
      "Formal FCBA (credit card) or Reg E (debit card) cover letter demanding reversal.",
    ],
    mistakes: [
      "Not showing the date you cancelled relative to the billing date.",
      "Submitting bank statements without attaching your cancellation confirmation.",
      "Sending messy photos of paper cancellation forms without captions.",
    ],
    faqs: [
      {
        q: "What if the gym billed my debit card or checking account?",
        a: "Select Debit card on Step 1 to cite Regulation E (EFTA) unauthorized recurring transfer rules.",
      },
      {
        q: "Can I attach a photo of a paper cancellation form or certified mail receipt?",
        a: "Yes — drop photos right into Step 3 and DisputePack labels them Exhibit A, Exhibit B, etc. and fits them onto US Letter pages.",
      },
      {
        q: "How much does it cost?",
        a: "Free to build and verify; $9 one-time to unlock the clean PDF.",
      },
    ],
  },

  "contractor-deposit-dispute": {
    slug: "contractor-deposit-dispute",
    navLabel: "Contractor Deposit",
    badge: "Service Not Rendered · Unfinished Work",
    title: "Contractor Took Deposit & Ghosted? Chargeback PDF ($9)",
    metaDescription:
      "Paid a contractor or service deposit and they never showed up? Build a bank-ready FCBA dispute PDF with contract, texts, and timeline ($9).",
    h1Lead: "Paid a contractor deposit and",
    h1Accent: "they disappeared?",
    intro:
      "When a contractor, landscaper, mover, or agency takes your card deposit and never performs the work, your bank needs a clear paper trail. DisputePack turns your invoice, texts, and missed dates into one clean Service Not Rendered PDF.",
    ctaLabel: "Start my contractor dispute packet — free",
    prefill: { type: "service-not-rendered", rail: "credit" },
    whatTheyAskFor: [
      "Signed estimate, invoice, or deposit receipt showing what work was promised and when.",
      "Chronological timeline of missed start dates, rescheduled appointments, and unanswered follow-ups.",
      "Screenshots of text messages or emails showing you requested completion or a refund.",
      "Formal FCBA cover letter requesting a refund of the unperformed service deposit.",
    ],
    mistakes: [
      "Sending 20 raw text-message screenshots with no timeline or dates.",
      "Waiting past the 60-day FCBA statement window after the missed service date.",
      "Leaving out the original written scope or invoice.",
    ],
    faqs: [
      {
        q: "Does this work for freelancers, agencies, and home services too?",
        a: "Yes — any paid service paid by card that was never delivered qualifies under Service Not Rendered.",
      },
      {
        q: "Can I include multiple text-message screenshots?",
        a: "Yes — drop as many screenshots as you need, reorder them chronologically, and DisputePack builds an Exhibit Index automatically.",
      },
      {
        q: "Does any of my contract or invoice data get stored?",
        a: "Never — everything is assembled 100% inside your browser tab.",
      },
    ],
  },

  "airbnb-refund-dispute": {
    slug: "airbnb-refund-dispute",
    navLabel: "Airbnb & Vacation Rental",
    badge: "Travel & Lodging · Denied Refund Disputes",
    title: "Airbnb / Vacation Rental Refund Denied? Dispute PDF ($9)",
    metaDescription:
      "Airbnb or vacation rental not as described or cancelled without a refund? Build a bank-ready FCBA chargeback PDF with photos & timeline ($9).",
    h1Lead: "Vacation rental not as described and",
    h1Accent: "refund denied?",
    intro:
      "When a host or booking platform refuses a refund for a cancelled stay, unsafe property, or listing that didn’t match the photos, your credit card issuer needs clear side-by-side proof. Build one clean FCBA dispute PDF in 2 minutes.",
    ctaLabel: "Start my lodging dispute packet — free",
    prefill: { type: "not-as-described", rail: "credit" },
    whatTheyAskFor: [
      "Booking confirmation showing check-in/out dates, property address, and total charged.",
      "Photos documenting the defect, cleanliness/safety issue, or cancellation notice.",
      "Screenshots of messages with the host and platform support showing you reported the issue promptly.",
      "Dated timeline tying every photo and message to Exhibits A–N.",
    ],
    mistakes: [
      "Uploading property photos without captions explaining what each photo shows.",
      "Not including proof that you reported the problem to the host/platform before disputing.",
      "Submitting oversized phone photos that exceed your bank’s upload limit.",
    ],
    faqs: [
      {
        q: "Does this work for Vrbo, Booking.com, and hotels too?",
        a: "Yes — you can pick Defective / Not as Described or Cancelled Flight / Travel Refund depending on what happened.",
      },
      {
        q: "Will DisputePack compress high-resolution phone photos?",
        a: "Yes — every exhibit image is automatically compressed and fitted cleanly onto US Letter pages so the PDF stays under bank limits.",
      },
      {
        q: "How much is it?",
        a: "Free to build; $9 one-time to unlock and download the clean PDF.",
      },
    ],
  },
};

export const GUIDE_LIST: GuideSpec[] = Object.values(GUIDES);
