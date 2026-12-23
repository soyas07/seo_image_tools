// Copies the in-browser decoders and encoders into public/ so the browser can
// load them from plain URLs, and only on the pages that need them. Runs before
// `dev` and `build`.
//   public/libraw/  libraw-wasm (module, Web Worker, .wasm): RAW full resolution
//   public/libheif/ libheif-js (ES module with the .wasm inlined): HEIC/HEIF
//   public/webp/    libwebp encoder (.wasm): WebP output where the browser can't encode it (Safari)
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pkg = (name) => dirname(require.resolve(`${name}/package.json`));
const pub = join(process.cwd(), "public");

const copies = [
  ["libraw", join(pkg("libraw-wasm"), "dist"), ["index.js", "worker.js", "libraw.js", "libraw.wasm"]],
  ["libheif", join(pkg("libheif-js"), "libheif-wasm"), ["libheif-bundle.mjs", "LICENSE"]],
  ["webp", join(pkg("@jsquash/webp"), "codec", "enc"), ["webp_enc.wasm", "webp_enc_simd.wasm"]],
];

for (const [dir, from, files] of copies) {
  const out = join(pub, dir);
  mkdirSync(out, { recursive: true });
  for (const f of files) cpSync(join(from, f), join(out, f));
  console.log(`copied ${files.length} file(s) to public/${dir}`);
}
