import fs from "node:fs";
import path from "node:path";
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_COMMITMENTS,
  INITIAL_DECISIONS,
} from "./bndip-data";
import type { AuditEntry, CommitmentItem, DecisionAction } from "./types";

interface StoreState {
  commitments: CommitmentItem[];
  decisions: DecisionAction[];
  auditLogs: AuditEntry[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "bndip-store.json");

let memoryFallback: StoreState | null = null;

function createInitialState(): StoreState {
  return {
    commitments: structuredClone(INITIAL_COMMITMENTS),
    decisions: structuredClone(INITIAL_DECISIONS),
    auditLogs: structuredClone(INITIAL_AUDIT_LOGS),
  };
}

export function readStore(): StoreState {
  if (memoryFallback) return memoryFallback;

  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf-8");
      const parsed = JSON.parse(raw) as StoreState;
      memoryFallback = parsed;
      return parsed;
    }
  } catch {
    // Fallback to initial state if file read fails
  }

  const initial = createInitialState();
  writeStore(initial);
  return initial;
}

export function writeStore(state: StoreState): StoreState {
  memoryFallback = state;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(state, null, 2), "utf-8");
  } catch {
    // In read-only cloud environments (e.g. serverless), keep in-memory state cleanly
  }
  return state;
}

export function resetStore(): StoreState {
  const fresh = createInitialState();
  return writeStore(fresh);
}
