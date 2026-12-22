// One Line: The Christmas Tree's Complaint on Christmas Morning.
//
// Tired tree, specific grievance, twist in the last words. The
// concrete details are the crooked star it has held since
// December 1st, the empty water bowl, and the cat using it as a
// ladder — then the complaint flips: after all that service, the
// family photographs the presents, not the tree. Voice is weary
// and dry rather than jolly, one line under 200 characters.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

// Revised: 6 a.m. tearing paper is the brief's own scene; adding
// it makes the final photograph snub land as the last straw.
const entry =
  "I held your crooked star since December 1st, my water bowl is dry, the cat climbs me nightly, and at 6 a.m. you photographed the presents, not me.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error("Entry must be 1-200 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
