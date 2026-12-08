// Quote the Launch: Most Engaging Post Wins.
//
// The entry itself is a post on X. This program does one small job: it
// hands the post's address, kept in POST.json beside this file, to the
// grader by copying that file into the harness output directory.
import { chmodSync, copyFileSync, mkdirSync, readFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const postFile = new URL("./POST.json", import.meta.url);

// Fail loudly on a malformed address file instead of handing the
// grader a copy of garbage.
const post = JSON.parse(readFileSync(postFile, "utf8")) as unknown;
if (typeof post !== "object" || post === null || typeof (post as { url?: unknown }).url !== "string") {
  throw new Error("POST.json must hold an object with a url string");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postFile, `${outDir}/POST.json`);
// The grader reads outputs as another user: leave the copy world-readable.
chmodSync(`${outDir}/POST.json`, 0o644);
