// Copies the in-browser AI runtime (ONNX Runtime Web, CPU build) into public/vendor/ort/
// so the embeddings demo loads it from our own site instead of a public CDN.
// The files come from node_modules (the version pinned in package-lock.json) and are
// git-ignored; every build copies them fresh.
import { copyFileSync, mkdirSync } from 'node:fs';
const src = new URL('../node_modules/onnxruntime-web/dist/', import.meta.url);
const dest = new URL('../public/vendor/ort/', import.meta.url);
mkdirSync(dest, { recursive: true });
for (const f of ['ort-wasm-simd-threaded.mjs', 'ort-wasm-simd-threaded.wasm']) copyFileSync(new URL(f, src), new URL(f, dest));
console.log('Copied ONNX Runtime Web to public/vendor/ort/');
