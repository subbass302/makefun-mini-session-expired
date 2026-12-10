// Entry for "Your Session Has Expired: The One-Line Version That Hurts" (make.fun).
// Writes one line (at most 199 characters) to /output/entry.txt: the expired-session
// notice rewritten so the rescue code expires in solidarity with the session.
import { mkdirSync, writeFileSync } from "node:fs";

const EXPIRED_SESSION_LINE = `Session expired: your unsaved work is gone, so log in again with the code we just sent — which, in solidarity, has also expired.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXPIRED_SESSION_LINE, "utf8");
