// Searches Instagram's audio catalog (licensed music authorized for API publishing) for Reels.
// Read-only. Env: IG_TOKEN, IG_USER_ID, QUERIES (comma-separated), AUDIO_TYPE (music | original_sound)
const API = 'https://graph.facebook.com/v23.0';
const TOKEN = (process.env.IG_TOKEN || '').trim(), IG = (process.env.IG_USER_ID || '').trim();
const TYPE = (process.env.AUDIO_TYPE || 'music').trim();
const QUERIES = (process.env.QUERIES || '').split(',').map(s => s.trim()).filter(Boolean);
import fs from 'node:fs';
const out = [];
for (const q of QUERIES.length ? QUERIES : ['']) {
  const u = new URL(API + '/ig_audio');
  u.searchParams.set('audio_type', TYPE); u.searchParams.set('user_id', IG); u.searchParams.set('access_token', TOKEN);
  if (q) u.searchParams.set('search_query', q);
  const r = await fetch(u); const j = await r.json().catch(() => ({}));
  console.log(`\n=== "${q || '(trending)'}" → HTTP ${r.status}`);
  if (j.error) { console.log('ERROR', JSON.stringify(j.error)); out.push(`### ${q}\nERROR ${j.error.message} (${j.error.code}/${j.error.error_subcode || ''})`); continue; }
  const safe = { ...j }; delete safe.paging;
  console.log('raw:', JSON.stringify(safe).slice(0, 1500));
  const items = Array.isArray(j.data) ? j.data : (j.data && (j.data.items || j.data.audio)) || j.items || [];
  if (items[0]) console.log('fields:', Object.keys(items[0]).join(', '));
  const rows = items.slice(0, 20).map(a => `| ${a.id} | ${a.title || a.name || ''} | ${a.display_artist || a.ig_username || ''} | ${a.duration_in_ms || a.duration || ''} |`);
  rows.forEach(x => console.log(x));
  out.push(`### ${q || '(trending)'}\n| id | title | artist | duration |\n|---|---|---|---|\n${rows.join('\n')}`);
}
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out.join('\n\n') + '\n');
