// The Funniest Honest Appliance Error — an error message that
// tells the truth. make.fun entry for
// u-xvader-the-funniest-honest-appliance-error-adec4450.
// Writes the error, one line, to /output/entry.txt.
//
// The error is funny because it is honest in the way real
// errors never are: ERROR 404, clean clothes not found. The
// washing machine is full of water, one sock, and regret —
// and it asks not to be shaken, because it is fragile and
// damp. The machine confesses instead of beeping.

import * as fs from "node:fs";

const error =
  "ERROR 404: Clean clothes not found. The washing machine is full of water, one sock, and regret. Do not shake me. I am fragile and damp.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`error must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("error must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(error);
console.log(`wrote /output/entry.txt (${error.length} characters)`);
console.log(error);
