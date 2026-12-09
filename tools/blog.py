#!/usr/bin/env python3
"""Builds the portfolio blog from content/posts/*.md.

Only posts whose date has arrived (in India time) are published, so the daily GitHub Action can run this
script and each post appears on the site on its own day, at the same time it goes out on LinkedIn.

  python3 tools/blog.py                  build blog/ for today (IST)
  python3 tools/blog.py --until 2027-02-05   build as of a given date (for previews)
  python3 tools/blog.py --dump out.json  also write every post (published or not) with its LinkedIn text

Post format: a front-matter block between --- lines (key: value; poster is one line of JSON), then the body.
Body: blank-line paragraphs, "## " headings, "→ " bullet lines, "1. " numbered lines, ``` code fences,
"> " quotes, `code` and **bold** inline. The LinkedIn copy is made from the same body as plain text.
"""
import argparse, datetime as dt, html, json, re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, POSTERS, OUT = ROOT / 'content' / 'posts', ROOT / 'content' / 'posters', ROOT / 'blog'
SITE = 'https://madanaidev.github.io'
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
LINKEDIN_LIMIT = 3000


def parse(path):
    raw = path.read_text(encoding='utf-8')
    m = re.match(r'---\n(.*?)\n---\n(.*)', raw, re.S)
    if not m:
        raise SystemExit(f'{path.name}: missing front matter')
    meta = {}
    for line in m.group(1).splitlines():
        if line.strip():
            k, v = line.split(':', 1)
            meta[k.strip()] = v.strip()
    meta['poster'] = json.loads(meta['poster'])
    meta['day'] = int(meta['day'])
    meta['tags'] = [t.strip() for t in meta.get('tags', '').split(',') if t.strip()]
    meta['body'] = m.group(2).strip()
    meta['file'] = path.name
    return meta


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', t)
    t = re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)', r'<a href="\2" target="_blank" rel="noopener">\1</a>', t)
    return t


def blocks(body):
    out, cur, code = [], [], None
    for line in body.split('\n'):
        if code is not None:
            if line.startswith('```'):
                out.append(('code', '\n'.join(code))); code = None
            else:
                code.append(line)
            continue
        if line.startswith('```'):
            if cur: out.append(('text', cur)); cur = []
            code = []
        elif not line.strip():
            if cur: out.append(('text', cur)); cur = []
        else:
            cur.append(line)
    if cur: out.append(('text', cur))
    return out


def to_html(body):
    parts = []
    for kind, b in blocks(body):
        if kind == 'code':
            parts.append(f'<pre><code>{html.escape(b)}</code></pre>')
        elif b[0].startswith('## '):
            parts.append(f'<h2>{inline(b[0][3:])}</h2>')
            if b[1:]: parts.append('<p>' + '<br>'.join(inline(x) for x in b[1:]) + '</p>')
        elif all(x.startswith('→ ') for x in b):
            parts.append('<ul>' + ''.join(f'<li>{inline(x[2:])}</li>' for x in b) + '</ul>')
        elif all(re.match(r'\d+\. ', x) for x in b):
            parts.append('<ol>' + ''.join('<li>' + inline(re.sub(r'^\d+\. ', '', x)) + '</li>' for x in b) + '</ol>')
        elif all(x.startswith('> ') for x in b):
            parts.append('<blockquote>' + '<br>'.join(inline(x[2:]) for x in b) + '</blockquote>')
        else:
            parts.append('<p>' + '<br>'.join(inline(x) for x in b) + '</p>')
    return '\n'.join(parts)


def to_linkedin(p):
    paras = []
    for kind, b in blocks(p['body']):
        if kind == 'code':
            paras.append(b)
            continue
        lines = []
        for x in b:
            x = x[3:] if x.startswith('## ') else x[2:] if x.startswith('> ') else x
            x = re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)', r'\1', x)
            lines.append(x.replace('**', '').replace('`', ''))
        paras.append('\n'.join(lines))
    return '\n\n'.join(paras) + '\n\nThe full post and poster are also on my blog: link in the first comment.\n\n' + p['hashtags']


def page(title, desc, url, image, body, extra_head='', depth=1):
    up = '../' * depth
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:url" content="{url}">
<meta property="og:type" content="article">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="{image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{up}favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="Madan Kumawat: Build notes" href="{SITE}/blog/feed.xml">
<link rel="stylesheet" href="{up}blog/blog.css?v=1">
{extra_head}</head>
<body>
<header class="bar">
  <a class="me" href="{up}"><img src="{up}img/madan.jpg" alt="" width="36" height="36"><span>Madan Kumawat</span></a>
  <nav aria-label="Main"><a href="{up}">Portfolio</a><a href="{up}blog/">Blog</a><a class="cta" href="{up}#contact">Contact</a></nav>
