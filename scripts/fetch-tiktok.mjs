// Refreshes the homepage TikTok gallery: reads ETG's latest public videos from TikTok's embed page,
// saves their cover images into public/images/tiktok/ and writes src/data/tiktok.json.
// Runs before each build. If TikTok can't be reached, the last saved gallery is kept and the build carries on.
import { writeFile, readFile, mkdir, readdir, unlink } from 'node:fs/promises';

const HANDLE = 'embracethegrind.ipswich';
const MAX = 10;
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36';
const dataFile = new URL('../src/data/tiktok.json', import.meta.url);
const imgDir = new URL('../public/images/tiktok/', import.meta.url);

// Only refresh on the live deploy (GitHub sets CI=true) or when run by hand with --force, so local builds stay fast.
if (!process.env.CI && !process.argv.includes('--force')) process.exit(0);

try {
  let res;
  for (let attempt = 1; attempt <= 3; attempt++) {
    res = await fetch(`https://www.tiktok.com/embed/@${HANDLE}`, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30000) });
    if (res.ok) break;
    if (attempt < 3) await new Promise((r) => setTimeout(r, 8000)); // TikTok sometimes answers 429 on the first try
  }
  if (!res.ok) throw new Error(`embed page returned ${res.status}`);
  const html = await res.text();
  const m = html.match(/<script id="__FRONTITY_CONNECT_STATE__"[^>]*>(.*?)<\/script>/s);
  if (!m) throw new Error('video data not found in embed page');
  const pages = Object.values(JSON.parse(m[1]).source?.data ?? {});
  const list = (pages.find((p) => Array.isArray(p.videoList) && p.videoList.length)?.videoList ?? [])
    .filter((v) => /^\d{15,22}$/.test(v.id) && v.privateItem !== 'True' && v.authorUniqueId === HANDLE)
    .slice(0, MAX);
  if (!list.length) throw new Error('no videos listed');

  await mkdir(imgDir, { recursive: true });
  const out = [];
  for (const v of list) {
    const src = v.originCoverUrl || v.coverUrl;
    const img = await fetch(src, { headers: { 'user-agent': UA, referer: 'https://www.tiktok.com/' }, signal: AbortSignal.timeout(30000) });
    if (!img.ok) continue;
    const type = img.headers.get('content-type') || '';
    const ext = type.includes('webp') ? 'webp' : type.includes('png') ? 'png' : type.includes('avif') ? 'avif' : 'jpg';
    if (!type.startsWith('image/')) continue;
    await writeFile(new URL(`${v.id}.${ext}`, imgDir), Buffer.from(await img.arrayBuffer()));
    out.push({ id: v.id, cover: `${v.id}.${ext}` });
  }
  if (!out.length) throw new Error('no covers could be downloaded');

  await writeFile(dataFile, JSON.stringify(out, null, 1) + '\n');
  const keep = new Set(out.map((v) => v.cover));
  for (const f of await readdir(imgDir)) if (!keep.has(f)) await unlink(new URL(f, imgDir));
  console.log(`TikTok gallery refreshed: ${out.length} videos`);
} catch (err) {
  const have = await readFile(dataFile, 'utf8').then((t) => JSON.parse(t).length, () => 0);
  console.warn(`TikTok gallery not refreshed (${err.message}); keeping the ${have} saved videos.`);
}
