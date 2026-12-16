// Publishes the queued Instagram posts in social/queue/<NN-slug>/ via the Instagram API (Instagram Login).
// A folder is published when its post.json has "publish": true and it has no published.json yet.
// Folders go out in name order, one after the other. Images must already be live on GitHub Pages.
// Env: IG_TOKEN (Instagram user access token), PAGES_BASE (e.g. https://leocippe-png.github.io/johto-journal)
import fs from 'node:fs';
import path from 'node:path';

const TOKEN = (process.env.IG_TOKEN || '').trim();
// Instagram-login tokens (IGA...) use graph.instagram.com; Facebook/system-user tokens (EAA...) use graph.facebook.com.
const API = TOKEN.startsWith('EAA') ? 'https://graph.facebook.com/v23.0' : 'https://graph.instagram.com/v23.0';
const IG_USER_ID = (process.env.IG_USER_ID || '').trim();
const BASE = (process.env.PAGES_BASE || '').replace(/\/$/, '');
const ONLY = (process.env.ONLY || '').trim(); // optional: publish just this folder
const QUEUE = 'social/queue';
const sleep = ms => new Promise(r => setTimeout(r, ms));

if (!TOKEN) { console.error('Missing IG_TOKEN secret.'); process.exit(1); }

async function call(method, url, params = {}) {
  const u = new URL(url.startsWith('http') ? url : API + url);
  const body = new URLSearchParams({ ...params, access_token: TOKEN });
  let res;
  if (method === 'GET') { for (const [k, v] of body) u.searchParams.set(k, v); res = await fetch(u); }
  else res = await fetch(u, { method, body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(`${method} ${u.pathname}: ${JSON.stringify(json.error || json)}`);
  return json;
}

async function waitLive(url) {
  for (let i = 0; i < 60; i++) {
    const r = await fetch(url, { method: 'HEAD' }).catch(() => null);
    if (r && r.ok && (r.headers.get('content-type') || '').includes('image')) return;
    await sleep(10000);
  }
  throw new Error(`Image not live on Pages after 10 minutes: ${url}`);
}

async function waitFinished(id) {
  for (let i = 0; i < 30; i++) {
    const s = await call('GET', `/${id}`, { fields: 'status_code' });
    if (s.status_code === 'FINISHED') return;
    if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new Error(`Container ${id}: ${s.status_code}`);
    await sleep(4000);
  }
  throw new Error(`Container ${id} not ready after 2 minutes`);
}

function romeIso(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
    .formatToParts(d).map(x => [x.type, x.value]));
  const local = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  const off = Math.round((local - d.getTime()) / 60000);
  const sign = off >= 0 ? '+' : '-', a = Math.abs(off);
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}${sign}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`;
}

function unlockStop(stop, at, link) {
  const file = 'journal.js';
  let src = fs.readFileSync(file, 'utf8');
  const line = `    "${stop}": { at: "${at}", post: "${link}" },`;
  const re = new RegExp(`^\\s*"${stop}"\\s*:\\s*\\{\\s*at:.*$`, 'm');
  if (re.test(src)) { fs.writeFileSync(file, src.replace(re, line)); console.log(`  stop ${stop} re-linked to the new post`); return; }
  const marker = /(\n\s*unlock:\s*\{\n)/;
  if (!marker.test(src)) throw new Error('unlock block not found in journal.js');
  src = src.replace(marker, `$1${line}\n`);
  fs.writeFileSync(file, src);
  console.log(`  unlocked stop ${stop}`);
}

let IG = IG_USER_ID;
if (API.includes('graph.instagram.com')) {
  const me = await call('GET', '/me', { fields: 'user_id,username' });
  IG = me.user_id || IG;
  console.log(`Account: @${me.username} (${IG}) via ${API}`);
} else {
  const me = await call('GET', `/${IG}`, { fields: 'username' });
  console.log(`Account: @${me.username} (${IG}) via ${API}`);
}

const dirs = fs.readdirSync(QUEUE).filter(d => fs.statSync(path.join(QUEUE, d)).isDirectory()).sort()
  .filter(d => !ONLY || d === ONLY);
let done = 0;
for (const d of dirs) {
  const dir = path.join(QUEUE, d);
  const pj = path.join(dir, 'post.json');
  if (!fs.existsSync(pj) || fs.existsSync(path.join(dir, 'published.json'))) continue;
  const post = JSON.parse(fs.readFileSync(pj, 'utf8'));
  if (post.publish !== true) { console.log(`${d}: not approved (publish != true), skipped`); continue; }
  if (post.not_before && new Date(post.not_before) > new Date()) { console.log(`${d}: waits until ${post.not_before}`); continue; }
  console.log(`${d}: ${post.images.length} image(s)`);
  const urls = post.images.map(f => `${BASE}/${QUEUE}/${d}/${f}`);
  for (const u of urls) await waitLive(u);

  let creation;
  if (urls.length === 1) {
    creation = (await call('POST', `/${IG}/media`, { image_url: urls[0], caption: post.caption })).id;
  } else {
    const children = [];
    for (const u of urls) children.push((await call('POST', `/${IG}/media`, { image_url: u, is_carousel_item: 'true' })).id);
    for (const c of children) await waitFinished(c);
    creation = (await call('POST', `/${IG}/media`, { media_type: 'CAROUSEL', children: children.join(','), caption: post.caption })).id;
  }
  await waitFinished(creation);
  // Instagram sometimes answers media_publish with an error (e.g. 4 / 2207051 "azione bloccata")
  // even though the post went live. Before failing, look for it among the latest posts, so a retry never duplicates it.
  let id;
  try { ({ id } = await call('POST', `/${IG}/media_publish`, { creation_id: creation })); }
  catch (e) {
    console.log(`  media_publish answered with an error, checking whether the post went live anyway: ${e.message}`);
    await sleep(15000);
    const recent = (await call('GET', `/${IG}/media`, { fields: 'id,caption,timestamp', limit: '5' })).data || [];
    const hit = recent.find(m => (m.caption || '').trim() === post.caption.trim() && Date.now() - Date.parse(m.timestamp) < 15 * 60000);
    if (!hit) throw e;
    id = hit.id; console.log(`  it did: ${id}`);
  }
  let permalink = '';
  for (let i = 0; i < 5 && !permalink; i++) {
    try { permalink = (await call('GET', `/${id}`, { fields: 'permalink' })).permalink || ''; } catch { await sleep(3000); }
  }
  const at = romeIso();
  fs.writeFileSync(path.join(dir, 'published.json'), JSON.stringify({ media_id: id, permalink, at }, null, 2) + '\n');
  console.log(`  published ${permalink || id} at ${at}`);
  if (post.unlock) unlockStop(post.unlock, at, permalink);
  done++;
  await sleep(5000);
}
console.log(`Done: ${done} post(s) published.`);