</header>
{body}
<footer class="foot"><p>Jaipur, Rajasthan, India. © {dt.date.today().year} Madan Kumawat · <a href="{up}blog/feed.xml">RSS</a></p></footer>
</body>
</html>
'''


def fmt_date(d):
    return d.strftime('%-d %B %Y')


def read_minutes(p):
    return max(1, round(len(p['body'].split()) / 220))


def build(posts, until):
    live = [p for p in posts if p['date'] <= until]
    if OUT.exists():
        for d in OUT.iterdir():
            if d.is_dir():
                shutil.rmtree(d)
            elif d.name not in ('blog.css',):
                d.unlink()
    (OUT / 'img').mkdir(parents=True, exist_ok=True)
    for i, p in enumerate(live):
        url = f'{SITE}/blog/{p["slug"]}/'
        poster = POSTERS / f'{p["day"]:02d}-{p["slug"]}.jpg'
        if poster.exists():
            shutil.copy(poster, OUT / 'img' / f'{p["slug"]}.jpg')
        img = f'{SITE}/blog/img/{p["slug"]}.jpg'
        prev_p, next_p = (live[i - 1] if i else None), (live[i + 1] if i + 1 < len(live) else None)
        nav = '<nav class="pn">' + (f'<a href="../{prev_p["slug"]}/"><small>Previous</small>{html.escape(prev_p["title"])}</a>' if prev_p else '<span></span>') + (f'<a class="nx" href="../{next_p["slug"]}/"><small>Next</small>{html.escape(next_p["title"])}</a>' if next_p else '') + '</nav>'
        share = 'https://www.linkedin.com/sharing/share-offsite/?url=' + url
        ld = json.dumps({'@context': 'https://schema.org', '@type': 'BlogPosting', 'headline': p['title'], 'description': p['summary'], 'image': img, 'datePublished': p['date'].isoformat(), 'author': {'@type': 'Person', 'name': 'Madan Kumawat', 'url': SITE + '/'}, 'mainEntityOfPage': url, 'keywords': ', '.join(p['tags'])})
        body = f'''<main class="post">
<article>
  <p class="meta"><a href="../">Build notes</a> · Day {p["day"]} · <time datetime="{p["date"].isoformat()}">{fmt_date(p["date"])}</time> · {read_minutes(p)} min read</p>
  <h1>{html.escape(p["title"])}</h1>
  <p class="tags">{''.join(f'<span>{html.escape(t)}</span>' for t in p["tags"])}</p>
  <img class="poster" src="../img/{p["slug"]}.jpg" width="1080" height="1350" alt="Poster: {html.escape(p["title"])}">
  <div class="prose">
{to_html(p["body"])}
  </div>
  <div class="share"><a class="btn" href="{share}" target="_blank" rel="noopener">Share on LinkedIn</a><a class="btn" href="https://www.linkedin.com/in/madankumawat/" target="_blank" rel="noopener">Follow me on LinkedIn</a></div>
  <aside class="hire"><h2>Hiring for AI, full-stack or mobile?</h2><p>I’m a senior iOS and full-stack developer and technical lead with 10+ years in production. I’m open to architect, staff engineer, technical lead and hands-on roles.</p><a class="btn fill" href="../../#contact">Get in touch</a></aside>
