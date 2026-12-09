"""Tell IndexNow search engines (Bing, Yandex, Seznam, Naver; Bing also feeds
DuckDuckGo, Yahoo and ChatGPT search) about every URL in sitemap.xml.

The key is the hex name of the .txt file at the site root that holds the same text."""
import json, pathlib, re, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOST = 'madanaidev.github.io'
keys = [p.stem for p in ROOT.glob('*.txt') if re.fullmatch(r'[0-9a-f]{32}', p.stem) and p.read_text().strip() == p.stem]
if not keys:
    sys.exit('No IndexNow key file found at the site root.')
key = keys[0]
urls = re.findall(r'<loc>([^<]+)</loc>', (ROOT / 'sitemap.xml').read_text())
body = json.dumps({'host': HOST, 'key': key, 'keyLocation': f'https://{HOST}/{key}.txt', 'urlList': urls}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, headers={'Content-Type': 'application/json; charset=utf-8'})
try:
    with urllib.request.urlopen(req, timeout=30) as r:
        print(f'IndexNow accepted {len(urls)} URLs: HTTP {r.status}')
except urllib.error.HTTPError as e:
    print(f'IndexNow answered HTTP {e.code}: {e.read().decode(errors="replace")[:300]}')
    sys.exit(0 if e.code in (200, 202) else 1)
