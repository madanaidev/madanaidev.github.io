const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let early = null;
addEventListener('pointermove', e => { if (e.pointerType !== 'touch') early = [e.clientX, e.clientY]; }, { passive: true });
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
  $('#sheet-links').replaceChildren(...(li.dataset.links ? li.dataset.links.split(';') : []).map(x => {
    const [label, url] = x.split('|'), a = document.createElement('a');
    a.className = 'btn sm'; a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = label;
    return a;
  }));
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

// Orbit: sphere, labels around the portrait, code rain
{
  const box = $('#orbit'), cv = $('#orbit-canvas'), g = cv.getContext('2d'), sats = $$('.sats li');
  const N = 260, sphere = Array.from({ length: N }, (_, i) => {
    const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
  const links = [];
  sphere.forEach((a, i) => [8, 13, 21].forEach(k => { const b = sphere[i + k]; if (b && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) <= 0.34) links.push([i, i + k]); }));
  const rain = $('#rain'), rg = rain.getContext('2d', { willReadFrequently: true });
  let W = 0, mx = 0, my = 0, tx = 0, ty = 0, visible = true, drops = [], lastRain = 0, lastT = -99;
  const size = () => {
    W = box.clientWidth; const d = Math.min(1.5, devicePixelRatio || 1);
    cv.width = cv.height = W * d; g.setTransform(d, 0, 0, d, 0, 0);
    rain.width = rain.height = W / 2; drops = Array.from({ length: Math.ceil(W / 20) }, () => Math.random() * W / 14);
  };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(box);
  const frame = t => {
    if (!calm) requestAnimationFrame(frame);
    if (!visible || t - lastT < 30) return;
    lastT = t;
    mx += (tx - mx) * 0.1; my += (ty - my) * 0.1;
    const ay = t / 5200 + mx * 1.2, ax = 0.35 + my * 0.9, C = W / 2, R = W * 0.42;
    const p = sphere.map(([x, y, z]) => {
      const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = z * Math.cos(ay) - x * Math.sin(ay);
      return [x1, y * Math.cos(ax) - z1 * Math.sin(ax), y * Math.sin(ax) + z1 * Math.cos(ax)];
    });
    g.clearRect(0, 0, W, W); g.lineWidth = 1;
    // Links are batched into four brightness levels, dots into six groups
    const levels = [[], [], [], []], dots = [[], [], [], [], [], []];
    for (const [i, k] of links) {
      const a = p[i], b = p[k];
      if (a[2] + b[2] > -0.6) levels[Math.min(3, (a[2] + 1) * 2 | 0)].push(a, b);
    }
    p.forEach((a, i) => dots[Math.min(2, (a[2] + 1) * 1.5 | 0) + (i % 3 ? 0 : 3)].push(a));
    levels.forEach((l, q) => {
      g.strokeStyle = `rgba(99,102,241,${0.16 + q * 0.1})`; g.beginPath();
      for (let i = 0; i < l.length; i += 2) { g.moveTo(C + l[i][0] * R, C + l[i][1] * R); g.lineTo(C + l[i + 1][0] * R, C + l[i + 1][1] * R); }
      g.stroke();
    });
    dots.forEach((l, q) => {
      const s = 2.4 + (q % 3) * 0.9; g.fillStyle = `rgba(${q < 3 ? '34,211,238' : '52,211,153'},${0.35 + (q % 3) * 0.3})`; g.beginPath();
      l.forEach(a => { g.moveTo(C + a[0] * R + s / 2, C + a[1] * R); g.arc(C + a[0] * R, C + a[1] * R, s / 2, 0, 6.3); });
      g.fill();
    });
    // Labels travel on a tilted ring that always stays clear of the face
    sats.forEach((el, i) => {
      const a = i / sats.length * Math.PI * 2 + t / 7500, z = Math.sin(a), s = 0.86 + 0.16 * (z + 1) / 2;
      el.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * W * 0.41}px,${z * W * 0.37}px) scale(${s})`;
      el.style.zIndex = z > 0 ? 8 : 2;
      el.style.opacity = 0.72 + 0.28 * (z + 1) / 2;
    });
    if (t - lastRain > 170) {
      lastRain = t; rg.fillStyle = 'rgba(5,6,15,.1)'; rg.fillRect(0, 0, W, W); rg.font = '7px monospace';
      drops.forEach((y, i) => { rg.fillStyle = i % 4 ? '#6366f1' : '#22d3ee'; rg.fillText(Math.random() > 0.5 ? '1' : '0', i * 10, y * 7); drops[i] = y * 14 > W && Math.random() > 0.97 ? 0 : y + 1; });
    }
  };
  requestAnimationFrame(frame);
}

// Living face: the real photo, split into face, eyes and sunglasses, then warped so the head turns,
// the mouth smiles and talks. Coordinates are on a 132-unit grid over the photo.
(async () => {
  const host = $('#face'), cv = $('#face-canvas'), bubble = $('#bubble');
  performance.mark('face0');
  const gl = !calm && window.PORTRAIT && cv.getContext('webgl', { antialias: true });
  const stop = () => cv.remove();
  if (!gl) return stop();
  const load = async src => { const i = new Image(); i.src = src; await i.decode(); return i; };
  let base, spec;
  try { [base, spec] = await Promise.all([load(window.PORTRAIT.base), load(window.PORTRAIT.glasses)]); } catch (e) { return stop(); }
  const Z = 460, u = Z / 132;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const EYES = [{ x: 55.6, y: 47.2, d: 0 }, { x: 76.2, y: 45.6, d: 0.2 }];
  // Only the eyes and brows are redrawn per frame, on a small patch: 46 x 24 units from (44, 34)
  const comp = mk(Math.round(46 * u), Math.round(24 * u)), cg = comp.getContext('2d', { willReadFrequently: true });
  const rnd = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
  function eye(e, open, gx, gy) {
    cg.save(); cg.translate(e.x * u, e.y * u); cg.scale(u, u); cg.lineCap = 'round';
    const w = 5.5, up = -4.1 * open + 0.9 * (1 - open), lo = 2.5 * open + 0.9 * (1 - open), side = e.x < 66 ? 1 : -1;
    const lid = () => { cg.beginPath(); cg.moveTo(-w, 0.25); cg.quadraticCurveTo(-0.3 * side, up, w, 0.1); };
    if (open > 0.1) {
      cg.save(); lid(); cg.quadraticCurveTo(0, lo, -w, 0.25); cg.clip();
      let f = cg.createLinearGradient(-w, 0, w, 0); f.addColorStop(0, '#b99f92'); f.addColorStop(0.3, '#efe5dd'); f.addColorStop(0.7, '#efe5dd'); f.addColorStop(1, '#b99f92');
      cg.fillStyle = f; cg.fillRect(-w, -4, w * 2, 8);
      const ix = gx * 1.9, iy = -0.2 + gy * 0.6;
      f = cg.createRadialGradient(ix, iy + 0.4, 0.3, ix, iy, 2.1); f.addColorStop(0, '#7a4a26'); f.addColorStop(0.65, '#472812'); f.addColorStop(1, '#160b06');
      cg.fillStyle = f; cg.beginPath(); cg.arc(ix, iy, 2.05, 0, 7); cg.fill();
      cg.fillStyle = '#060303'; cg.beginPath(); cg.arc(ix, iy, 0.92, 0, 7); cg.fill();
      cg.fillStyle = 'rgba(255,255,255,.95)'; cg.beginPath(); cg.arc(ix + 0.62, iy - 0.7, 0.4, 0, 7); cg.fill();
      cg.fillStyle = 'rgba(255,255,255,.35)'; cg.beginPath(); cg.arc(ix - 0.6, iy + 0.8, 0.3, 0, 7); cg.fill();
      f = cg.createLinearGradient(0, up / 2, 0, up / 2 + 1.9); f.addColorStop(0, 'rgba(30,12,6,.65)'); f.addColorStop(1, 'rgba(30,12,6,0)');
      cg.fillStyle = f; cg.fillRect(-w, -4, w * 2, 8);
      if (e.d) { cg.fillStyle = `rgba(40,20,12,${e.d})`; cg.fillRect(-w, -4, w * 2, 8); }
      cg.restore();
      cg.strokeStyle = 'rgba(70,32,20,.55)'; cg.lineWidth = 0.28; cg.beginPath(); cg.moveTo(-w, 0.25); cg.quadraticCurveTo(0, lo, w, 0.1); cg.stroke();
      cg.strokeStyle = 'rgba(70,32,20,.5)'; cg.lineWidth = 0.35; cg.beginPath(); cg.moveTo(-w * 0.9, -0.9); cg.quadraticCurveTo(-0.3 * side, up - 1.7, w * 0.92, -1); cg.stroke();
    }
    cg.strokeStyle = '#1a0f0b'; cg.lineWidth = 0.62; lid(); cg.stroke();
    cg.restore();
  }
  function brow(e, raise) {
    cg.save(); cg.translate(e.x * u, (e.y - raise) * u); cg.scale(u, u); cg.lineCap = 'round';
    const dir = e.x < 66 ? -1 : 1;
    for (let i = 0; i < 60; i++) {
      const t = i / 59, x = dir * (-5.6 + t * 13), y = -5.1 - Math.sin(Math.min(1, t * 1.15) * 2.4) * 1.5 + t * t * 1.3, th = 2.1 * (1 - t * 0.7);
      cg.strokeStyle = `rgba(${28 + rnd(i) * 22},${18 + rnd(i) * 12},14,${0.55 + rnd(i + 4) * 0.35})`; cg.lineWidth = 0.6;
      const o = (rnd(i + 9) - 0.5) * th; cg.beginPath(); cg.moveTo(x, y + o + 0.5); cg.lineTo(x + dir * 1.25, y + o - 0.35 + t * 0.7); cg.stroke();
    }
    cg.restore();
  }

  // Warp shader
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D tex,gls,eye;uniform vec2 rot,view;uniform float roll,smile,talk,breath,zoom,lift;
  float g(vec2 d){return exp(-dot(d,d));}
  vec4 glass(vec2 q){float k=1.+lift*.03,a=.02*lift;vec2 d=q-vec2(66.,46.-21.5*lift);d=mat2(cos(a),-sin(a),sin(a),cos(a))*d;d/=vec2(k,k*(1.-.1*lift));vec2 s=(d+vec2(66.,46.))/132.;return texture2D(gls,s);}
  vec3 face(vec2 q){vec3 c=texture2D(tex,clamp(q/132.,0.,1.)).rgb;
    vec2 e=(q-vec2(44.,34.))/vec2(46.,24.);if(lift>.02&&e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){vec4 p=texture2D(eye,e);c=c*(1.-p.a)+p.rgb;}
    float sh=.25*(glass(q-vec2(0.,1.4)).a+glass(q-vec2(.9,1.)).a+glass(q-vec2(-.9,1.)).a+glass(q-vec2(0.,2.2)).a);
    c*=1.-.2*smoothstep(.05,.4,lift)*sh;vec4 s=glass(q);return c*(1.-s.a)+s.rgb;}
  void main(){
    vec2 q=view+(v-.5)*zoom;                       // photo units
    q.y-=breath*smoothstep(70.,110.,q.y);
    float head=1.-smoothstep(72.,100.,q.y);
    head*=1.-smoothstep(.75,1.35,length((q-vec2(64.,44.))/vec2(30.,42.)));
    vec2 nk=vec2(66.,88.);vec2 d=q-nk;float a=-roll*head;q=nk+mat2(cos(a),-sin(a),sin(a),cos(a))*d;
    float depth=.55*head+.75*g((q-vec2(66.,48.))/vec2(17.,24.))+.35*g((q-vec2(66.5,53.))/vec2(5.,7.));
    q-=rot*depth*vec2(3.1,2.5)*head;
    // Talking: the lower lip drops and opens a soft, lens-shaped mouth. The opening and the pull on the
    // lower lip both fade to zero at the corners, so nothing outside the mouth is ever stretched or torn.
    float mx=(q.x-66.)/6.,px=max(0.,1.-mx*mx);px*=px;
    float lip=62.9-.12*(q.x-66.),open=talk*2.1*px,dy=q.y-lip,ml=0.;vec3 mouth=vec3(.13,.045,.04);
    if(dy>0.&&open>.01){
      if(dy<open){
        ml=smoothstep(0.,.55,dy)*smoothstep(0.,.55,open-dy)*smoothstep(0.,.3,px);
        mouth=mix(vec3(.4,.33,.3),mouth,smoothstep(0.,.45,dy/open))*(.6+.4*px);
        q.y=lip;
      } else q.y-=open*(1.-smoothstep(0.,20.,dy-open));
    }
    // Smile: corners go out and up, cheeks lift
    vec2 l=(q-vec2(60.6,63.8))/vec2(5.5,4.5),r=(q-vec2(71.4,62.4))/vec2(5.5,4.5);
    q-=smile*(vec2(-1.5,-2.1)*g(l)+vec2(1.5,-2.1)*g(r));
    q-=smile*vec2(0.,-.7)*(g((q-vec2(53.,56.))/vec2(6.,4.))+g((q-vec2(79.,55.))/vec2(6.,4.)));
    vec3 c=face(q);
    gl_FragColor=vec4(mix(c,mouth,ml),1.);
  }`));
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const pl = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(pl); gl.vertexAttribPointer(pl, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const texs = ['tex', 'gls', 'eye'].map((n, i) => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.uniform1i(gl.getUniformLocation(pr, n), i);
    if (i < 2) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i ? spec : base);
    return t;
  });
  const un = Object.fromEntries(['rot', 'view', 'roll', 'smile', 'talk', 'breath', 'zoom', 'lift'].map(n => [n, gl.getUniformLocation(pr, n)]));
  const fit = () => { const s = Math.round(host.clientWidth * Math.min(2, devicePixelRatio || 1)); cv.width = cv.height = s; gl.viewport(0, 0, s, s); };
  fit(); addEventListener('resize', fit);

  // Behaviour
  const S = { act: 0, lift: 0, v: 0, gx: 0, gy: 0, rx: 0, ry: 0, roll: 0, smile: 0, brow: 0, talk: 0, b1: 0 };
  let hover = false, awakeUntil = 0, wink = -9e9, talkUntil = 0, nextBlink = 0, blinkAt = -9e9, nextShow = 0, li = -1, mx = early && early[0], my = early && early[1], visible = true, sayT, last = 0;
  // Voice: Madan's own recordings (audio/*.mp3). The portrait plays a greeting and then the intro clips, once each
  // per visit; resting the pointer on a section for a second plays that section's clip once. Further down the page a
  // small face in the corner speaks instead. Browsers that block sound until the visitor interacts get it on the
  // first click, tap or key press anywhere. The mouth follows the loudness of the recording.
  const HERO = [['hello-' + (Math.random() < 0.5 ? 'a' : 'b'), 'Hi, I’m Madan! Welcome to my portfolio.'], ['top-a', 'I build AI agents that ship software, and the apps they run on.'], ['top-b', 'Over ten years in iOS and full-stack, now building multi-agent AI.']];
  const SECTIONS = { adlc: [['adlc-a', 'This is my agentic development life cycle. Press Run and watch the agents take a requirement all the way to tested code.'], ['adlc-b', 'My agents review requirements, create Jira tickets, write the code, and test it.']] };
  const QUIET = ['Hi, I’m Madan!', 'Nice to meet you', 'I build AI agents', 'Let’s build something'];
  const vbtn = $('#voice'), mini = $('#mini'), mbub = $('#mini-bubble'), audio = new Audio();
  audio.preload = 'none';
  let voiceOn = localStorage.getItem('voice') !== 'off', spoke = false, clipOn = false, pending = null, ac = null, an = null, buf = null, heroQ = HERO.slice(), saidAt = -9e9;
  const played = {};
  const voiceUI = () => { const l = voiceOn ? 'Turn off voice' : 'Turn on voice'; vbtn.setAttribute('aria-pressed', voiceOn); vbtn.setAttribute('aria-label', l); vbtn.title = l; };
  vbtn.hidden = false; voiceUI();
  const level = () => { if (!an) return -1; an.getFloatTimeDomainData(buf); let r = 0; for (const x of buf) r += x * x; return Math.sqrt(r / buf.length); };
  const unlockAudio = () => {
    if (ac || !window.AudioContext) return;
    try { ac = new AudioContext(); an = ac.createAnalyser(); an.fftSize = 1024; buf = new Float32Array(an.fftSize); ac.createMediaElementSource(audio).connect(an); an.connect(ac.destination); } catch (e) { ac = null; an = null; }
  };
  const bubbleOn = (text, ms) => { bubble.textContent = text; bubble.classList.add('show'); clearTimeout(sayT); sayT = setTimeout(() => bubble.classList.remove('show'), ms); };
  const stopClip = () => { audio.pause(); clipOn = false; talkUntil = Math.min(talkUntil, performance.now() + 60); mini.classList.remove('show'); bubble.classList.remove('show'); };
  // Plays one clip; the big portrait speaks it while on screen, the corner face takes over when it is not
  const playClip = ([file, text]) => {
    if (!voiceOn) return;
    if (ac && ac.state === 'suspended') ac.resume();
    audio.src = 'audio/' + file + '.mp3';
    audio.onended = audio.onerror = stopClip;
    audio.play().then(() => {
      clipOn = true; spoke = true; pending = null; talkUntil = performance.now() + 120000;
      awakeUntil = performance.now() + 2000; bubbleOn(text, 600000); mbub.textContent = text;
    }, () => { pending = [file, text]; if (visible) { bubbleOn(text, 2600); talkUntil = performance.now() + 420 + text.length * 40; } });
  };
  const say = (byTap) => {
    const t = performance.now(); if (t - saidAt < 600 || clipOn) return; saidAt = t;
    if (voiceOn && heroQ.length) return playClip(heroQ.shift());
    if (voiceOn && byTap) return playClip(HERO[Math.floor(Math.random() * HERO.length)]);
    li = (li + 1) % QUIET.length; bubbleOn(QUIET[li], 2600);
  };
  const first = e => {
    ['pointerdown', 'keydown'].forEach(n => removeEventListener(n, first, true));
    unlockAudio();
    if (!voiceOn || e.target.closest('#voice')) return;
    setTimeout(() => { if (pending) playClip(pending); else if (!spoke && !clipOn) { awakeUntil = performance.now() + 4500; saidAt = -9e9; say(); } }, 0);
  };
  ['pointerdown', 'keydown'].forEach(n => addEventListener(n, first, true));
  host.addEventListener('click', () => { const t = performance.now(); awakeUntil = t + 4500; wink = t; say(true); });
  vbtn.addEventListener('click', () => {
    unlockAudio(); voiceOn = !voiceOn;
    localStorage.setItem('voice', voiceOn ? 'on' : 'off'); voiceUI();
    if (voiceOn) { awakeUntil = performance.now() + 4500; saidAt = -9e9; say(true); } else stopClip();
  });
  $('#mini-stop').addEventListener('click', stopClip);
  // Section clips: the pointer rests on a section (or, on touch screens, the section fills most of the screen)
  let secAt = null, secSince = 0;
  const setSec = id => { if (id !== secAt) { secAt = id; secSince = performance.now(); } };
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { const sec = e.target.closest && e.target.closest('section[id]'); setSec(sec && sec.id); } }, { passive: true });
  if (matchMedia('(hover: none)').matches) {
    const vis = new Map();
    const io = new IntersectionObserver(es => { es.forEach(x => vis.set(x.target.id, x.intersectionRatio)); let best = null, r = 0.55; vis.forEach((v, k) => { if (v > r) { r = v; best = k; } }); setSec(best); }, { threshold: [0, 0.3, 0.55, 0.8, 1] });
    Object.keys(SECTIONS).forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
  }
  const sectionTick = t => {
    if (!voiceOn || clipOn || !secAt || played[secAt] || !SECTIONS[secAt] || t - secSince < 1000) return;
    if (!spoke && !pending) return;   // the greeting comes first
    const list = SECTIONS[secAt]; played[secAt] = true;
    playClip(list[Math.floor(Math.random() * list.length)]);
  };
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { mx = e.clientX; my = e.clientY; } }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mx = null; });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(host);
  nextShow = performance.now() + 1600; performance.measure('face-init', 'face0');
  const clamp = v => Math.max(-1, Math.min(1, v));
  const draw = t => {
    requestAnimationFrame(draw);
    sectionTick(t);
    const lv = clipOn ? level() : -1;
    mini.classList.toggle('show', clipOn && !visible);
    if (clipOn && !visible) mini.style.setProperty('--lv', lv < 0 ? (0.4 + 0.4 * Math.sin(t / 90)).toFixed(2) : Math.min(1, Math.max(0, (lv - 0.02) * 7)).toFixed(2));
    if (!visible) { last = t; return; }
    if (clipOn) awakeUntil = Math.max(awakeUntil, t + 1500);
    const dt = Math.min(0.25, (t - last) / 1000) || 0.016; last = t;
    // On its own, the face looks up and speaks every few seconds
    if (t > nextShow) { nextShow = t + 13000; if (!hover && !clipOn) { awakeUntil = t + 5200; say(); } }
    // Hover is read from the pointer position each frame, so it works even if the pointer was already there
    const hb = host.getBoundingClientRect(), over = mx !== null && Math.hypot(mx - hb.left - hb.width / 2, my - hb.top - hb.height / 2) < hb.width / 2;
    if (over && !hover) { hover = true; say(); } else if (!over && hover) { hover = false; awakeUntil = Math.max(awakeUntil, t + 900); }
    const awake = hover || t < awakeUntil, e = k => 1 - Math.exp(-dt * k);
    const b = host.getBoundingClientRect(), idle = mx === null;
    const gx = idle ? Math.sin(t / 1300) * 0.6 : clamp((mx - b.left - b.width / 2) / (b.width * 0.75)), gy = idle ? Math.sin(t / 1900) * 0.35 : clamp((my - b.top - b.height * 0.42) / (b.height * 0.75));
    for (let q = 0, n = Math.ceil(dt / 0.016), h = dt / n; q < n; q++) { S.v += ((awake ? 1 : 0) - S.lift) * 130 * h - S.v * 13 * h; S.lift += S.v * h; }
    const sway = Math.sin(t / 1700) * 0.16, talking = t < talkUntil, wk = t - wink < 600;
    // At rest the head eases back to the photo's own pose, then the canvas fades out so the original photo shows
    const live = awake || talking || t - wink < 1200;
    S.act += ((live ? 1 : 0) - S.act) * e(live ? 9 : 2.2);
    const a = S.act;
    S.gx += (gx - S.gx) * e(11); S.gy += (gy - S.gy) * e(11);
    S.rx += (a * clamp(gx * 0.95 + sway) - S.rx) * e(4); S.ry += (a * clamp(gy * 0.8 + Math.sin(t / 2300) * 0.12 + (talking ? Math.sin(t / 130) * 0.1 : 0)) - S.ry) * e(4);
    S.roll += (a * (Math.sin(t / 2100) * 0.022 + S.rx * 0.03 + (wk ? 0.07 : 0)) - S.roll) * e(5);
    S.smile += ((wk ? 1.2 : awake ? 0.75 : 0.12 * a) - S.smile) * e(6);
    S.brow += ((awake ? -S.gy * 0.7 + (wk || (talking && Math.sin(t / 260) > 0.4) ? 0.8 : 0) : 0) - S.brow) * e(9);
    S.talk += ((clipOn && lv >= 0 ? Math.min(1, Math.max(0, (lv - 0.02) * 7)) : talking ? 0.25 + 0.75 * Math.abs(Math.sin(t / 88) * Math.sin(t / 143 + 1)) : 0) - S.talk) * e(20);
    if (t > nextBlink) { blinkAt = t; nextBlink = t + 1900 + Math.random() * 2800; }
    const bp = (t - blinkAt) / 180, bl = bp < 1 ? Math.sin(Math.PI * bp) : 0;
    S.b1 += ((wk ? 1 : 0) - S.b1) * e(22);
    const lift = Math.max(0, Math.min(1.12, S.lift));
    const op = Math.min(1, Math.max(0, (a - 0.04) * 5, lift * 20));
    cv.style.opacity = op.toFixed(3);
    if (!op) return;

    if (lift > 0.02) {
      cg.setTransform(1, 0, 0, 1, 0, 0); cg.clearRect(0, 0, comp.width, comp.height); cg.setTransform(1, 0, 0, 1, -44 * u, -34 * u);
      EYES.forEach((q, i) => { eye(q, 1 - Math.max(bl, i ? S.b1 : 0), S.gx, S.gy); brow(q, S.brow); });
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, comp);
    }
    gl.uniform1f(un.lift, lift);
    gl.uniform2f(un.rot, S.rx, S.ry); gl.uniform2f(un.view, 65.5, 48); gl.uniform1f(un.zoom, 84);
    gl.uniform1f(un.roll, S.roll); gl.uniform1f(un.smile, S.smile); gl.uniform1f(un.talk, S.talk); gl.uniform1f(un.breath, Math.sin(t / 1300) * 0.5 * a);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  requestAnimationFrame(draw);
})();

