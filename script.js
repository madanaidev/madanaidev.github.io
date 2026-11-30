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

// Screenshot lightbox
const light = $('#light');
$$('[data-full]').forEach(b => b.addEventListener('click', () => {
  $('#light-img').src = b.dataset.full; $('#light-img').alt = b.dataset.alt;
  light.showModal();
}));
light.addEventListener('click', e => { if (e.target === light) light.close(); });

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
const simLines = ['[requirements] Reading: "Users can reset their password"', '[analysis]     3 acceptance criteria, 1 open question raised', '[jira]         Created DEMO-101, DEMO-102, DEMO-103', '[branch]       feature/DEMO-101 created, ticket picked up', '[v-model]      Design, code and review for DEMO-101', '[tests]        12 test cases written, 12 passed'];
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
    simLog.textContent += (i ? '\n' : '') + simLines[i];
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

// Living portrait: points sampled from the photo. Over the face the sunglasses lift, the eyes follow
// the pointer, blink, wink and smile. On scroll the same points re-form into each section's shape (WebGL).
(async () => {
  const cv = $('#fx'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false });
  if (!gl || !window.PORTRAIT) return;
  const im = new Image(); im.src = window.PORTRAIT;
  try { await im.decode(); } catch (e) { return; }
  const D = 264, c2 = document.createElement('canvas'); c2.width = c2.height = D;
  const g2 = c2.getContext('2d'); g2.drawImage(im, 0, 0, D, D);
  const px = g2.getImageData(0, 0, D, D).data;
  const rnd = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };

  // Face map on a 132-unit grid
  const EYES = [{ x: 55.5, y: 47.3 }, { x: 76.6, y: 45.7 }], EW = 5.4, EH = 2.15;
  const inEll = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;
  const pts = [];
  // Fill the skin behind the sunglasses from the skin around them
  const glass = (x, y, l) => inEll(x, y, 55.4, 47, 9.9, 8.3) || inEll(x, y, 77, 45, 9.3, 8.2) || (x > 63 && x < 70 && y > 39 && y < 43.4 && l < 160) || (x > 41.5 && x < 48 && y > 43 && y < 47.5 && l < 120) || (x > 49 && x < 82 && Math.abs(y - (39.6 - (x - 56) * 0.11)) < 1.3 && l < 170);
  const X0 = 80, X1 = 176, Y0 = 70, Y1 = 116, fw = X1 - X0, fill = new Float32Array(fw * (Y1 - Y0) * 3), state = new Uint8Array(fw * (Y1 - Y0));
  for (let j = Y0; j < Y1; j++) for (let i = X0; i < X1; i++) {
    const k = (j * D + i) * 4, n = (j - Y0) * fw + i - X0, l = (px[k] + px[k + 1] + px[k + 2]) / 3;
    state[n] = glass(i / 2, j / 2, l) ? 1 : l > 118 ? 2 : 0;
    for (let q = 0; q < 3; q++) fill[n * 3 + q] = state[n] === 2 ? px[k + q] : [214, 160, 122][q];
  }
  for (let it = 0; it < 420; it++) for (let j = 1; j < Y1 - Y0 - 1; j++) for (let i = 1; i < fw - 1; i++) {
    const n = j * fw + i; if (state[n] !== 1) continue;
    for (let q = 0; q < 3; q++) { let t = 0, w = 0; for (const o of [n - 1, n + 1, n - fw, n + fw]) if (state[o]) { t += fill[o * 3 + q]; w++; } if (w) fill[n * 3 + q] = t / w; }
  }
  // kind: 0 photo, 1 skin behind the glasses, 2 eye white, 3 iris, 4 lashes, 5 brow, 6 sunglasses
  const add = (x, y, z, rgb, kind, size, eye = 0, ox = 0, oy = 0) => pts.push({ x, y, z, rgb, kind, size, eye, ox, oy });
  for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) {
    const x = i / 2, y = j / 2, u = x / 132, v = y / 132, k = (j * D + i) * 4, r = px[k], gg = px[k + 1], b = px[k + 2], l = (r + gg + b) / 3;
    const face = inEll(u, v, 0.485, 0.34, 0.155, 0.27), near = v < 0.68 && Math.abs(u - 0.49) < 0.22;
    if (!near && (i % 2 || j % 2)) continue;
    const body = v > 0.63 ? Math.abs(u - 0.5) < 0.2 + 0.75 * (v - 0.6) : inEll(u, v, 0.5, 0.36, 0.21, 0.36);
    if (!body) continue;
    if (!face && v < 0.63 && l > 150 && Math.abs(r - b) < 70 && gg >= r - 8) continue;
    if (!face && gg > r + 2 && l > 60 && !(v > 0.6 && l > 200)) continue;
    if (!face && Math.max(r, gg, b) - Math.min(r, gg, b) > 20 && gg > b + 10 && gg > r * 0.86 && v < 0.63) continue;
    if (!face && v > 0.43 && v < 0.6 && u < 0.36 && l > 110) continue;
    if (!face && u > 0.65 && v > 0.2 && v < 0.6 && l > 62) continue;
    if (!face && v < 0.1 && l > 80) continue;
    if (!face && u > 0.64 && v > 0.2 && v < 0.6 && gg > r + 3) continue;
    if (v > 0.41 && v < 0.58 && u < 0.325 + (v - 0.41) * 0.42) continue;
    const jx = x + (rnd(k) - 0.5) * 0.35, jy = y + (rnd(k + 1) - 0.5) * 0.35, z = (l / 255 - 0.5) * 0.2, size = near ? 0.62 : 1.25;
    const col = [r, gg, b].map(q => Math.min(1, q / 255 * 1.1 + 0.05));
    if (glass(x, y, l)) {
      // Skin at the rim of the mask stays put; only lens and frame lift
      if (l < 185 || inEll(x, y, 55.4, 47, 8.2, 6.8) || inEll(x, y, 77, 45, 8, 6.6)) add(jx, jy, z + 0.06, col, 6, size);
      else { add(jx, jy, z, col, 0, size); continue; }
      const e = x < 67 ? EYES[0] : EYES[1], n = ((j - Y0) * fw + i - X0) * 3, dx = (x - e.x) / 8, dy = (y - e.y + 0.6) / 4.6;
      const sh = (1 - 0.2 * Math.exp(-(dx * dx + dy * dy) * 1.1)) * (x > 81 ? 1 - (x - 81) * 0.06 : 1) + (rnd(k + 2) - 0.5) * 0.05;
      add(jx, jy, 0, [0, 1, 2].map(q => Math.min(1, (fill[n + q] / 255 * 1.1 + 0.05) * (1 - (1 - sh) * [0.75, 1, 1.2][q]))), 1, size);
    } else add(jx, jy, z, col, 0, size);
  }
  EYES.forEach((e, n) => {
    for (let a = -EW; a <= EW; a += 0.36) for (let b = -EH; b <= EH; b += 0.36)
      if (Math.abs(b) < EH * (1 - (a / EW) ** 2)) { const s = 0.9 - 0.25 * Math.abs(a / EW) - (b < -EH * 0.35 ? 0.12 : 0); add(e.x, e.y, 0.03, [s, s * 0.96, s * 0.93], 2, 0.5, n, a, b); }
    for (let a = -2.5; a <= 2.5; a += 0.3) for (let b = -2.5; b <= 2.5; b += 0.3) {
      const d = Math.hypot(a, b); if (d > 2.15) continue;
      const hl = Math.hypot(a - 0.7, b + 0.75) < 0.5;
      add(e.x, e.y, 0.04, hl ? [1, 1, 1] : d < 0.95 ? [0.03, 0.02, 0.02] : d > 1.8 ? [0.14, 0.07, 0.04] : [0.42, 0.23, 0.11], 3, 0.46, n, a, b);
    }
    for (let a = -EW - 0.3; a <= EW + 0.3; a += 0.2) for (let t = 0; t < 2; t++) add(e.x, e.y, 0.05, [0.07, 0.05, 0.05], 4, 0.55, n, a, -t * 0.35);
    for (let a = -7; a <= 7; a += 0.28) for (let t = 0; t < 5; t++) add(e.x + a, e.y - 5.9 - 1.5 * (1 - (a / 8) ** 2) + t * 0.3 * (1 - Math.abs(a) / 10), 0.05, [0.19, 0.14, 0.12], 5, 0.6, n);
  });
  pts.sort((a, b) => a.kind - b.kind);
  const N = pts.length;

  const along = (poly, t) => {
    const L = poly.slice(1).map((p, i) => Math.hypot(p[0] - poly[i][0], p[1] - poly[i][1])), tot = L.reduce((a, b) => a + b);
    let d = t * tot, i = 0;
    while (i < L.length - 1 && d > L[i]) d -= L[i++];
    const f = L[i] ? d / L[i] : 0;
    return [poly[i][0] + (poly[i + 1][0] - poly[i][0]) * f, poly[i][1] + (poly[i + 1][1] - poly[i][1]) * f];
  };
  const jit = (i, s) => [(rnd(i + 0.3) - 0.5) * s, (rnd(i + 0.7) - 0.5) * s];
  const make = fn => { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) a.set(fn(i, i / N), i * 3); return a; };
  const star = [...Array(11)].map((_, k) => { const a = k * Math.PI / 5 + Math.PI / 2, r = k % 2 ? 0.42 : 1; return [Math.cos(a) * r, Math.sin(a) * r]; });
  const strokes = list => i => { const [x, y] = along(list[i % list.length], rnd(i + 9)), j = jit(i, 0.1); return [x + j[0], y + j[1], (rnd(i + 5) - 0.5) * 0.25]; };
  const X = x => (x / 132 - 0.5) * 2.3, Y = y => (0.5 - y / 132) * 2.3;
  const shapes = {
    portrait: make(i => [X(pts[i].x), Y(pts[i].y), pts[i].z]),
    vee: make(strokes([[[-1.1, 0.9], [0, -0.9], [1.1, 0.9]]])),
    phone: make(strokes([[[-0.55, 1.1], [0.55, 1.1], [0.55, -1.1], [-0.55, -1.1], [-0.55, 1.1]], [[-0.55, 1.1], [0.55, 1.1], [0.55, -1.1], [-0.55, -1.1], [-0.55, 1.1]], [[-0.18, 0.95], [0.18, 0.95]]])),
    grid: make(i => { const c = i % 25, [x, y] = along([[-0.16, 0.16], [0.16, 0.16], [0.16, -0.16], [-0.16, -0.16], [-0.16, 0.16]], rnd(i + 2)); return [(c % 5 - 2) * 0.46 + x, (Math.floor(c / 5) - 2) * 0.46 + y, (rnd(i) - 0.5) * 0.1]; }),
    star: make(strokes([star])),
    helix: make((i, t) => { const a = t * 26 + (i % 2) * Math.PI, j = jit(i, 0.07); return [Math.cos(a) * 0.5 + j[0], (t - 0.5) * 2.4, Math.sin(a) * 0.5 + j[1]]; }),
    code: make(strokes([[[-0.55, 0.7], [-1.1, 0], [-0.55, -0.7]], [[0.55, 0.7], [1.1, 0], [0.55, -0.7]], [[0.2, 0.85], [-0.2, -0.85]]]))
  };
  const photo = new Float32Array(N * 3), neon = new Float32Array(N * 3), info = new Float32Array(N * 4), off = new Float32Array(N * 2);
  const pal = [[0.55, 0.55, 1], [0.18, 0.84, 0.94], [0.24, 0.86, 0.6]];
  pts.forEach((p, i) => { photo.set(p.rgb, i * 3); neon.set(pal[i % 3], i * 3); info.set([rnd(i + 3), p.kind, p.size, p.eye], i * 4); off.set([p.ox, p.oy], i * 2); });

  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `precision highp float;
  attribute vec3 a,b,photo,neon;attribute vec4 info;attribute vec2 eo;
  uniform float m,t,size,pa,pb,lift,smile,brow,roll,boom;uniform vec2 res,off,mouse,scale,rot,gaze,blink;varying vec4 c;
  const float U=2.3/132.;
  void main(){float s=info.x,kd=info.y;float k=smoothstep(0.,1.,clamp(m*1.6-s*.6,0.,1.));float ph=mix(pa,pb,k);
  vec3 p=mix(a,b,k);float burst=sin(k*3.1416);
  p+=burst*.55*vec3(sin(s*40.),cos(s*57.),sin(s*23.));
  float show=1.;
  if(ph>.5){
    float bl=info.w<.5?blink.x:blink.y;float open=max(1.-bl,.04);
    if(kd>5.5){p.y+=lift*23.*U;p.z+=lift*.1;show=1.;}
    else if(kd>4.5){p.y+=(brow*1.4+smile*.5)*U;show=lift;}
    else if(kd>3.5){float q=eo.x/5.7;p.xy+=vec2(eo.x,(2.05*open-1.1*(1.-open))*(1.-q*q)-eo.y*.8)*U;show=lift;}
    else if(kd>2.5){vec2 e=eo+gaze*vec2(2.1,.75);float q=e.x/5.4;float h=2.15*open*(1.-q*q);p.xy+=vec2(e.x,-e.y)*U;show=abs(e.y)<h&&abs(e.x)<5.4?lift:0.;}
    else if(kd>1.5){p.xy+=vec2(eo.x,-eo.y*open)*U;show=open<.15?0.:lift;}
    else if(kd>.5)show=lift;
    else{
      vec2 cl=vec2((59.5/132.-.5)*2.3,(.5-65.8/132.)*2.3),cr=vec2((74.5/132.-.5)*2.3,(.5-64.6/132.)*2.3);
      float dl=length((p.xy-cl)/vec2(6.,4.5)/U),dr=length((p.xy-cr)/vec2(6.,4.5)/U);
      p.xy+=smile*U*(vec2(-1.7,2.3)*exp(-dl*dl)+vec2(1.7,2.3)*exp(-dr*dr));
    }
    p.xy+=boom*.5*vec2(sin(s*61.),cos(s*83.));
  }
  p.xy+=mix(.012,.0015,ph)*vec2(sin(t*1.3+s*30.),cos(t*1.1+s*50.));
  float ry=mix(sin(t*.35)*.55,rot.x*.42,ph),rx=mix(rot.y*.25,rot.y*.22,ph),rz=roll*ph;
  p.z+=ph*(.22-.22*dot(p.xy,p.xy)*.4);
  p.xy=mat2(cos(rz),-sin(rz),sin(rz),cos(rz))*p.xy;
  p.xz=mat2(cos(ry),-sin(ry),sin(ry),cos(ry))*p.xz;p.yz=mat2(cos(rx),-sin(rx),sin(rx),cos(rx))*p.yz;
  vec2 q=p.xy/(1.+p.z*.22)*scale+off;vec2 d=q-mouse;d.x*=res.x/res.y;float l=length(d);q+=normalize(d+1e-4)*vec2(res.y/res.x,1.)*.09*exp(-l*l*38.)*(1.-ph);
  gl_Position=vec4(q,0.,1.);gl_PointSize=max(1.,size*mix(.8+.5*s,info.z*1.28,ph)*(1.-p.z*.2));c=vec4(mix(neon,photo,ph),mix(.7,1.,ph)*mix(1.,show,ph));
  if(c.a<.02)gl_Position=vec4(9.);}`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 c;uniform float al;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c.rgb,c.a*al*smoothstep(.5,.34,d));}'));
  gl.linkProgram(pr); gl.useProgram(pr);
  const u = Object.fromEntries(['m', 't', 'size', 'pa', 'pb', 'res', 'off', 'mouse', 'scale', 'rot', 'al', 'lift', 'smile', 'brow', 'roll', 'boom', 'gaze', 'blink'].map(n => [n, gl.getUniformLocation(pr, n)]));
  const buf = (name, size, data) => { const b = gl.createBuffer(), l = gl.getAttribLocation(pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); return b; };
  let from = 'portrait', to = 'portrait', m = 1;
  const A = buf('a', 3, shapes.portrait), B = buf('b', 3, shapes.portrait);
  buf('photo', 3, photo); buf('neon', 3, neon); buf('info', 4, info); buf('eo', 2, off);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  let W, H, dpr, mx = 9, my = 9, rx = 0, ry = 0, last = 0, wide, cur = null, unit, cx, cy;
  const hero = $('#top'), face = $('#face'), bubble = $('#bubble');
  const fit = () => {
    dpr = Math.min(2, devicePixelRatio || 1); W = document.documentElement.clientWidth; H = innerHeight; wide = W > 736;
    cv.width = innerWidth * dpr; cv.height = H * dpr; W = innerWidth; gl.viewport(0, 0, cv.width, cv.height);
    unit = wide ? Math.min(W * 0.205, H * 0.4) : Math.min(W * 0.4, H * 0.23);
    cx = wide ? Math.min(W * 0.76, W / 2 + 350) : W / 2; cy = wide ? H * 0.5 : Math.min(W * 0.46, 190) + 60;
    // Hit area over the head and shoulders, in hero coordinates
    const h = hero.getBoundingClientRect();
    Object.assign(face.style, { left: cx - h.left - unit * 0.75 + 'px', top: cy - (h.top + scrollY) - unit * 1.1 + 'px', width: unit * 1.5 + 'px', height: unit * 2 + 'px' });
  };
  fit(); addEventListener('resize', fit); addEventListener('load', fit);

  // Reactions
  const st = { lift: 0, vl: 0, smile: 0, brow: 0, roll: 0, boom: 0, gx: 0, gy: 0, b0: 0, b1: 0 };
  let awake = false, wink = 0, nextBlink = 0, blinkAt = -9, nod = 0, says = 0, sayT, offT;
  const lines = ['Hi, I’m Madan!', 'Nice to meet you', 'My agents write tests too', 'Let’s build something'];
  const say = t => { bubble.textContent = t; bubble.classList.add('show'); clearTimeout(sayT); sayT = setTimeout(() => bubble.classList.remove('show'), 2200); };
  const wake = on => { if (on === awake) return; awake = on; if (on) { nextBlink = performance.now() + 1400; say(lines[0]); } else bubble.classList.remove('show'); };
  if (!calm) {
    face.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { clearTimeout(offT); wake(true); } });
    face.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') offT = setTimeout(() => wake(false), 500); });
    face.addEventListener('click', () => {
      clearTimeout(offT); wake(true);
      wink = performance.now(); st.boom = 0.03; says = (says + 1) % lines.length; say(lines[says]);
      if (matchMedia('(hover: none)').matches) offT = setTimeout(() => wake(false), 5000);
    });
    // Say hello once so visitors find the interaction
    setTimeout(() => { if (scrollY < 200 && !awake) { wake(true); offT = setTimeout(() => wake(false), 4200); } }, 1800);
  }
  addEventListener('pointermove', e => { mx = e.clientX / W * 2 - 1; my = 1 - e.clientY / H * 2; }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mx = my = 9; });

  const go = s => {
    if (s === to) return;
    if (m < 0.5) return void setTimeout(() => cur && go(cur.dataset.shape), 300);
    from = to; to = s; m = calm ? 1 : 0;
    gl.bindBuffer(gl.ARRAY_BUFFER, A); gl.bufferData(gl.ARRAY_BUFFER, shapes[from], gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, B); gl.bufferData(gl.ARRAY_BUFFER, shapes[to], gl.DYNAMIC_DRAW);
  };
  const secs = $$('[data-shape]'), clamp = v => Math.max(-1, Math.min(1, v));
  const draw = ms => {
    if (!calm) requestAnimationFrame(draw);
    const dt = Math.min(0.05, (ms - last) / 1000) || 0.016; last = ms;
    const mid = H * 0.45, s = secs.find(x => { const b = x.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; });
    if (s && s !== cur) { cur = s; $$('a', nav).forEach(a => a.classList.toggle('on', a.hash === '#' + s.id)); go(s.dataset.shape); }
    m = Math.min(1, m + dt / 1.5);
    const isHero = scrollY < hero.offsetHeight * 0.6, e = 1 - Math.exp(-dt * 9);
    const fy = cy - (wide ? 0 : scrollY * 0.9), away = mx > 2;
    // Pointer relative to the eyes; with no pointer the eyes wander
    const ex = away ? Math.sin(ms / 900) * 0.7 : clamp(((mx + 1) / 2 * W - cx) / unit / 0.7), ey = away ? Math.sin(ms / 1400) * 0.3 : clamp(((1 - my) / 2 * H - (fy - unit * 0.33)) / unit / 0.7);
    st.vl += ((awake ? 1 : 0) - st.lift) * 150 * dt - st.vl * 13 * dt; st.lift += st.vl * dt;
    st.gx += (ex - st.gx) * e; st.gy += (ey - st.gy) * e;
    const w = ms - wink < 650;
    st.smile += ((awake ? (w ? 1.25 : 0.75) : 0) - st.smile) * e;
    st.brow += ((awake ? -st.gy + (w ? 0.8 : 0) : 0) - st.brow) * e;
    st.roll += ((awake ? Math.sin(ms / 1100) * 0.025 + (w ? 0.1 : 0) : 0) - st.roll) * e * 0.6;
    st.boom *= Math.exp(-dt * 7);
    if (awake && ms > nextBlink) { blinkAt = ms; nextBlink = ms + 1800 + Math.random() * 2600; }
    const bp = (ms - blinkAt) / 170, bl = bp < 1 ? Math.sin(Math.PI * bp) : 0;
    st.b1 += ((w ? 1 : 0) - st.b1) * (1 - Math.exp(-dt * 22));
    const tx = away ? 0 : clamp(ex), ty = away ? 0 : clamp(ey);
    rx += (tx - rx) * 0.07; ry += (ty - ry) * 0.07;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.m, m); gl.uniform1f(u.t, calm ? 0 : ms / 1000);
    gl.uniform1f(u.pa, from === 'portrait' ? 1 : 0); gl.uniform1f(u.pb, to === 'portrait' ? 1 : 0);
    gl.uniform1f(u.size, unit * 2.3 / 132 * dpr * 1.35);
    gl.uniform2f(u.res, W, H); gl.uniform2f(u.scale, unit * 2 / W, unit * 2 / H);
    gl.uniform2f(u.off, cx / W * 2 - 1, 1 - (isHero ? fy : cy) / H * 2);
    gl.uniform2f(u.mouse, mx, my); gl.uniform2f(u.rot, rx, ry);
    gl.uniform1f(u.lift, Math.max(0, Math.min(1.15, st.lift))); gl.uniform1f(u.smile, st.smile); gl.uniform1f(u.brow, st.brow); gl.uniform1f(u.roll, st.roll); gl.uniform1f(u.boom, st.boom);
    gl.uniform2f(u.gaze, st.gx, st.gy); gl.uniform2f(u.blink, bl, Math.max(bl, st.b1));
    gl.uniform1f(u.al, isHero ? 1 : wide ? 0.4 : 0.16);
    gl.drawArrays(gl.POINTS, 0, N);
  };
  requestAnimationFrame(draw);
  if (calm) addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
})();
