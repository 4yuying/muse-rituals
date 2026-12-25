#!/usr/bin/env node
/**
 * event-claim — Atomic file-lock event deduplicator (zero dependencies).
 * Prevents multiple VM bot processes or cron runs from sending the same ritual/event twice.
 * Generalized from Cyrene-Agent's cloud-bot/src/event-claims.ts.
 */
import { closeSync, mkdirSync, openSync, readdirSync, statSync, unlinkSync } from "node:fs";
import os from "node:os";
import path from "node:path";

export class EventClaimStore {
  constructor(dataDirectory, namespace = "ritual-events") {
    this.directory = path.join(dataDirectory, namespace);
    mkdirSync(this.directory, { recursive: true });
  }

  /** Returns true on first claim, false if already claimed. */
  claim(eventId) {
    const safeId = String(eventId).replace(/[^a-zA-Z0-9_-]/g, "_");
    try {
      const fd = openSync(path.join(this.directory, safeId), "wx");
      closeSync(fd);
      return true;
    } catch (err) {
      if (err && err.code === "EEXIST") return false;
      throw err;
    }
  }

  prune(maxAgeMs = 24 * 60 * 60 * 1000) {
    const cutoff = Date.now() - maxAgeMs;
    for (const name of readdirSync(this.directory)) {
      const file = path.join(this.directory, name);
      try {
        if (statSync(file).mtimeMs < cutoff) unlinkSync(file);
      } catch {
        // Another process may have already pruned this file.
      }
    }
  }
}

if (process.argv.includes("--demo")) {
  const dir = path.join(os.tmpdir(), `event-claim-demo-${process.pid}`);
  const store = new EventClaimStore(dir);
  const id = "2026-12-25_morning_ritual";
  console.log("1st claim:", store.claim(id)); // true
  console.log("2nd claim:", store.claim(id)); // false
  store.prune(0);
  console.log("After prune:", store.claim(id)); // true
  store.prune(0);
}
