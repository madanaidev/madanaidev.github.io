const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

$('#year').textContent = new Date().getFullYear();

// Mobile menu
const nav = $('#nav'), menuBtn = $('#menu-btn');
const setMenu = open => { nav.classList.toggle('show', open); menuBtn.setAttribute('aria-expanded', open); };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('show')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Highlight the section in view
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) $$('a', nav).forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

// Project filter and search
const items = $$('#project-list li'), search = $('#project-search');
let filter = 'all';
function applyFilter() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach(li => {
    const ok = (filter === 'all' || li.dataset.cat === filter) && li.textContent.toLowerCase().includes(q);
    li.hidden = !ok;
    if (ok) shown++;
  });
  $('#count').textContent = shown ? `Showing ${shown} of ${items.length} projects` : 'No projects match. Clear the search or choose All.';
}
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  filter = b.dataset.filter;
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
  applyFilter();
}));
search.addEventListener('input', applyFilter);
applyFilter();

// Copy email
$('#copy-btn').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('swtumadan@gmail.com'); b.textContent = 'Copied'; }
  catch (err) { b.textContent = 'Copy failed'; }
  setTimeout(() => { b.textContent = 'Copy email'; }, 2000);
});

// Terminal: answers come from the page itself, so they stay in sync with it
const out = $('#term-out'), input = $('#term-in'), past = [];
let at = 0;
const row = li => `${$('h3', li).textContent}: ${$('p', li).textContent}`;
const commands = {
  help: () => 'summary, ai-stack, projects, find <word>, contact, resume, clear',
  summary: () => $('.lead').textContent,
  'ai-stack': () => $$('#skills .chips')[0].innerText.split('\n').join(', '),
  projects: () => items.map(row).join('\n'),
  find: word => {
    if (!word) return 'Add a word, for example: find swift';
    return items.filter(li => li.textContent.toLowerCase().includes(word)).map(row).join('\n') || `No project mentions “${word}”.`;
  },
  contact: () => 'swtumadan@gmail.com\n+91 77373 33527\nJaipur, Rajasthan, India',
  resume: () => { $('a[download]').click(); return 'Downloading the resume.'; }
};
commands['projects-list'] = commands.projects;
function print(text, cls) {
  const d = document.createElement('div');
  d.textContent = text;
  if (cls) d.className = cls;
  out.append(d);
  out.scrollTop = out.scrollHeight;
}
function run(raw) {
  const text = raw.trim();
  if (!text) return;
  past.push(text); at = past.length;
  const [name, ...rest] = text.toLowerCase().split(/\s+/);
  if (name === 'clear') { out.replaceChildren(); return; }
  print('$ ' + text, 'cmd');
  print(Object.hasOwn(commands, name) ? commands[name](rest.join(' ')) : `“${name}” isn’t a command. Type help to see the list.`);
}
$('#term-form').addEventListener('submit', e => { e.preventDefault(); run(input.value); input.value = ''; });
input.addEventListener('keydown', e => {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
  e.preventDefault();
  at = Math.max(0, Math.min(past.length, at + (e.key === 'ArrowUp' ? -1 : 1)));
  input.value = past[at] || '';
});
$$('[data-cmd]').forEach(b => b.addEventListener('click', () => run(b.dataset.cmd)));

// Motion
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll progress
const bar = $('#progress');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Cards: cursor glow and reveal on scroll
const cards = $$('.case, .list li, .skills > div, .job > div');
cards.forEach(c => {
  c.classList.add('glow');
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--x', e.clientX - r.left + 'px');
    c.style.setProperty('--y', e.clientY - r.top + 'px');
  });
});
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}), { rootMargin: '0px 0px -6% 0px' });
[...cards, ...$$('.sec, .term, .contact .panel, .fan, .awards li, .badges li, .sim')].forEach(el => {
  el.classList.add('reveal');
  const sibs = [...el.parentElement.children];
  el.style.setProperty('--d', (sibs.indexOf(el) % 3) * 0.08 + 's');
  seen.observe(el);
});
seen.observe($('.jobs'));

if (!calm) {
  // Count up
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, t0 = performance.now() + 500;
    const tick = t => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1200));
      el.textContent = Math.round(end * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  // Typed line
  const roles = ['Multi-agent systems', 'iOS with Swift and SwiftUI', 'Python and FastAPI backends', 'Flutter and React Native', 'MCP and RAG'];
  const typed = $('#typed');
  let r = 0, n = roles[0].length, back = true;
  const type = () => {
    n += back ? -1 : 1;
    typed.textContent = roles[r].slice(0, n);
    let wait = back ? 35 : 70;
    if (!back && n === roles[r].length) { back = true; wait = 1800; }
    else if (back && n === 0) { back = false; r = (r + 1) % roles.length; wait = 300; }
    setTimeout(type, wait);
  };
  setTimeout(type, 2200);

  // Matrix background: redraws about 20 times a second, pauses in hidden tabs
  const canvas = $('#bg-canvas'), ctx = canvas.getContext('2d'), size = 14;
  let drops = [], last = 0;
  const fit = () => {
    if (canvas.width === innerWidth && Math.abs(canvas.height - innerHeight) < 120) return;
    canvas.width = innerWidth; canvas.height = innerHeight;
    drops = Array.from({ length: Math.ceil(innerWidth / size) }, () => Math.random() * innerHeight / size);
  };
  fit();
  addEventListener('resize', fit);
  const draw = t => {
    requestAnimationFrame(draw);
    if (t - last < 50) return;
    last = t;
    ctx.fillStyle = 'rgba(2, 6, 23, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = size + 'px monospace';
    drops.forEach((y, i) => {
      ctx.fillStyle = i % 5 ? '#6366f1' : '#22d3ee';
      ctx.fillText(Math.random() > 0.5 ? '1' : '0', i * size, y * size);
      drops[i] = y * size > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  };
  requestAnimationFrame(draw);
}

// Badge tilt
$$('.badges a').forEach(a => {
  a.addEventListener('pointermove', e => {
    if (calm || e.pointerType === 'touch') return;
    const r = a.getBoundingClientRect();
    a.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 24 + 'deg');
    a.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 24 + 'deg');
  });
  a.addEventListener('pointerleave', () => { a.style.removeProperty('--rx'); a.style.removeProperty('--ry'); });
});

