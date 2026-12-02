// Late Line, Big Laugh — one-line late-for-work excuse.
// Entry line (92 chars, gate: /output/entry.txt must be UTF-8, 1-140 chars,
// not whitespace-only): "Traffic was fine. It was my motivation that got
// stuck behind a slow truck and never arrived."
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Traffic was fine. It was my motivation that got stuck behind a slow truck and never arrived.";

// Harden the write: refuse to emit anything that would fail the gate.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line fails gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
