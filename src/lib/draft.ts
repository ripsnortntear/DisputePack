// Local-only draft persistence using IndexedDB (for screenshots) + localStorage (for form fields).
// Ensures a user's packet survives page refreshes and Lemon Squeezy checkout redirects
// without ever uploading a single byte of private data to a server.

import type { CaseBasics, DisputeTypeId, Sender, Shot, TimelineEvent } from "~/lib/packet";

const DRAFT_KEY = "disputepack_draft_v1";
const DB_NAME = "disputepack_local_v1";
const STORE_NAME = "exhibits";

export type SavedDraft = {
  step: 1 | 2 | 3 | 4;
  type: DisputeTypeId | null;
  basics: CaseBasics;
  sender: Sender;
  events: TimelineEvent[];
  shotsMeta: { id: string; name: string; caption: string; date: string }[];
  updatedAt: number;
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveExhibitBlob(id: string, blob: Blob): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(blob, id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Non-fatal: app still works in memory if IndexedDB is blocked in private mode
  }
}

export async function deleteExhibitBlob(id: string): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // ignore
  }
}

async function getExhibitBlob(id: string): Promise<Blob | null> {
  if (typeof indexedDB === "undefined") return null;
  try {
    const db = await openDb();
    const blob = await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return blob;
  } catch {
    return null;
  }
}

export function saveDraftFields(draft: Omit<SavedDraft, "updatedAt">): void {
  if (typeof localStorage === "undefined") return;
  try {
    const payload: SavedDraft = { ...draft, updatedAt: Date.now() };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

export async function loadDraft(): Promise<{
  draft: SavedDraft;
  shots: Shot[];
} | null> {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const draft = JSON.parse(raw) as SavedDraft;
    if (!draft || typeof draft !== "object") return null;

    const shots: Shot[] = [];
    for (const meta of draft.shotsMeta ?? []) {
      const blob = await getExhibitBlob(meta.id);
      if (blob) {
        shots.push({
          id: meta.id,
          url: URL.createObjectURL(blob),
          name: meta.name,
          caption: meta.caption,
          date: meta.date,
        });
      }
    }
    return { draft, shots };
  } catch {
    return null;
  }
}

export async function clearAllDraftData(): Promise<void> {
  if (typeof localStorage !== "undefined") {
    localStorage.removeItem(DRAFT_KEY);
  }
  if (typeof indexedDB !== "undefined") {
    try {
      const db = await openDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // ignore
    }
  }
}