</article>
{nav}
</main>'''
        d = OUT / p['slug']; d.mkdir(parents=True, exist_ok=True)
        (d / 'index.html').write_text(page(p['title'] + ' | Madan Kumawat', p['summary'], url, img, body, f'<script type="application/ld+json">{ld}</script>\n', depth=2), encoding='utf-8')
    # Index, newest first
    cards = []
    for i, p in enumerate(reversed(live)):
        load = 'loading="eager" fetchpriority="high"' if i < 2 else 'loading="lazy"'
        cards.append(f'''<li data-tags="{html.escape('|'.join(p["tags"]))}"><a href="{p["slug"]}/"><img src="img/{p["slug"]}.jpg" width="1080" height="1350" alt="" {load}><div><p class="meta">Day {p["day"]} · {fmt_date(p["date"])} · {read_minutes(p)} min</p><h2>{html.escape(p["title"])}</h2><p>{html.escape(p["summary"])}</p></div></a></li>''')
    # Filter chips for the most-used topics only; every tag still shows on its post
    from collections import Counter
    count = Counter(t for p in live for t in p['tags'])
    tags = [t for t, _ in sorted(count.items(), key=lambda x: (-x[1], x[0]))[:12]]
    chips = '<button type="button" class="on" data-tag="">All</button>' + ''.join(f'<button type="button" data-tag="{html.escape(t)}">{html.escape(t)}</button>' for t in tags)
    body = f'''<main class="index">
  <h1>Build notes</h1>
  <p class="lead">One post a day on what I build and how: AI agents, iOS, full-stack and leading delivery. The same notes go out on <a href="https://www.linkedin.com/in/madankumawat/" target="_blank" rel="noopener">LinkedIn</a>.</p>
  <div class="chips" role="group" aria-label="Filter by topic">{chips}</div>
  <ul class="cards" id="cards">{''.join(cards) or '<li class="empty">The first post arrives soon.</li>'}</ul>
</main>
<script>
document.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => {{
  document.querySelectorAll('.chips button').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('#cards li[data-tags]').forEach(li => {{ li.hidden = !!b.dataset.tag && !li.dataset.tags.split('|').includes(b.dataset.tag); }});
}}));
</script>'''
    (OUT / 'index.html').write_text(page('Build notes | Madan Kumawat', 'Daily posts on AI agents, iOS, full-stack engineering and technical leadership by Madan Kumawat.', SITE + '/blog/', f'{SITE}/blog/img/{live[-1]["slug"]}.jpg' if live else SITE + '/img/share.png', body), encoding='utf-8')
    # RSS feed
    items = ''.join(f'<item><title>{html.escape(p["title"])}</title><link>{SITE}/blog/{p["slug"]}/</link><guid>{SITE}/blog/{p["slug"]}/</guid><pubDate>{dt.datetime.combine(p["date"], dt.time(19, 30), IST).strftime("%a, %d %b %Y %H:%M:%S %z")}</pubDate><description>{html.escape(p["summary"])}</description></item>' for p in reversed(live))
    (OUT / 'feed.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Madan Kumawat: Build notes</title><link>{SITE}/blog/</link><description>Daily posts on AI agents, iOS and full-stack engineering.</description>{items}</channel></rss>\n', encoding='utf-8')
    # Sitemap
    urls = [(SITE + '/', until), (SITE + '/resume.html', until), (SITE + '/Madan_Kumawat_Resume.pdf', until), (SITE + '/blog/', until)] + [(f'{SITE}/blog/{p["slug"]}/', p['date']) for p in live]
    (ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{u}</loc><lastmod>{d.isoformat()}</lastmod></url>\n' for u, d in urls) + '</urlset>\n', encoding='utf-8')
    return live


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--until', help='publish posts dated up to this day (YYYY-MM-DD); default: today in India')
    ap.add_argument('--dump', help='write all posts, with LinkedIn text, to this JSON file')
    a = ap.parse_args()
    start = dt.date.fromisoformat((ROOT / 'content' / 'START').read_text().strip())
    posts = sorted((parse(f) for f in SRC.glob('*.md')), key=lambda p: p['day'])
    problems = []
    for p in posts:
        p['date'] = start + dt.timedelta(days=p['day'] - 1)
        p['linkedin'] = to_linkedin(p)
        if len(p['linkedin']) > LINKEDIN_LIMIT:
            problems.append(f'{p["file"]}: LinkedIn text is {len(p["linkedin"])} characters (limit {LINKEDIN_LIMIT})')
        if re.search(r'\bHART\b', p['body'] + p['title'] + json.dumps(p['poster'])):
            problems.append(f'{p["file"]}: mentions HART')
    days = [p['day'] for p in posts]
    if len(set(days)) != len(days):
        problems.append('duplicate day numbers')
    if problems:
        raise SystemExit('\n'.join(problems))
    until = dt.date.fromisoformat(a.until) if a.until else dt.datetime.now(IST).date()
    live = build(posts, until)
    if a.dump:
        Path(a.dump).write_text(json.dumps([{k: (v.isoformat() if isinstance(v, dt.date) else v) for k, v in p.items()} | {'url': f'{SITE}/blog/{p["slug"]}/'} for p in posts], ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'{len(posts)} posts, {len(live)} published up to {until}')


if __name__ == '__main__':
    main()
