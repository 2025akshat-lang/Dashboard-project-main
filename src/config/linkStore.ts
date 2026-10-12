// Generic "link item" store — used by Simulations and Art & Craft.
// Admin can add / edit / delete / rename sections. Data lives in localStorage
// (same limitation as Practicals: visible only in this browser — README B1).
//
// Seeds (items written in code) can be edited and deleted too:
//  - editing a seed stores an override
//  - deleting a seed stores a tombstone (null) so it does NOT come back (B2 fixed here)

export interface LinkItem {
  id: string;
  title: string;
  url: string;        // full https URL of the page (GitHub Pages etc.)
  category: string;   // the "section" / sub-section, e.g. "Chemistry"
  subtitle: string;   // small text on the card
  badge: string;      // small coloured tag on the card (can be empty)
  icon: string;
  accent: string;
  thumbKey?: string;  // only seeds that have a hand-drawn SVG thumbnail
  createdAt: string;
}

export type NewLinkItem = Omit<LinkItem, "id" | "createdAt" | "thumbKey">;

interface Saved {
  over: Record<string, Partial<LinkItem> | null>;
  custom: LinkItem[];
}

export const ACCENT_OPTIONS = ["#06b6d4", "#10b981", "#a78bfa", "#f59e0b", "#f97316", "#ec4899", "#f472b6", "#3b82f6", "#ef4444", "#84cc16", "#8b5cf6"];
export const ICON_OPTIONS = ["⌬", "🧪", "⚗️", "🔬", "🌍", "🌡️", "🧲", "💡", "🔭", "⚙️", "🧬", "📐", "🎨", "✂️", "🖌️", "🧵", "🏺", "🪔"];

/** "Physics / Geography" -> "Physics" (name shown on the filter pill) */
export const pillOf = (c: string) => c.split(" /")[0].trim();
/** "Physics / Geography" -> ["Physics","Geography"] */
export const categoryList = (c: string) => c.split("/").map(x => x.trim()).filter(Boolean);

/**
 * Accepts a full https URL or just a file name (then `base` is prepended).
 * Returns "" when the input is not a valid http(s) URL.
 */
export function normalizeUrl(input: string, base: string): string {
  const raw = input.trim();
  if (!raw) return "";
  let full = raw;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(raw)) {
    full = base.replace(/\/+$/, "") + "/" + raw.replace(/^\/+/, "");
  } else if (!/^https?:\/\//i.test(raw)) {
    return ""; // blocks javascript:, data:, file: …
  }
  try { return new URL(full).href; } catch { return ""; }
}

export function createLinkStore(key: string, seeds: LinkItem[]) {
  const isSeed = (id: string) => seeds.some(s => s.id === id);

  function read(): Saved {
    try {
      const s = JSON.parse(localStorage.getItem(key) || "null");
      if (s && typeof s === "object" && s.over && typeof s.over === "object" && Array.isArray(s.custom)) return s as Saved;
    } catch { /* empty */ }
    return { over: {}, custom: [] };
  }

  function write(s: Saved) {
    try { localStorage.setItem(key, JSON.stringify(s)); }
    catch { alert("Could not save (browser storage is full or blocked)."); }
  }

  function build(s: Saved): LinkItem[] {
    const out: LinkItem[] = [];
    for (const seed of seeds) {
      const o = s.over[seed.id];
      if (o === null) continue; // deleted seed
      out.push({ ...seed, ...(o || {}) });
    }
    return out.concat(s.custom);
  }

  function applyChange(s: Saved, id: string, changes: Partial<LinkItem>) {
    if (isSeed(id)) {
      if (s.over[id] === null) return;
      s.over[id] = { ...(s.over[id] || {}), ...changes };
    } else {
      s.custom = s.custom.map(c => (c.id === id ? { ...c, ...changes } : c));
    }
  }

  return {
    get(): LinkItem[] { return build(read()); },

    add(item: NewLinkItem): LinkItem[] {
      const s = read();
      s.custom.push({
        ...item,
        id: "c-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        createdAt: new Date().toISOString().slice(0, 10),
      });
      write(s);
      return build(s);
    },

    update(id: string, changes: Partial<NewLinkItem>): LinkItem[] {
      const s = read();
      applyChange(s, id, changes);
      write(s);
      return build(s);
    },

    remove(id: string): LinkItem[] {
      const s = read();
      if (isSeed(id)) s.over[id] = null;
      else s.custom = s.custom.filter(c => c.id !== id);
      write(s);
      return build(s);
    },

    /** Rename a section: every item whose pill name === oldName gets newName. */
    renameCategory(oldName: string, newName: string): LinkItem[] {
      const s = read();
      for (const it of build(s)) {
        if (pillOf(it.category) === oldName) applyChange(s, it.id, { category: newName });
      }
      write(s);
      return build(s);
    },
  };
}