// Particle field behind the sections (WebGL)
(() => {
  const cv = $('#fx'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false });
  if (!gl) return;
  const N = 6000, rnd = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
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
  const rim = [[-0.55, 1.1], [0.55, 1.1], [0.55, -1.1], [-0.55, -1.1], [-0.55, 1.1]];
  const shapes = {
    sphere: make(i => { const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r * 1.5, y * 1.5, Math.sin(a) * r * 1.5]; }),
    vee: make(strokes([[[-1.1, 0.9], [0, -0.9], [1.1, 0.9]]])),
    phone: make(strokes([rim, rim, [[-0.18, 0.95], [0.18, 0.95]]])),
    grid: make(i => { const c = i % 25, [x, y] = along([[-0.16, 0.16], [0.16, 0.16], [0.16, -0.16], [-0.16, -0.16], [-0.16, 0.16]], rnd(i + 2)); return [(c % 5 - 2) * 0.46 + x, (Math.floor(c / 5) - 2) * 0.46 + y, (rnd(i) - 0.5) * 0.1]; }),
    star: make(strokes([star])),
    helix: make((i, t) => { const a = t * 26 + (i % 2) * Math.PI, j = jit(i, 0.07); return [Math.cos(a) * 0.5 + j[0], (t - 0.5) * 2.4, Math.sin(a) * 0.5 + j[1]]; }),
    code: make(strokes([[[-0.55, 0.7], [-1.1, 0], [-0.55, -0.7]], [[0.55, 0.7], [1.1, 0], [0.55, -0.7]], [[0.2, 0.85], [-0.2, -0.85]]]))
  };
  const col = new Float32Array(N * 3), seed = new Float32Array(N), pal = [[0.55, 0.55, 1], [0.18, 0.84, 0.94], [0.24, 0.86, 0.6]];
  for (let i = 0; i < N; i++) { col.set(pal[i % 3], i * 3); seed[i] = rnd(i + 3); }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `precision highp float;attribute vec3 a,b,col;attribute float s;uniform float m,t,size;uniform vec2 res,off,mouse,scale;varying vec4 c;
  void main(){float k=smoothstep(0.,1.,clamp(m*1.6-s*.6,0.,1.));vec3 p=mix(a,b,k);float burst=sin(k*3.1416);p+=burst*.55*vec3(sin(s*40.),cos(s*57.),sin(s*23.));
  p.xy+=.012*vec2(sin(t*1.3+s*30.),cos(t*1.1+s*50.));float ry=sin(t*.35)*.55;p.xz=mat2(cos(ry),-sin(ry),sin(ry),cos(ry))*p.xz;
  vec2 q=p.xy/(1.+p.z*.22)*scale+off;vec2 d=q-mouse;d.x*=res.x/res.y;float l=length(d);q+=normalize(d+1e-4)*vec2(res.y/res.x,1.)*.09*exp(-l*l*38.);
  gl_Position=vec4(q,0.,1.);gl_PointSize=size*(.7+.6*s);c=vec4(col,.75);}`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 c;uniform float al;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c.rgb,c.a*al*smoothstep(.5,.3,d));}'));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const u = Object.fromEntries(['m', 't', 'size', 'res', 'off', 'mouse', 'scale', 'al'].map(n => [n, gl.getUniformLocation(pr, n)]));
  const buf = (name, size, data) => { const b = gl.createBuffer(), l = gl.getAttribLocation(pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); return b; };
  let from = 'sphere', to = 'sphere', m = 1;
  const A = buf('a', 3, shapes.sphere), B = buf('b', 3, shapes.sphere);
  buf('col', 3, col); buf('s', 1, seed);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  let W, H, dpr, mx = 9, my = 9, last = 0, wide, cur = null, al = 0, asleep = false;
  const fit = () => { dpr = 1; W = innerWidth; H = innerHeight; wide = W > 736; cv.width = W * dpr; cv.height = H * dpr; gl.viewport(0, 0, cv.width, cv.height); };
  fit(); addEventListener('resize', fit);
  addEventListener('pointermove', e => { mx = e.clientX / W * 2 - 1; my = 1 - e.clientY / H * 2; }, { passive: true });
  const go = s => {
    if (s === to) return;
    if (m < 0.5) return void setTimeout(() => cur && go(cur.dataset.shape), 300);
    from = to; to = s; m = calm ? 1 : 0;
    gl.bindBuffer(gl.ARRAY_BUFFER, A); gl.bufferData(gl.ARRAY_BUFFER, shapes[from], gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, B); gl.bufferData(gl.ARRAY_BUFFER, shapes[to], gl.DYNAMIC_DRAW);
  };
  const secs = $$('[data-shape]'), hero = $('#top');
  const draw = ms => {
    if (!calm) requestAnimationFrame(draw);
    const dt = Math.min(0.05, (ms - last) / 1000); last = ms;
    const mid = H * 0.45, s = secs.find(x => { const b = x.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; });
    if (s && s !== cur) { cur = s; $$('a', nav).forEach(a => a.classList.toggle('on', a.hash === '#' + s.id)); go(s.dataset.shape); }
    m = Math.min(1, m + dt / 1.5);
    // The hero has its own orbit, so the field stays out of its way
    al += ((scrollY < hero.offsetHeight * 0.5 ? 0 : wide ? 0.5 : 0.2) - al) * (calm ? 1 : 0.06);
    const unit = wide ? Math.min(W * 0.205, H * 0.4) : Math.min(W * 0.4, H * 0.23), cx = wide ? Math.min(W * 0.76, W / 2 + 350) : W / 2, cy = wide ? H * 0.5 : H * 0.3;
    if (al < 0.01) { if (!asleep) { asleep = true; gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); cv.style.visibility = 'hidden'; } return; }
    if (asleep) { asleep = false; cv.style.visibility = ''; }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.m, m); gl.uniform1f(u.t, calm ? 0 : ms / 1000); gl.uniform1f(u.size, unit * 0.021 * dpr);
    gl.uniform2f(u.res, W, H); gl.uniform2f(u.scale, unit * 2 / W, unit * 2 / H); gl.uniform2f(u.off, cx / W * 2 - 1, 1 - cy / H * 2);
    gl.uniform2f(u.mouse, mx, my); gl.uniform1f(u.al, al);
    gl.drawArrays(gl.POINTS, 0, N);
  };
  requestAnimationFrame(draw);
  if (calm) addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
})();
