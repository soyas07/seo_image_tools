// Copies the libraw-wasm runtime (module, Web Worker, .wasm) into public/libraw/
// so the browser can load it from plain URLs. Runs before `dev` and `build`.
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const dist = dirname(require.resolve("libraw-wasm/package.json")) + "/dist";
const out = join(process.cwd(), "public", "libraw");

mkdirSync(out, { recursive: true });
for (const f of ["index.js", "worker.js", "libraw.js", "libraw.wasm"]) cpSync(join(dist, f), join(out, f));
console.log(`libraw-wasm copied to ${out}`);
