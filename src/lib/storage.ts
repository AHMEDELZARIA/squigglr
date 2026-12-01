// M23 Storage. The only file that touches localStorage. Every other module
// saves and reads through these functions, so moving to a hosted database
// (Supabase, in the Development Plan) changes only this file.

export type Kind = "learner" | "settings" | "options" | "lessonRecord" | "attempt" | "active";

interface Item<T> {
  id: string;
  owner: string | null; // the learner the item belongs to, or null
  value: T;
}

/**
 * Where the text is kept, by key. Like a Java interface with two
 * implementations: the browser's localStorage, and memory. A hosted database
 * would be a third object of the same interface.
 */
interface KeyValueStore {
  /** The text saved under a key, or null if there is none. */
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
  /** Every key saved. */
  keys(): string[];
}

/** The browser's own storage, which stays after the page is closed. */
const browserStore: KeyValueStore = {
  get(key: string): string | null {
    return localStorage.getItem(key);
  },
  set(key: string, value: string): void {
    localStorage.setItem(key, value);
  },
  remove(key: string): void {
    localStorage.removeItem(key);
  },
  keys(): string[] {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key !== null) keys.push(key);
    }
    return keys;
  },
};

const memory = new Map<string, string>();

/** Storage in memory, for the server and the unit tests, where there is no localStorage. */
const memoryStore: KeyValueStore = {
  get(key: string): string | null {
    const value = memory.get(key);
    if (value === undefined) return null;
    return value;
  },
  set(key: string, value: string): void {
    memory.set(key, value);
  },
  remove(key: string): void {
    memory.delete(key);
  },
  keys(): string[] {
    return Array.from(memory.keys());
  },
};

/** The store in use: the browser's when there is one, memory otherwise. Chosen on each call, since the server has none. */
function store(): KeyValueStore {
  if (typeof localStorage === "undefined") return memoryStore;
  return browserStore;
}

// v2: "difficulty" was renamed "drawing problem" (and difficultyStreak became failStreak),
// so data saved by v1 is no longer read. The POC keeps nothing that matters.
const PREFIX = "squigglr:v2";

function key(kind: Kind, id: string): string {
  return `${PREFIX}:${kind}:${id}`;
}

export function get<T>(kind: Kind, id: string): T | null {
  const raw = store().get(key(kind, id));
  if (raw === null) return null;
  const item = JSON.parse(raw) as Item<T>;
  return item.value;
}

/**
 * Saves an item, creating or replacing it. A saved attempt is never replaced
 * (FR-REC-009): saving the same attempt again changes nothing, and saving a
 * different one under the same id is refused.
 */
export function put<T>(kind: Kind, id: string, value: T, owner: string | null = null): void {
  const item: Item<T> = { id: id, owner: owner, value: value };
  const next = JSON.stringify(item);
  if (kind === "attempt") {
    const existing = store().get(key(kind, id));
    if (existing !== null) {
      if (existing === next) return;
      throw new Error("unchangeable");
    }
  }
  store().set(key(kind, id), next);
}

/** Every item of a kind, or only those of one learner when an owner is given. */
export function list<T>(kind: Kind, owner: string | null = null): T[] {
  const start = `${PREFIX}:${kind}:`;
  const found: T[] = [];
  for (const k of store().keys()) {
    if (!k.startsWith(start)) continue;
    const raw = store().get(k);
    if (raw === null) continue;
    const item = JSON.parse(raw) as Item<T>;
    if (owner === null || item.owner === owner) found.push(item.value);
  }
  return found;
}

export function remove(kind: Kind, id: string): void {
  store().remove(key(kind, id));
}

export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
