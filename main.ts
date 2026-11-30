import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 80;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const FORTUNE_LINE =
  'When the map updates faster than the road, keep the pace of someone you love.';

const charCount = [...FORTUNE_LINE].length;
const byteCount = Buffer.byteLength(FORTUNE_LINE, 'utf8');
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  byteCount > MAX_CHARS ||
  FORTUNE_LINE.trim().length === 0 ||
  /[\r\n\x00-\x1f]/.test(FORTUNE_LINE) ||
  !FORTUNE_LINE.endsWith('.') ||
  /[.?!;]/.test(FORTUNE_LINE.slice(0, -1))
) {
  throw new RangeError(
    `Invalid single-sentence fortune (chars=${charCount}, bytes=${byteCount}, max=${MAX_CHARS})`
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, FORTUNE_LINE, { encoding: 'utf8', mode: 0o644 });
chmodSync(outPath, 0o644);
if (readFileSync(outPath, 'utf8') !== FORTUNE_LINE) {
  throw new Error('Output readback verification failed');
}
