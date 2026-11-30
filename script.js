const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

$('#year').textContent = new Date().getFullYear();

// Theme
$('#theme-btn').addEventListener('click', () => {
  const root = document.documentElement;
  const current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = current === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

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
  'ai-stack': () => $('.skills dd').textContent,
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
