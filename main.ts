// Entrypoint for the make.fun judged-artifact harness: writes the
// entry text (the one-sentence excuse in excuse.txt beside this file)
// to /output/entry.txt, where the gate and judge read it. The judged
// text is therefore byte-for-byte the sentence that was tested.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry = readFileSync(new URL("./excuse.txt", import.meta.url), "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
