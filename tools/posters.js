// Renders a 1080 x 1350 poster (LinkedIn's portrait size) for every post into content/posters/.
//   python3 tools/blog.py --dump /tmp/posts.json && node tools/posters.js /tmp/posts.json [day ...]
// Each post's front matter has a "poster" object: kicker, title (*word* is highlighted), sub, accent [c1, c2],
// and one visual: type flow | list | code | compare | stats | grid, with items / code / left+right / stats.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const photo = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(ROOT, 'img/madan.jpg')).toString('base64');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hi = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
const split = s => { const [a, ...b] = String(s).split('|'); return [a, b.join('|')]; };

function code(src) {
  const KW = /\b(func|let|var|struct|class|actor|async|await|try|return|import|if|else|guard|for|in|def|from|await|async|const|await|public|private|static|some|throws|enum|case|switch|extension|protocol|lane|do|end|on|jobs|steps|run|uses|name)\b/g;
  return src.split('\n').map((l, i) => {
    let h = esc(l);
    const cm = h.match(/(\/\/|#).*$/);
    let tail = '';
    if (cm && !/^\s*#!/.test(h) && !/["'][^"']*#/.test(h)) { tail = `<i>${cm[0]}</i>`; h = h.slice(0, cm.index); }
    h = h.replace(/(&quot;[^&]*?&quot;|"[^"]*"|'[^']*')/g, '<s>$1</s>').replace(KW, '<b>$1</b>').replace(/@(\w+)/g, '<u>@$1</u>');
    return `<div><span class="ln">${i + 1}</span>${h}${tail}</div>`;
  }).join('');
}

function visual(p) {
  const t = p.type;
  if (t === 'flow') return `<ol class="flow">${p.items.map((s, i) => { const [a, b] = split(s); return `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><div><b>${esc(a)}</b>${b ? `<small>${esc(b)}</small>` : ''}</div></li>`; }).join('')}</ol>`;
  if (t === 'list') return `<ul class="list">${p.items.map(s => { const [a, b] = split(s); return `<li><span class="ck">✓</span><div><b>${esc(a)}</b>${b ? `<small>${esc(b)}</small>` : ''}</div></li>`; }).join('')}</ul>`;
  if (t === 'code') return `<div class="win"><div class="wbar"><i></i><i></i><i></i><span>${esc(p.file || '')}</span></div><pre>${code(p.code)}</pre></div>`;
  if (t === 'compare') return `<div class="cmp">${[p.left, p.right].map((c, i) => `<div class="col c${i}"><h3>${esc(c.title)}</h3><ul>${c.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('<div class="vs">VS</div>')}</div>`;
  if (t === 'stats') return `<div class="stats s${p.stats.length}">${p.stats.map(([n, l]) => `<div><b>${esc(n)}</b><small>${esc(l)}</small></div>`).join('')}</div>`;
  if (t === 'grid') return `<div class="grid"${p.items.length > 6 ? ' style="--gp:20px;--gb:27px;--gs:21px"' : ''}>${p.items.map(s => { const [a, b] = split(s); return `<div><b>${esc(a)}</b><small>${esc(b)}</small></div>`; }).join('')}</div>`;
  throw new Error('unknown poster type ' + t);
}

function html(post) {
  const p = post.poster, [c1, c2] = p.accent || ['#8b8cff', '#2fd6f0'];
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1350px;overflow:hidden;background:#05060f;color:#f3f5ff;font-family:"Inter","SF Pro Display","Segoe UI",Roboto,Arial,sans-serif;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(700px 600px at 95% 0%,${c1}55,transparent 70%),radial-gradient(700px 650px at 0% 100%,${c2}44,transparent 70%),#05060f}
.grid-lines{position:absolute;inset:0;background-image:linear-gradient(#ffffff0a 1px,transparent 1px),linear-gradient(90deg,#ffffff0a 1px,transparent 1px);background-size:54px 54px;mask-image:radial-gradient(900px 900px at 50% 40%,#000,transparent)}
.big{position:absolute;right:-30px;top:40px;font:900 380px/1 "Inter",Arial,sans-serif;color:transparent;-webkit-text-stroke:2px #ffffff12;letter-spacing:-20px}
.wrap{position:absolute;inset:70px 76px 64px;display:flex;flex-direction:column}
.top{display:flex;gap:14px;align-items:center}
.pill{font:700 22px/1 ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;padding:12px 20px;border-radius:999px;border:2px solid ${c1}aa;color:#fff;background:#ffffff0d}
.pill.k{border-color:transparent;background:linear-gradient(95deg,${c1},${c2});color:#05060f}
h1{font-size:${p.size || 76}px;line-height:1.04;font-weight:850;letter-spacing:-.035em;margin:44px 0 22px;max-width:930px}
h1 em{font-style:normal;background:linear-gradient(95deg,${c1},${c2});-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{font-size:31px;line-height:1.38;color:#c3cbe6;max-width:900px}
.vis{flex:1;display:flex;flex-direction:column;justify-content:center;margin:34px 0 30px}
.flow{list-style:none;display:flex;flex-direction:column;gap:14px;position:relative}
.flow:before{content:"";position:absolute;left:37px;top:30px;bottom:30px;width:4px;border-radius:4px;background:linear-gradient(${c1},${c2})}
.flow li{display:flex;align-items:center;gap:24px;position:relative}
.flow .n{flex:none;width:78px;height:78px;border-radius:50%;display:grid;place-items:center;font:800 26px ui-monospace,Menlo,monospace;background:#0d1124;border:3px solid ${c1};box-shadow:0 0 30px ${c1}55}
.flow li div,.list li div{flex:1;background:#0d1124d9;border:1.5px solid #2a3358;border-radius:20px;padding:16px 24px}
b{font-weight:750}
.flow b,.list b{font-size:31px;display:block;line-height:1.2}
.flow small,.list small{display:block;font-size:23px;color:#9aa6cc;margin-top:4px;line-height:1.3}
.list{list-style:none;display:flex;flex-direction:column;gap:14px}
.list li{display:flex;gap:20px;align-items:center}
.ck{flex:none;width:58px;height:58px;border-radius:16px;display:grid;place-items:center;font-size:32px;font-weight:900;color:#05060f;background:linear-gradient(135deg,${c1},${c2})}
.win{background:#0a0e1f;border:2px solid #2a3358;border-radius:24px;overflow:hidden;box-shadow:0 30px 80px #000a,0 0 0 1px ${c1}33}
.wbar{display:flex;align-items:center;gap:10px;padding:18px 22px;background:#11162c;border-bottom:1.5px solid #2a3358}
.wbar i{width:16px;height:16px;border-radius:50%;background:#ff5f57}.wbar i:nth-child(2){background:#febc2e}.wbar i:nth-child(3){background:#28c840}
.wbar span{margin-left:14px;font:600 22px ui-monospace,Menlo,monospace;color:#9aa6cc}
pre{padding:24px 26px;font:500 ${p.codeSize || 25}px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;color:#e6e9f7;white-space:pre}
pre .ln{display:inline-block;width:46px;color:#4a5584;user-select:none}
pre b{color:${c1};font-weight:700} pre s{text-decoration:none;color:#3ddc9a} pre i{font-style:normal;color:#6c78a6} pre u{text-decoration:none;color:${c2}}
.cmp{display:flex;align-items:stretch;gap:0}
.col{flex:1;background:#0d1124e6;border:2px solid #2a3358;border-radius:26px;padding:34px 30px 26px}
.col.c0{border-color:${c1}99}.col.c1{border-color:${c2}99}
.col h3{font-size:38px;line-height:1.15;margin-bottom:18px}
.col.c0 h3{color:${c1}}.col.c1 h3{color:${c2}}
.col ul{list-style:none}
.col li{font-size:29px;line-height:1.3;padding:15px 0;border-top:1.5px solid #222a4a;color:#d7dcf0}
.vs{align-self:center;margin:0 -24px;z-index:2;width:72px;height:72px;border-radius:50%;display:grid;place-items:center;font:900 24px Arial;background:linear-gradient(135deg,${c1},${c2});color:#05060f;flex:none}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.stats.s3{grid-template-columns:1fr 1fr 1fr}
.stats div{background:#0d1124e6;border:2px solid #2a3358;border-radius:26px;padding:30px 28px}
.stats b{display:block;font-size:84px;line-height:1;font-weight:850;letter-spacing:-.04em;background:linear-gradient(95deg,${c1},${c2});-webkit-background-clip:text;background-clip:text;color:transparent}
.stats small{display:block;font-size:26px;color:#c3cbe6;margin-top:12px;line-height:1.3}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.grid div{background:#0d1124e6;border:2px solid #2a3358;border-radius:22px;padding:var(--gp,28px) 26px}
.grid b{display:block;font-size:var(--gb,31px);line-height:1.2}
.grid small{display:block;font-size:var(--gs,24px);color:#9aa6cc;margin-top:6px}
.foot{display:flex;align-items:center;gap:22px;padding-top:26px;border-top:2px solid #ffffff14}
.foot img{width:92px;height:92px;border-radius:50%;object-fit:cover;object-position:50% 22%;border:3px solid ${c1}}
.foot .who b{display:block;font-size:31px}
.foot .who span{display:block;font-size:23px;color:#9aa6cc;margin-top:2px}
.foot .url{margin-left:auto;text-align:right;font:700 23px ui-monospace,Menlo,monospace;color:${c2}}
.foot .url small{display:block;color:#7a86b0;font:600 19px ui-monospace,Menlo,monospace;margin-top:6px}
</style></head><body>
<div class="bg"></div><div class="grid-lines"></div><div class="big">${String(post.day).padStart(2, '0')}</div>
<div class="wrap">
  <div class="top"><span class="pill k">${esc(p.kicker)}</span><span class="pill">Day ${post.day} / 60</span></div>
  <h1>${hi(p.title)}</h1>
  ${p.sub ? `<p class="sub">${esc(p.sub)}</p>` : ''}
  <div class="vis">${visual(p)}</div>
  <div class="foot"><img src="${photo}" alt=""><div class="who"><b>Madan Kumawat</b><span>Senior iOS &amp; Full-Stack Engineer · AI Agents</span></div><div class="url">madanaidev.github.io<small>Full write-up on the blog</small></div></div>
</div></body></html>`;
}

(async () => {
  const posts = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const only = process.argv.slice(3).map(Number);
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const issues = [];
  for (const post of posts) {
    if (only.length && !only.includes(post.day)) continue;
    await pg.setContent(html(post), { waitUntil: 'load' });
    // Anything spilling out of the poster is reported, so long titles get shortened rather than cut off
    const over = await pg.evaluate(() => { const w = document.querySelector('.wrap'), r = w.getBoundingClientRect(); const v = document.querySelector('.vis'); return { vis: v.scrollHeight - v.clientHeight, wide: [...document.querySelectorAll('pre,.wrap *')].some(e => e.getBoundingClientRect().right > r.right + 2) }; });
    if (over.vis > 2 || over.wide) issues.push(`day ${post.day}: content overflows (${over.vis}px tall${over.wide ? ', too wide' : ''})`);
    const out = path.join(ROOT, 'content/posters', `${String(post.day).padStart(2, '0')}-${post.slug}.jpg`);
    await pg.screenshot({ path: out, type: 'jpeg', quality: 88 });
  }
  await b.close();
  console.log(issues.length ? issues.join('\n') : 'all posters fit');
})();
