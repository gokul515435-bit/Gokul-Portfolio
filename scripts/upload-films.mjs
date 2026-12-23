// Uploads every public/media/<slug>/full.mp4 to Vercel Blob at films/<slug>/full.mp4
// and prints the VITE_FILM_BASE value to set on Vercel.
//
//   BLOB_READ_WRITE_TOKEN=... node scripts/upload-films.mjs
// (or put the token in .env.local — `npx vercel env pull .env.local` does that)
import { list, createMultipartUpload, uploadPart, completeMultipartUpload } from '@vercel/blob';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.VERCEL_BLOB_RETRIES ??= '0'; // retries are handled per chunk below

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
for (const f of ['.env.local', '.env.development.local', '.env']) {
  const p = join(root, f);
  if (!existsSync(p)) continue;
  for (const line of readFileSync(p, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) throw new Error('Set BLOB_READ_WRITE_TOKEN (npx vercel env pull .env.local)');

const media = join(root, 'public', 'media');
const films = readdirSync(media).filter((d) => existsSync(join(media, d, 'full.mp4')));
const existing = new Map();
for await (const page of (async function* () {
  let cursor;
  do {
    const r = await list({ prefix: 'films/', cursor, token });
    yield r.blobs;
    cursor = r.cursor;
  } while (cursor);
})()) for (const b of page) existing.set(b.pathname, b.size);

// Send a film in 8 MB chunks, three at a time. A dropped connection only resends that chunk.
const PART = 8 * 1024 * 1024;
async function upload(pathname, data) {
  const options = {
    access: 'public',
    token,
    contentType: 'video/mp4',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60 * 60 * 24 * 365,
  };
  const { key, uploadId } = await createMultipartUpload(pathname, options);
  const count = Math.max(1, Math.ceil(data.length / PART));
  const parts = new Array(count);
  let next = 0;
  const worker = async () => {
    while (next < count) {
      const i = next++;
      const chunk = data.subarray(i * PART, (i + 1) * PART);
      for (let attempt = 1; ; attempt++) {
        try {
          parts[i] = await uploadPart(pathname, chunk, {
            ...options, key, uploadId, partNumber: i + 1, abortSignal: AbortSignal.timeout(60_000),
          });
          break;
        } catch (e) {
          if (attempt === 5) throw e;
          console.log(`  retrying part ${i + 1}/${count} (${e.message})`);
        }
      }
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  return completeMultipartUpload(pathname, parts, { ...options, key, uploadId });
}

let base = '';
for (const slug of films) {
  const file = join(media, slug, 'full.mp4');
  const pathname = `films/${slug}/full.mp4`;
  const size = statSync(file).size;
  if (existing.get(pathname) === size) {
    console.log(`= ${pathname} already uploaded`);
    continue;
  }
  const { url } = await upload(pathname, readFileSync(file));
  base = url.slice(0, url.indexOf('/films/') + '/films'.length);
  console.log(`✓ ${pathname}  ${(size / 1048576).toFixed(1)} MB`);
}
if (!base) {
  const { blobs } = await list({ prefix: 'films/', limit: 1, token });
  if (blobs[0]) base = blobs[0].url.slice(0, blobs[0].url.indexOf('/films/') + '/films'.length);
}
console.log(`\nVITE_FILM_BASE=${base}`);
