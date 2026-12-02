// Packed entry: the evaluator ships compressed in the file `p`
// beside this loader (brotli text mode, then base-92 text); it
// expects fs as `f` — hence the import name + direct eval.
import * as f from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';
let A = ''; // base-92 alphabet: printable ASCII except ' and \
for (let c = 33; c < 127; c++) { const ch = String.fromCharCode(c); if (ch !== "'" && ch !== '\\') A += ch; }
try {
  let v = 0n; // packed text = one base-92 integer, 0x01 sentinel prefixed
  for (const ch of f.readFileSync(new URL('./p', import.meta.url), 'utf8').trim()) v = v * 92n + BigInt(A.indexOf(ch));
  let hex = v.toString(16);
  if (hex.length % 2) hex = '0' + hex;
  eval(brotliDecompressSync(Buffer.from(hex, 'hex').subarray(1)).toString('utf8'));
} catch (err) { console.error(err.message); process.exit(1); }
