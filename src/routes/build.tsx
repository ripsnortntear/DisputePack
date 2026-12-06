import { Link, createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { PacketPreview } from "~/components/PacketPreview";
import {
  createLemonCheckout,
  verifyLicenseKey,
  verifyUnlockToken,
} from "~/lib/checkout";
import {
  clearAllDraftData,
  deleteExhibitBlob,
  loadDraft,
  saveDraftFields,
  saveExhibitBlob,
} from "~/lib/draft";
import type {
  CaseBasics,
  DisputeTypeId,
  Rail,
  Sender,
  Shot,
  TimelineEvent,
} from "~/lib/packet";
import {
  DISPUTE_TYPES,
  RAILS,
  exhibitLetter,
  legalBasis,
  missingFields,
  money,
  packetFileName,
  todayISO,
} from "~/lib/packet";
import { generatePacketPdf, triggerPdfDownload } from "~/lib/pdf";

const VALID_TYPE_IDS = new Set<string>(DISPUTE_TYPES.map((t) => t.id));

export const Route = createFileRoute("/build")({
  validateSearch: (search: Record<string, unknown>): { type?: DisputeTypeId; unlock?: string } => {
    const out: { type?: DisputeTypeId; unlock?: string } = {};
    if (typeof search.type === "string" && VALID_TYPE_IDS.has(search.type)) {
      out.type = search.type as DisputeTypeId;
    }
    if (typeof search.unlock === "string" && search.unlock.trim()) {
      out.unlock = search.unlock.trim();
    }
    return out;
  },
  head: () => ({
    meta: [{ title: "Build your packet — DisputePack" }],
  }),
  component: Build,
});

type Step = 1 | 2 | 3 | 4;

const STEPS: { n: Step; label: string }[] = [
  { n: 1, label: "Dispute type" },
  { n: 2, label: "Timeline" },
  { n: 3, label: "Exhibits" },
  { n: 4, label: "Preview" },
];

const inputCls =
  "w-full rounded-lg border border-[#e0dcd4] bg-white px-3 py-2 text-sm text-[#16181d] outline-none transition placeholder:text-[#a5a29b] focus:border-[#b4522a] focus:ring-2 focus:ring-[#b4522a]/15";
const labelCls = "block text-xs font-medium tracking-wide text-[#6b6a66] uppercase";

const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);

function defaultCaption(fileName: string, index: number) {
  const stem = fileName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
  if (!stem || /^(img|image|screenshot|photo|screen shot)[\s\d-]*$/i.test(stem)) {
    return `Screenshot ${index + 1}`;
  }
  return stem.charAt(0).toUpperCase() + stem.slice(1);
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {hint && <span className="mt-0.5 mb-1 block text-xs text-[#8b8880]">{hint}</span>}
      <div className={hint ? "" : "mt-1.5"}>{children}</div>
    </label>
  );
}

