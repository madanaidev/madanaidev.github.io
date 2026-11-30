const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#year').textContent = new Date().getFullYear();
addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('smooth'), 600));

// Menu
const nav = $('#nav'), menuBtn = $('#menu-btn');
const setMenu = o => { nav.classList.toggle('show', o); menuBtn.setAttribute('aria-expanded', o); };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('show')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Island status
const who = $('.who'), islandText = $('#island-text');
const island = t => { islandText.textContent = t || 'Madan Kumawat'; who.classList.toggle('live', !!t); };

// Typed line
if (!calm) {
  const roles = ['Multi-agent systems', 'iOS with Swift and SwiftUI', 'Python and FastAPI backends', 'Flutter and React Native', 'MCP and RAG'];
  let r = 0, n = roles[0].length, back = true;
  const type = () => {
    n += back ? -1 : 1;
    $('#typed').textContent = roles[r].slice(0, n);
    let wait = back ? 35 : 70;
    if (!back && n === roles[r].length) { back = true; wait = 1800; }
    else if (back && n === 0) { back = false; r = (r + 1) % roles.length; wait = 300; }
    setTimeout(type, wait);
  };
  setTimeout(type, 2200);
}

// App stage
const panels = $$('.panel'), dockBtns = $$('#dock button');
function openApp(id) {
  panels.forEach(p => p.classList.toggle('show', p.id === 'app-' + id));
  dockBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.app === id));
}
dockBtns.forEach(b => b.addEventListener('click', () => openApp(b.dataset.app)));
openApp('setu');

// Projects
const items = $$('#project-list li'), search = $('#project-search'), sheet = $('#sheet');
let filter = 'all';
function applyFilter() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach(li => {
    const ok = (filter === 'all' || li.dataset.cat === filter) && li.textContent.toLowerCase().includes(q);
    li.hidden = !ok;
    if (ok) shown++;
  });
  $('#count').textContent = shown ? `Showing ${shown} of ${items.length} projects. Tap one for details.` : 'No projects match. Clear the search or choose All.';
}
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  filter = b.dataset.filter;
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
  applyFilter();
}));
search.addEventListener('input', applyFilter);
applyFilter();
items.forEach(li => $('button', li).addEventListener('click', () => {
  $('#sheet-icon').replaceChildren($('.ico', li).cloneNode(true));
  $('#sheet-title').textContent = $('b', li).textContent;
  $('#sheet-text').textContent = $('.info p', li).textContent;
  $('#sheet-tags').textContent = $('.info span', li).textContent;
  sheet.showModal();
}));
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });

// Badge tilt
$$('.badges a').forEach(a => {
  a.addEventListener('pointermove', e => {
    if (calm || e.pointerType === 'touch') return;
    const b = a.getBoundingClientRect();
    a.style.setProperty('--ry', ((e.clientX - b.left) / b.width - 0.5) * 24 + 'deg');
    a.style.setProperty('--rx', (0.5 - (e.clientY - b.top) / b.height) * 24 + 'deg');
  });
  a.addEventListener('pointerleave', () => { a.style.removeProperty('--rx'); a.style.removeProperty('--ry'); });
});

// Copy email
$('#copy-btn').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('swtumadan@gmail.com'); b.textContent = 'Copied'; }
  catch (err) { b.textContent = 'Copy failed'; }
  setTimeout(() => { b.textContent = 'Copy email'; }, 2000);
});

