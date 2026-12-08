// One Packet, One Genius Upgrade — make.fun entry
// Writes one vivid sentence (1-180 chars) naming the single best
// real-world upgrade for a packet of instant noodles.
import { mkdirSync, writeFileSync } from "node:fs";

// The upgrade: tahini + black vinegar turns the packet broth dan dan-style —
// nutty, tangy, silk-thick. One sentence, 1-180 chars, no egg/cheese/chili oil.
const ENTRY =
  "Whisk a spoonful of tahini and a splash of black vinegar into the broth, and the packet turns nutty, tangy and silk-thick like proper dan dan noodles.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