// ADLC simulation
const steps = $$('#steps li'), simLog = $('#sim-log'), simBtn = $('#sim-run'), token = $('#token'), trail = $('#vee-run');
const lines = [
  '[requirements] Reading: "Users can reset their password"',
  '[analysis]     3 acceptance criteria, 1 open question raised',
  '[jira]         Created DEMO-101, DEMO-102, DEMO-103',
  '[branch]       feature/DEMO-101 created, ticket picked up',
  '[v-model]      Design, code and review for DEMO-101',
  '[tests]        12 test cases written, 12 passed'
];
const pause = ms => new Promise(r => setTimeout(r, ms));
let busy = false;
async function simulate() {
  if (busy) return;
  busy = true; simBtn.disabled = true; simBtn.textContent = 'Running';
  simLog.textContent = '';
  steps.forEach(s => s.classList.remove('active', 'ok'));
  // Distances along the V as a share of the path, measured once
  const len = trail.getTotalLength(), at = [0];
  const pts = [[90, 60], [250, 150], [410, 255], [590, 255], [750, 150], [910, 60]];
  for (let i = 1; i < 6; i++) at[i] = at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  trail.style.strokeDashoffset = 100;
  for (let i = 0; i < steps.length; i++) {
    token.style.opacity = 1;
    token.style.left = pts[i][0] / 10 + '%';
    token.style.top = pts[i][1] / 3.2 + '%';
    trail.style.strokeDashoffset = 100 - at[i] / len * 100;
    await pause(calm ? 0 : i ? 900 : 350);
    steps[i].classList.add('active');
    simLog.textContent += (i ? '\n' : '') + lines[i];
    simLog.scrollTop = simLog.scrollHeight;
    await pause(calm ? 0 : 800);
    steps[i].classList.replace('active', 'ok');
  }
  token.style.opacity = 0;
  simLog.textContent += '\nDone. Sample ticket is ready for review.';
  simLog.scrollTop = simLog.scrollHeight;
  simBtn.disabled = false; simBtn.textContent = 'Run again'; busy = false;
}
simBtn.addEventListener('click', simulate);
if (!calm) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); simulate(); } }, { threshold: 0.4 }).observe($('.sim'));

// Orbit: agents circle the portrait in 3D, a point sphere turns behind them
{
  const box = $('#orbit'), cv = $('#orbit-canvas'), g = cv.getContext('2d'), sats = $$('.sats li');
  const N = 260, sphere = Array.from({ length: N }, (_, i) => {
    const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
  let W = 0, dpr = 1, mx = 0, my = 0, tx = 0, ty = 0, visible = true;
  const size = () => { W = box.clientWidth; dpr = Math.min(2, devicePixelRatio || 1); cv.width = cv.height = W * dpr; };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(box);
  const frame = t => {
    if (!calm) requestAnimationFrame(frame);
    if (!visible) return;
    mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
    const ay = t / 5200 + mx * 1.2, ax = 0.35 + my * 0.9, C = W / 2, R = W * 0.4;
    const rot = ([x, y, z]) => {
      const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = z * Math.cos(ay) - x * Math.sin(ay);
      return [x1, y * Math.cos(ax) - z1 * Math.sin(ax), y * Math.sin(ax) + z1 * Math.cos(ax)];
    };
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, W);
    const p = sphere.map(rot);
    g.lineWidth = 1;
    for (let i = 0; i < N; i++) {
      const a = p[i];
      for (const k of [8, 13, 21]) {
        const b = p[i + k];
        if (!b || a[2] + b[2] < -0.6) continue;
        const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
        if (d > 0.34) continue;
        g.strokeStyle = `rgba(99,102,241,${0.1 + 0.16 * (a[2] + 1)})`;
        g.beginPath(); g.moveTo(C + a[0] * R, C + a[1] * R); g.lineTo(C + b[0] * R, C + b[1] * R); g.stroke();
      }
      g.fillStyle = `rgba(${i % 3 ? '34,211,238' : '52,211,153'},${0.2 + 0.4 * (a[2] + 1)})`;
      g.beginPath(); g.arc(C + a[0] * R, C + a[1] * R, 1 + (a[2] + 1) * 0.9, 0, 7); g.fill();
    }
    sats.forEach((el, i) => {
      const a = i / sats.length * Math.PI * 2 + t / 6500, tilt = i % 2 ? 0.5 : -0.5;
      const x = Math.cos(a), z = Math.sin(a), y = x * tilt + my * 0.4 * z + (i % 2 ? 0.1 : -0.1);
      const s = 0.82 + 0.22 * (z + 1) / 2, rx = W * 0.4;
      el.style.transform = `translate(-50%,-50%) translate(${x * rx}px,${y * rx + z * W * 0.16}px) scale(${s})`;
      el.style.zIndex = z > 0 ? 8 : 2;
      el.style.opacity = 0.55 + 0.45 * (z + 1) / 2;
    });
  };
  requestAnimationFrame(frame);
}