function Build() {
  const search = Route.useSearch();
  const [step, setStep] = useState<Step>(1);
  const [type, setType] = useState<DisputeTypeId | null>(search.type ?? null);
  const [basics, setBasics] = useState<CaseBasics>({
    merchant: "",
    amount: "",
    txnDate: "",
    bank: "",
    last4: "",
    reference: "",
    rail: "credit",
  });
  const [sender, setSender] = useState<Sender>({
    name: "",
    address: "",
    phone: "",
    email: "",
    narrative: "",
  });
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [shots, setShots] = useState<Shot[]>([]);
  const [dragging, setDragging] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Export & Lemon Squeezy unlock state
  const [unlocked, setUnlocked] = useState(false);
  const [busyAction, setBusyAction] = useState<"preview" | "checkout" | "clean" | "verify" | null>(
    null,
  );
  const [statusMsg, setStatusMsg] = useState<{ tone: "ok" | "error" | "info"; text: string } | null>(
    null,
  );
  const [showLicenseBox, setShowLicenseBox] = useState(false);
  const [licenseInput, setLicenseInput] = useState("");
  const verifiedTokenRef = useRef<string | null>(null);

  // Restore saved local draft on first mount (keeps work safe across refresh & checkout redirect)
  useEffect(() => {
    let active = true;
    void (async () => {
      const restored = await loadDraft();
      if (!active) return;
      if (restored) {
        setType(search.type ?? restored.draft.type);
        setBasics(restored.draft.basics);
        setSender(restored.draft.sender);
        setEvents(restored.draft.events);
        setShots(restored.shots);
        if (search.unlock) {
          setStep(4);
        } else if (restored.draft.step && (search.type || restored.draft.type)) {
          setStep(restored.draft.step);
        }
      } else if (search.type) {
        setType(search.type);
      }
      setHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, [search.type, search.unlock]);

  // Persist local draft fields whenever they change
  useEffect(() => {
    if (!hydrated) return;
    saveDraftFields({
      step,
      type,
      basics,
      sender,
      events,
      shotsMeta: shots.map(({ id, name, caption, date }) => ({ id, name, caption, date })),
    });
  }, [hydrated, step, type, basics, sender, events, shots]);

  // Auto-verify Lemon Squeezy unlock token when returning from checkout
  useEffect(() => {
    const token = search.unlock;
    if (!token || verifiedTokenRef.current === token) return;
    verifiedTokenRef.current = token;
    setStep(4);
    setBusyAction("verify");
    setStatusMsg({ tone: "info", text: "Confirming your payment…" });

    void (async () => {
      const res = await verifyUnlockToken({ data: { token } });
      setBusyAction(null);
      if (res.unlocked) {
        setUnlocked(true);
        setStatusMsg({
          tone: "ok",
          text: "Payment confirmed. Your clean, unwatermarked PDF is unlocked and ready to download.",
        });
      } else {
        setShowLicenseBox(true);
        setStatusMsg({
          tone: "error",
          text: res.message ?? "Could not confirm payment automatically.",
        });
      }
    })();
  }, [search.unlock]);

  const selectedType = DISPUTE_TYPES.find((t) => t.id === type) ?? null;
  const basis = legalBasis(basics.rail);

  const missing = useMemo(() => {
    const list = missingFields(basics, sender, events);
    if (!type) list.unshift("a dispute type");
    return list;
  }, [basics, sender, events, type]);

  const setBasic = (patch: Partial<CaseBasics>) => setBasics((b) => ({ ...b, ...patch }));

  const addEvent = (text: string, date?: string) =>
    setEvents((prev) => [
      ...prev,
      { id: uid(), text, date: date ?? todayISO(), exhibit: "" },
    ]);

  const updateEvent = (id: string, patch: Partial<TimelineEvent>) =>
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const addFiles = useCallback((files: File[] | FileList) => {
    const images = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (!images.length) return;
    const prepared = images.map((file, i) => {
      const id = uid();
      void saveExhibitBlob(id, file);
      return {
        id,
        url: URL.createObjectURL(file),
        name: file.name || "Pasted screenshot",
        caption: defaultCaption(file.name || "", i),
        date: todayISO(),
      };
    });
    setShots((prev) => [
      ...prev,
      ...prepared.map((item, i) => ({
        ...item,
        caption: defaultCaption(item.name, prev.length + i),
      })),
    ]);
  }, []);

  useEffect(() => {
    if (step !== 3) return;
    const onPaste = (event: ClipboardEvent) => {
      const files = Array.from(event.clipboardData?.files ?? []);
      if (files.length) {
        event.preventDefault();
        addFiles(files);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [step, addFiles]);

  const moveShot = (from: number, to: number) => {
    if (to < 0 || to >= shots.length || from === to) return;
    setShots((prev) => {
      const next = prev.slice();
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const removeShot = (id: string) => {
    void deleteExhibitBlob(id);
    setShots((prev) => prev.filter((s) => s.id !== id));
  };

  const handleClearDraft = async () => {
    await clearAllDraftData();
    setStep(1);
    setType(null);
    setBasics({
      merchant: "",
      amount: "",
      txnDate: "",
      bank: "",
      last4: "",
      reference: "",
      rail: "credit",
    });
    setSender({ name: "", address: "", phone: "", email: "", narrative: "" });
    setEvents([]);
    setShots([]);
    setUnlocked(false);
    setStatusMsg(null);
  };

  const handleDownloadPdf = async (watermarked: boolean) => {
    setBusyAction(watermarked ? "preview" : "clean");
    setStatusMsg(null);
    try {
      const { bytes, fileName, pageCount } = await generatePacketPdf({
        type,
        basics,
        sender,
        events,
        shots,
        watermarked,
      });
      triggerPdfDownload(bytes, fileName);
      const mb = (bytes.byteLength / (1024 * 1024)).toFixed(2);
      setStatusMsg({
        tone: "ok",
        text: `Downloaded ${fileName} (${pageCount} pages, ${mb} MB).`,
      });
    } catch {
      setStatusMsg({
        tone: "error",
        text: "Could not build PDF in this browser. Try removing any corrupted screenshot and retry.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleStartCheckout = async () => {
    if (unlocked) {
      await handleDownloadPdf(false);
      return;
    }
    setBusyAction("checkout");
    setStatusMsg(null);
    try {
      const res = await createLemonCheckout({
        data: { origin: window.location.origin },
      });
      if (res.ok) {
        window.location.assign(res.url);
      } else {
        setStatusMsg({ tone: "info", text: res.error });
        setBusyAction(null);
      }
    } catch {
      setStatusMsg({
        tone: "error",
        text: "Could not reach checkout right now. Please try again.",
      });
      setBusyAction(null);
    }
  };

  const handleVerifyLicense = async () => {
    setBusyAction("verify");
    setStatusMsg(null);
    try {
      const res = await verifyLicenseKey({ data: { licenseKey: licenseInput } });
      if (res.unlocked) {
        setUnlocked(true);
        setShowLicenseBox(false);
        setStatusMsg({
          tone: "ok",
          text: "License verified. Your clean, unwatermarked PDF is unlocked.",
        });
      } else {
        setStatusMsg({
          tone: "error",
          text: res.message ?? "Invalid license key.",
        });
      }
    } catch {
      setStatusMsg({ tone: "error", text: "Could not verify license key right now." });
    } finally {
      setBusyAction(null);
    }
  };

  const canContinue = step === 1 ? type !== null : true;

  return (
    <div className="min-h-dvh bg-[#fbfaf8] text-[#16181d]">
      <header className="sticky top-0 z-20 border-b border-[#e6e2da] bg-[#fbfaf8]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-6 py-4">
          <Link to="/" className="flex items-baseline gap-1 text-lg font-semibold tracking-tight">
            DisputePack<span className="text-[#b4522a]">.</span>
          </Link>
          <nav aria-label="Progress" className="flex flex-wrap items-center gap-1.5 text-xs">
            {STEPS.map((s) => {
              const active = step === s.n;
              const reachable = s.n === 1 || type !== null;
              return (
                <button
                  key={s.n}
                  type="button"
                  disabled={!reachable}
                  onClick={() => setStep(s.n)}
                  className={`rounded-full border px-3 py-1.5 font-medium transition ${
                    active
                      ? "border-[#16181d] bg-[#16181d] text-white"
                      : reachable
                        ? "border-[#e0dcd4] bg-white text-[#54565c] hover:border-[#c9c2b5]"
                        : "border-transparent bg-transparent text-[#b8b4ac]"
                  }`}
                >
                  <span className="mr-1.5 opacity-60">{s.n}</span>
                  {s.label}
                </button>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-xs text-[#8b8880] sm:block">Nothing leaves this tab</span>
            <button
              type="button"
              onClick={() => void handleClearDraft()}
              className="rounded-full border border-[#e0dcd4] bg-white px-3 py-1.5 text-xs font-medium text-[#6b6a66] transition hover:border-[#b4522a] hover:text-[#b4522a]"
              title="Erase all locally saved fields and screenshots from this browser"
            >
              Clear data
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="rounded-full bg-[#b4522a] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#9c4522]"
            >
              Preview packet
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {step === 1 && (
          <section className="space-y-8">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">What kind of dispute is this?</h1>
              <p className="mt-2 max-w-xl text-[#54565c]">
                This sets the statute your letter cites and the quick-add events you'll get next.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {DISPUTE_TYPES.map((t) => {
                const active = type === t.id;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => setType(t.id)}
                      aria-pressed={active}
                      className={`flex h-full w-full items-start justify-between gap-4 rounded-xl border p-5 text-left transition ${
                        active
                          ? "border-[#b4522a] bg-white ring-2 ring-[#b4522a]/15"
                          : "border-[#e6e2da] bg-white hover:border-[#c9c2b5]"
                      }`}
                    >
                      <span>
                        <span className="block font-medium">{t.label}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-[#6b6a66]">
                          {t.blurb}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className={`mt-0.5 shrink-0 text-sm ${active ? "text-[#b4522a]" : "text-[#c9c2b5]"}`}
                      >
                        {active ? "✓" : "→"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="rounded-xl border border-[#e6e2da] bg-white p-6">
              <h2 className="text-lg font-medium">The charge</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Merchant">
                  <input
                    className={inputCls}
                    value={basics.merchant}
                    onChange={(e) => setBasic({ merchant: e.target.value })}
                    placeholder="e.g. Northline Outdoor"
                  />
                </Field>
                <Field label="Amount charged">
                  <input
                    className={inputCls}
                    value={basics.amount}
                    onChange={(e) => setBasic({ amount: e.target.value })}
                    placeholder="249.00"
                    inputMode="decimal"
                  />
                </Field>
                <Field label="Transaction date">
                  <input
                    type="date"
                    className={inputCls}
                    value={basics.txnDate}
                    onChange={(e) => setBasic({ txnDate: e.target.value })}
                  />
                </Field>
                <Field label="Bank / card issuer">
                  <input
                    className={inputCls}
                    value={basics.bank}
                    onChange={(e) => setBasic({ bank: e.target.value })}
                    placeholder="e.g. Chase"
                  />
                </Field>
                <Field label="Account last 4">
                  <input
                    className={inputCls}
                    value={basics.last4}
                    maxLength={4}
                    onChange={(e) => setBasic({ last4: e.target.value.replace(/\D/g, "") })}
                    placeholder="4821"
                    inputMode="numeric"
                  />
                </Field>
                <Field label="Reference / case number" hint="Optional — if the bank or merchant gave you one">
                  <input
                    className={inputCls}
                    value={basics.reference}
                    onChange={(e) => setBasic({ reference: e.target.value })}
                    placeholder="Optional"
                  />
                </Field>
              </div>

              <div className="mt-5">
                <span className={labelCls}>How you paid</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {RAILS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setBasic({ rail: r.id as Rail })}
                      aria-pressed={basics.rail === r.id}
                      className={`rounded-full border px-3 py-1.5 text-sm transition ${
                        basics.rail === r.id
                          ? "border-[#16181d] bg-[#16181d] text-white"
                          : "border-[#e0dcd4] bg-white text-[#54565c] hover:border-[#c9c2b5]"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm text-[#6b6a66]">
                  Your letter will cite <span className="font-medium text-[#16181d]">{basis.short}</span>
                  .
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                disabled={!canContinue}
                onClick={() => setStep(2)}
                className="rounded-full bg-[#16181d] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#2c3038] disabled:cursor-not-allowed disabled:bg-[#d8d4cc] disabled:text-[#8b8880]"
              >
                Continue to timeline
              </button>
              {!canContinue && <p className="text-sm text-[#8b8880]">Pick a dispute type first.</p>}
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="space-y-8">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Build your timeline</h1>
              <p className="mt-2 max-w-xl text-[#54565c]">
                Tap a chip to add it with today's date. Every row is editable — fix dates, reword,
                delete what doesn't apply.
              </p>
            </div>

            <div className="rounded-xl border border-[#e6e2da] bg-white p-6">
              <span className={labelCls}>Quick add</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {(selectedType?.chips ?? []).map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => addEvent(chip)}
                    className="rounded-full border border-[#e0dcd4] bg-[#fbfaf8] px-3 py-1.5 text-sm text-[#3c3f45] transition hover:border-[#b4522a] hover:text-[#b4522a]"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#e6e2da] bg-white">
              <div className="flex items-center justify-between border-b border-[#f0ece4] px-6 py-4">
                <h2 className="text-lg font-medium">
                  Events <span className="text-sm text-[#8b8880]">({events.length})</span>
                </h2>
                <button
                  type="button"
                  onClick={() => addEvent("")}
                  className="rounded-full border border-[#e0dcd4] px-3 py-1.5 text-sm text-[#54565c] transition hover:border-[#c9c2b5]"
                >
                  + Blank row
                </button>
              </div>

              {events.length === 0 ? (
                <p className="px-6 py-10 text-center text-sm text-[#8b8880]">
                  No events yet. Tap a chip above to start — most packets need four to six.
                </p>
              ) : (
                <ul className="divide-y divide-[#f0ece4]">
                  {events.map((event, i) => (
                    <li key={event.id} className="grid gap-3 px-6 py-4 sm:grid-cols-[150px_1fr_130px_40px]">
                      <input
                        type="date"
                        aria-label={`Date for event ${i + 1}`}
                        className={inputCls}
                        value={event.date}
                        onChange={(e) => updateEvent(event.id, { date: e.target.value })}
                      />
                      <input
                        aria-label={`Description for event ${i + 1}`}
                        className={inputCls}
                        value={event.text}
                        onChange={(e) => updateEvent(event.id, { text: e.target.value })}
                        placeholder="What happened"
                      />
                      <select
                        aria-label={`Evidence for event ${i + 1}`}
                        className={inputCls}
                        value={event.exhibit}
                        onChange={(e) => updateEvent(event.id, { exhibit: e.target.value })}
                      >
                        <option value="">No exhibit</option>
                        {shots.map((s, si) => (
                          <option key={s.id} value={exhibitLetter(si)}>
                            Exhibit {exhibitLetter(si)}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => setEvents((prev) => prev.filter((e) => e.id !== event.id))}
                        aria-label={`Remove event ${i + 1}`}
                        className="justify-self-end rounded-lg px-2 py-2 text-[#8b8880] transition hover:bg-[#fbf3ee] hover:text-[#b4522a]"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-full border border-[#e0dcd4] bg-white px-5 py-3 text-sm font-medium text-[#54565c] transition hover:border-[#c9c2b5]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="rounded-full bg-[#16181d] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#2c3038]"
              >
                Continue to screenshots
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="space-y-8">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Drop in your screenshots</h1>
              <p className="mt-2 max-w-xl text-[#54565c]">
                Receipts, order confirmations, support chats. Each one becomes a numbered exhibit, in
                the order you arrange them.
              </p>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
              }}
              className={`rounded-xl border-2 border-dashed p-10 text-center transition ${
                dragging ? "border-[#b4522a] bg-[#fbf3ee]" : "border-[#ddd8ce] bg-white"
              }`}
            >
              <p className="font-medium">Drag screenshots here</p>
              <p className="mt-1 text-sm text-[#6b6a66]">
                or paste with ⌘V / Ctrl+V, or{" "}
                <label className="cursor-pointer text-[#b4522a] underline underline-offset-4">
                  choose files
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="sr-only"
                    onChange={(e) => {
                      if (e.target.files) addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
              </p>
              <p className="mt-3 text-xs text-[#a5a29b]">
                Images stay in this browser tab. Nothing is uploaded.
              </p>
            </div>

            {shots.length > 0 && (
              <div className="rounded-xl border border-[#e6e2da] bg-white p-6">
                <h2 className="text-lg font-medium">
                  Exhibits <span className="text-sm text-[#8b8880]">({shots.length})</span>
                </h2>
                <ul className="mt-4 space-y-3">
                  {shots.map((shot, i) => (
                    <li
                      key={shot.id}
                      draggable
                      onDragStart={() => setDragIndex(i)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (dragIndex !== null) moveShot(dragIndex, i);
                        setDragIndex(null);
                      }}
                      className="flex flex-col gap-4 rounded-lg border border-[#f0ece4] bg-[#fbfaf8] p-3 sm:flex-row"
                    >
                      <div className="flex shrink-0 items-start gap-2">
                        <span className="mt-1 cursor-grab rounded bg-[#16181d] px-2 py-1 font-mono text-xs font-semibold text-white">
                          {exhibitLetter(i)}
                        </span>
                        <img
                          src={shot.url}
                          alt={shot.caption}
                          className="h-24 w-32 rounded border border-[#e6e2da] bg-white object-contain"
                        />
                      </div>
                      <div className="grid flex-1 gap-3 sm:grid-cols-[1fr_150px]">
                        <Field label={`Exhibit ${exhibitLetter(i)} caption`}>
                          <input
                            className={inputCls}
                            value={shot.caption}
                            onChange={(e) =>
                              setShots((prev) =>
                                prev.map((s) =>
                                  s.id === shot.id ? { ...s, caption: e.target.value } : s,
                                ),
                              )
                            }
                            placeholder="What this screenshot shows"
                          />
                        </Field>
                        <Field label="Date">
                          <input
                            type="date"
                            className={inputCls}
                            value={shot.date}
                            onChange={(e) =>
                              setShots((prev) =>
                                prev.map((s) =>
                                  s.id === shot.id ? { ...s, date: e.target.value } : s,
                                ),
                              )
                            }
                          />
                        </Field>
                        <div className="flex items-end gap-2 sm:col-span-2">
                          <button
                            type="button"
                            onClick={() => moveShot(i, i - 1)}
                            disabled={i === 0}
                            aria-label={`Move exhibit ${exhibitLetter(i)} earlier`}
                            className="rounded-lg border border-[#e0dcd4] bg-white px-2.5 py-1.5 text-sm text-[#54565c] transition hover:border-[#c9c2b5] disabled:opacity-40"
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            onClick={() => moveShot(i, i + 1)}
                            disabled={i === shots.length - 1}
                            aria-label={`Move exhibit ${exhibitLetter(i)} later`}
                            className="rounded-lg border border-[#e0dcd4] bg-white px-2.5 py-1.5 text-sm text-[#54565c] transition hover:border-[#c9c2b5] disabled:opacity-40"
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            onClick={() => removeShot(shot.id)}
                            className="ml-auto rounded-lg px-2.5 py-1.5 text-sm text-[#8b8880] transition hover:bg-[#fbf3ee] hover:text-[#b4522a]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl border border-[#e6e2da] bg-white p-6">
              <h2 className="text-lg font-medium">Your details</h2>
              <p className="mt-1 text-sm text-[#6b6a66]">This goes on the cover letter the bank reads first.</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Full name">
                  <input
                    className={inputCls}
                    value={sender.name}
                    onChange={(e) => setSender((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Jordan Alvarez"
                  />
                </Field>
                <Field label="Phone">
                  <input
                    className={inputCls}
                    value={sender.phone}
                    onChange={(e) => setSender((s) => ({ ...s, phone: e.target.value }))}
                    placeholder="(555) 010-2288"
                  />
                </Field>
                <Field label="Mailing address">
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={sender.address}
                    onChange={(e) => setSender((s) => ({ ...s, address: e.target.value }))}
                    placeholder={"114 Alder Street\nPortland, OR 97209"}
                  />
                </Field>
                <div className="space-y-4">
                  <Field label="Email">
                    <input
                      className={inputCls}
                      value={sender.email}
                      onChange={(e) => setSender((s) => ({ ...s, email: e.target.value }))}
                      placeholder="you@email.com"
                    />
                  </Field>
                  <Field label="Anything else the bank should know" hint="Optional — one or two sentences in your own words">
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={sender.narrative}
                      onChange={(e) => setSender((s) => ({ ...s, narrative: e.target.value }))}
                      placeholder="The seller promised a refund on the phone and then blocked my email."
                    />
                  </Field>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-full border border-[#e0dcd4] bg-white px-5 py-3 text-sm font-medium text-[#54565c] transition hover:border-[#c9c2b5]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="rounded-full bg-[#b4522a] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#9c4522]"
              >
                Build my packet preview
              </button>
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">Packet preview</h1>
                <p className="mt-2 max-w-xl text-[#54565c]">
                  Exactly what your bank will receive — cover letter, timeline, exhibits. The
                  watermark comes off only in the paid download.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="rounded-full border border-[#e0dcd4] bg-white px-5 py-2.5 text-sm font-medium text-[#54565c] transition hover:border-[#c9c2b5]"
              >
                Keep editing
              </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="overflow-x-auto rounded-xl border border-[#e6e2da] bg-[#efede8] p-4 sm:p-6">
                <div className="mx-auto w-fit">
                  <PacketPreview
                    type={type}
                    basics={basics}
                    sender={sender}
                    events={events}
                    shots={shots}
                    watermarked={!unlocked}
                  />
                </div>
              </div>

              <aside className="lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-xl border border-[#e6e2da] bg-white p-5">
                  <p className="text-xs font-medium tracking-wide text-[#6b6a66] uppercase">
                    Export
                  </p>
                  <p className="mt-2 text-sm break-all text-[#54565c]">
                    {packetFileName(sender, todayISO())}
                  </p>

                  <button
                    type="button"
                    disabled={missing.length > 0 || busyAction !== null}
                    onClick={() => void handleStartCheckout()}
                    className={`mt-4 w-full rounded-full px-4 py-3 text-sm font-medium transition ${
                      missing.length > 0 || busyAction !== null
                        ? "cursor-not-allowed bg-[#d8d4cc] text-[#6b6a66]"
                        : unlocked
                          ? "bg-[#16181d] text-white hover:bg-[#2c3038]"
                          : "bg-[#b4522a] text-white shadow-sm hover:bg-[#9c4522]"
                    }`}
                  >
                    {busyAction === "checkout"
                      ? "Opening checkout…"
                      : busyAction === "clean"
                        ? "Building clean PDF…"
                        : unlocked
                          ? "Download clean PDF (unlocked)"
                          : "Download clean PDF — $9"}
                  </button>

                  <button
                    type="button"
                    disabled={busyAction !== null}
                    onClick={() => void handleDownloadPdf(true)}
                    className="mt-2.5 w-full rounded-full border border-[#e0dcd4] bg-white px-4 py-2.5 text-sm font-medium text-[#3c3f45] transition hover:border-[#c9c2b5] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {busyAction === "preview"
                      ? "Building preview PDF…"
                      : "Download preview PDF (free)"}
                  </button>

                  {statusMsg && (
                    <p
                      className={`mt-3 rounded-lg px-3 py-2 text-xs leading-relaxed ${
                        statusMsg.tone === "ok"
                          ? "bg-[#eef6f0] text-[#1f5c32]"
                          : statusMsg.tone === "error"
                            ? "bg-[#fdf1ec] text-[#9c4522]"
                            : "bg-[#f6f3ee] text-[#54565c]"
                      }`}
                    >
                      {statusMsg.text}
                    </p>
                  )}

                  {missing.length > 0 ? (
                    <div className="mt-3 text-sm text-[#54565c]">
                      <p className="font-medium text-[#b4522a]">Still needed for clean export:</p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4">
                        {missing.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  ) : !unlocked ? (
                    <p className="mt-3 text-xs leading-relaxed text-[#6b6a66]">
                      Your draft and screenshots stay saved in this browser while you complete the
                      one-time $9 checkout.
                    </p>
                  ) : null}

                  {!unlocked && (
                    <div className="mt-4 border-t border-[#f0ece4] pt-3">
                      <button
                        type="button"
                        onClick={() => setShowLicenseBox((v) => !v)}
                        className="text-xs font-medium text-[#6b6a66] underline underline-offset-4 hover:text-[#16181d]"
                      >
                        Already paid? Enter receipt license key
                      </button>
                      {showLicenseBox && (
                        <div className="mt-2.5 space-y-2">
                          <input
                            className={inputCls}
                            value={licenseInput}
                            onChange={(e) => setLicenseInput(e.target.value)}
                            placeholder="Paste license key from receipt"
                          />
                          <button
                            type="button"
                            disabled={busyAction !== null || !licenseInput.trim()}
                            onClick={() => void handleVerifyLicense()}
                            className="w-full rounded-full bg-[#16181d] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#2c3038] disabled:opacity-40"
                          >
                            {busyAction === "verify" ? "Verifying…" : "Unlock clean PDF"}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-5 border-t border-[#f0ece4] pt-4 text-xs leading-relaxed text-[#8b8880]">
                    <p>
                      {events.filter((e) => e.text.trim()).length} timeline events · {shots.length}{" "}
                      exhibit{shots.length === 1 ? "" : "s"} · {money(basics.amount)}
                    </p>
                    <p className="mt-2">
                      {unlocked
                        ? "Clean PDF unlocked — no watermark, compressed to fit bank upload limits."
                        : "Free preview PDF includes a diagonal “PREVIEW — NOT FOR SUBMISSION” watermark."}
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