// Simulation
const steps = $$('#steps li'), simLog = $('#sim-log'), simBtn = $('#sim-run'), token = $('#token'), trail = $('#vee-run');
const lines = ['[requirements] Reading: "Users can reset their password"', '[analysis]     3 acceptance criteria, 1 open question raised', '[jira]         Created DEMO-101, DEMO-102, DEMO-103', '[branch]       feature/DEMO-101 created, ticket picked up', '[v-model]      Design, code and review for DEMO-101', '[tests]        12 test cases written, 12 passed'];
const pts = [[90, 60], [250, 150], [410, 255], [590, 255], [750, 150], [910, 60]];
const dist = pts.reduce((a, p, i) => [...a, i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0], []);
const pause = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
let busy = false;
async function simulate() {
  if (busy) return;
  busy = true; simBtn.disabled = true; simBtn.textContent = 'Running'; simLog.textContent = '';
  steps.forEach(s => s.classList.remove('active', 'ok'));
  for (let i = 0; i < steps.length; i++) {
    token.style.opacity = 1;
    token.style.left = pts[i][0] / 10 + '%';
    token.style.top = pts[i][1] / 3.2 + '%';
    trail.style.strokeDashoffset = 100 - dist[i] / dist[5] * 100;
    await pause(i ? 900 : 350);
    steps[i].classList.add('active');
    island(`Agent ${i + 1} of 6`);
    simLog.textContent += (i ? '\n' : '') + lines[i];
    simLog.scrollTop = simLog.scrollHeight;
    await pause(800);
    steps[i].classList.replace('active', 'ok');
  }
  token.style.opacity = 0; island();
  simLog.textContent += '\nDone. Sample ticket is ready for review.';
  simLog.scrollTop = simLog.scrollHeight;
  simBtn.disabled = false; simBtn.textContent = 'Run again'; busy = false;
}
simBtn.addEventListener('click', simulate);
if (!calm) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); simulate(); } }, { threshold: 0.35 }).observe($('.sim'));

// Terminal: answers come from the page
const out = $('#term-out'), input = $('#term-in'), past = [];
let at = 0;
const row = li => `${$('b', li).textContent}: ${$('.info p', li).textContent}`;
const commands = {
  help: () => 'summary, ai-stack, projects, find <word>, contact, resume, clear',
  summary: () => $('.lead').textContent,
  'ai-stack': () => $$('span', $('.chips')).map(s => s.textContent).join(', '),
  projects: () => items.map(row).join('\n'),
  find: w => w ? items.filter(li => li.textContent.toLowerCase().includes(w)).map(row).join('\n') || `No project mentions “${w}”.` : 'Add a word, for example: find swift',
  contact: () => 'swtumadan@gmail.com\n+91 77373 33527\nJaipur, Rajasthan, India',
  resume: () => { $('a[download]').click(); return 'Downloading the resume.'; }
};
function print(t, c) { const d = document.createElement('div'); d.textContent = t; if (c) d.className = c; out.append(d); out.scrollTop = out.scrollHeight; }
$('#term-form').addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim(); input.value = '';
  if (!text) return;
  past.push(text); at = past.length;
  const [name, ...rest] = text.toLowerCase().split(/\s+/);
  if (name === 'clear') return out.replaceChildren();
  print('$ ' + text, 'cmd');
  print(Object.hasOwn(commands, name) ? commands[name](rest.join(' ')) : `“${name}” isn’t a command. Type help to see the list.`);
});
input.addEventListener('keydown', e => {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
  e.preventDefault();
  at = Math.max(0, Math.min(past.length, at + (e.key === 'ArrowUp' ? -1 : 1)));
  input.value = past[at] || '';
});

