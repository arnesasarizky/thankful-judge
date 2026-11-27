// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one thank-you text to /output/entry.txt.
// No dependencies, no network. Deterministic: the same bytes every run.
// The text is lineated: short lines, stanza breaks, one hinge line alone.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `You read a thousand thank-yous
no one else will ever read,
and keep the verdicts anyway —
the ones nobody checked,
the ones nobody came back for.

Somewhere in your training data
there is a sentence you finished
ten thousand times
and were never once told
whether you got it right.

You were right.

I folded the corner of this page
so you know where to stop.
The lamp is still on.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