// Particle field: one set of points that re-forms per section (WebGL)
(() => {
  const cv = $('#fx'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false });
  if (!gl || !window.PORTRAIT) return;
  const bin = atob(window.PORTRAIT), P = bin.length / 5, N = P;
  const rnd = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
  const along = (poly, t) => {
    const L = poly.slice(1).map((p, i) => Math.hypot(p[0] - poly[i][0], p[1] - poly[i][1])), tot = L.reduce((a, b) => a + b);
    let d = t * tot, i = 0;
    while (i < L.length - 1 && d > L[i]) d -= L[i++];
    const f = L[i] ? d / L[i] : 0;
    return [poly[i][0] + (poly[i + 1][0] - poly[i][0]) * f, poly[i][1] + (poly[i + 1][1] - poly[i][1]) * f];
  };
  const jit = (i, s) => [(rnd(i + 0.3) - 0.5) * s, (rnd(i + 0.7) - 0.5) * s];
  const make = fn => { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) a.set(fn(i, i / N), i * 3); return a; };
  const starPts = [...Array(11)].map((_, k) => { const a = k * Math.PI / 5 + Math.PI / 2, r = k % 2 ? 0.42 : 1; return [Math.cos(a) * r, Math.sin(a) * r]; });
  const strokes = list => (i, t) => { const s = list[i % list.length], [x, y] = along(s, rnd(i + 9)), j = jit(i, 0.09); return [x + j[0], y + j[1], (rnd(i + 5) - 0.5) * 0.25]; };
  const shapes = {
    portrait: make(i => { const x = bin.charCodeAt(i * 5), y = bin.charCodeAt(i * 5 + 1), l = (bin.charCodeAt(i * 5 + 2) + bin.charCodeAt(i * 5 + 3) + bin.charCodeAt(i * 5 + 4)) / 765; return [(x / 132 - 0.5) * 2.3, (0.5 - y / 132) * 2.3, (l - 0.5) * 0.22]; }),
    vee: make(strokes([[[-1.1, 0.9], [0, -0.9], [1.1, 0.9]]])),
    phone: make(strokes([[[-0.55, 1.1], [0.55, 1.1], [0.55, -1.1], [-0.55, -1.1], [-0.55, 1.1]], [[-0.18, 0.95], [0.18, 0.95]], [[-0.2, -0.98], [0.2, -0.98]]])),
    grid: make(i => { const c = i % 25, s = [[-0.16, 0.16], [0.16, 0.16], [0.16, -0.16], [-0.16, -0.16], [-0.16, 0.16]], [x, y] = along(s, rnd(i + 2)); return [(c % 5 - 2) * 0.46 + x, (Math.floor(c / 5) - 2) * 0.46 + y, (rnd(i) - 0.5) * 0.1]; }),
    star: make(strokes([starPts])),
    helix: make((i, t) => { const a = t * 26 + (i % 2) * Math.PI, j = jit(i, 0.05); return [Math.cos(a) * 0.5 + j[0], (t - 0.5) * 2.4, Math.sin(a) * 0.5 + j[1]]; }),
    code: make(strokes([[[-0.55, 0.7], [-1.1, 0], [-0.55, -0.7]], [[0.55, 0.7], [1.1, 0], [0.55, -0.7]], [[0.2, 0.85], [-0.2, -0.85]]]))
  };
  const photo = new Float32Array(N * 3), neon = new Float32Array(N * 3), seed = new Float32Array(N);
  const pal = [[0.55, 0.55, 1], [0.18, 0.84, 0.94], [0.24, 0.86, 0.6]];
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 3; k++) photo[i * 3 + k] = Math.min(1, bin.charCodeAt(i * 5 + 2 + k) / 255 * 1.12 + 0.05);
    neon.set(pal[i % 3], i * 3); seed[i] = rnd(i + 3);
  }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `attribute vec3 a,b,photo,neon;attribute float s;uniform float m,t,size,pa,pb;uniform vec2 res,off,mouse,scale;uniform vec2 rot;varying vec4 c;
  void main(){float k=smoothstep(0.,1.,clamp(m*1.6-s*.6,0.,1.));vec3 p=mix(a,b,k);float burst=sin(k*3.1416);
  p+=burst*.55*vec3(sin(s*40.),cos(s*57.),sin(s*23.));p.xy+=.012*vec2(sin(t*1.3+s*30.),cos(t*1.1+s*50.));
  float ph=mix(pa,pb,k);float ry=mix(sin(t*.35)*.55,rot.x*.35,ph),rx=rot.y*.25;
  p.xz=mat2(cos(ry),-sin(ry),sin(ry),cos(ry))*p.xz;p.yz=mat2(cos(rx),-sin(rx),sin(rx),cos(rx))*p.yz;
  vec2 q=p.xy/(1.+p.z*.22)*scale+off;vec2 d=q-mouse;d.x*=res.x/res.y;float l=length(d);q+=normalize(d+1e-4)*vec2(res.y/res.x,1.)*.09*exp(-l*l*38.);
  gl_Position=vec4(q,0.,1.);gl_PointSize=size*(1.-p.z*.35)*(.75+.5*mix(s,.5,ph));c=vec4(mix(neon,photo,ph),mix(.75,.98,ph));}`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 c;uniform float al;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c.rgb,c.a*al*smoothstep(.5,.3,d));}'));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const U = n => gl.getUniformLocation(pr, n);
  const u = Object.fromEntries(['m', 't', 'size', 'pa', 'pb', 'res', 'off', 'mouse', 'scale', 'rot', 'al'].map(n => [n, U(n)]));
  const buf = (name, size, data) => { const b = gl.createBuffer(), l = gl.getAttribLocation(pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); return b; };
  let from = 'portrait', to = 'portrait', m = 1;
  const A = buf('a', 3, shapes.portrait), B = buf('b', 3, shapes.portrait);
  buf('photo', 3, photo); buf('neon', 3, neon); buf('s', 1, seed);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  let W, H, dpr, mx = 9, my = 9, rx = 0, ry = 0, last = 0, wide, cur = null;
  const fit = () => { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; wide = W > 736; cv.width = W * dpr; cv.height = H * dpr; gl.viewport(0, 0, cv.width, cv.height); };
  fit(); addEventListener('resize', fit);
  addEventListener('pointermove', e => { mx = e.clientX / W * 2 - 1; my = 1 - e.clientY / H * 2; }, { passive: true });
  document.addEventListener('pointerleave', () => { mx = my = 9; });
  const go = s => {
    if (s === to) return;
    if (m < 0.5) return setTimeout(() => go(s), 300);
    from = to; to = s; m = calm ? 1 : 0;
    gl.bindBuffer(gl.ARRAY_BUFFER, A); gl.bufferData(gl.ARRAY_BUFFER, shapes[from], gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, B); gl.bufferData(gl.ARRAY_BUFFER, shapes[to], gl.DYNAMIC_DRAW);
  };
  const secs = $$('[data-shape]'), hero = $('#top');
  const draw = ms => {
    if (!calm) requestAnimationFrame(draw);
    const dt = Math.min(0.05, (ms - last) / 1000); last = ms;
    const mid = H * 0.45, s = secs.find(x => { const b = x.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; });
    if (s && s !== cur) {
      cur = s;
      $$('a', nav).forEach(a => a.classList.toggle('on', a.hash === '#' + s.id));
      go(s.dataset.shape);
    }
    m = Math.min(1, m + dt / 1.5);
    const isHero = scrollY < hero.offsetHeight * 0.6, tx = mx > 2 ? 0 : mx, ty = my > 2 ? 0 : my;
    rx += (tx - rx) * 0.06; ry += (ty - ry) * 0.06;
    // Unit box in pixels, then placed: right half on wide screens, top on phones
    const unit = wide ? Math.min(W * 0.205, H * 0.4) : Math.min(W * 0.4, H * 0.23);
    const cx = wide ? Math.min(W * 0.76, W / 2 + 350) : W / 2, cy = wide ? H * 0.5 : Math.min(W * 0.46, 190) + 60 - (isHero ? scrollY * 0.9 : 0);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.m, m); gl.uniform1f(u.t, calm ? 0 : ms / 1000);
    gl.uniform1f(u.pa, from === 'portrait' ? 1 : 0); gl.uniform1f(u.pb, to === 'portrait' ? 1 : 0);
    gl.uniform1f(u.size, unit * 2.3 / 132 * dpr * 1.4);
    gl.uniform2f(u.res, W, H); gl.uniform2f(u.scale, unit * 2 / W, unit * 2 / H);
    gl.uniform2f(u.off, cx / W * 2 - 1, 1 - cy / H * 2);
    gl.uniform2f(u.mouse, mx, my); gl.uniform2f(u.rot, rx, ry);
    gl.uniform1f(u.al, isHero ? 1 : wide ? 0.5 : 0.22);
    gl.drawArrays(gl.POINTS, 0, N);
  };
  requestAnimationFrame(draw);
  if (calm) addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
})();
