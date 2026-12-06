#!/usr/bin/env bash
set -euo pipefail
# Run only inside a disposable CI checkout; preparation changes local source files.
cd "$(dirname "$0")/.."
python3 - <<'PY'
from pathlib import Path
p = Path('next.config.ts')
s = p.read_text()
before = 'export default withPWA(nextConfig);'
assert s.count(before) == 1
s = s.replace(before, '''const { headers, redirects, skipTrailingSlashRedirect, ...staticConfig } = nextConfig;
export default withPWA({ ...staticConfig, output: 'export', images: { ...staticConfig.images, unoptimized: true } });''')
p.write_text(s)
# Redirects and hard 404 handling must be implemented at the Cloudflare edge.
Path('src/middleware.ts').unlink()
Path('src/app/author/[[...slug]]/page.tsx').unlink()
for name in ('opengraph-image.tsx', 'twitter-image.tsx'):
    p = Path('src/app') / name
    s = p.read_text()
    s = s.replace("export const runtime = 'edge';", "export const dynamic = 'force-static';")
    p.write_text(s)
for name in ('robots.ts', 'sitemap.ts'):
    p = Path('src/app') / name
    p.write_text(p.read_text() + "\nexport const dynamic = 'force-static';\n")
PY
NEXT_PUBLIC_SITE_URL=https://unicodekruti.com npm run build
python3 - <<'PY'
from pathlib import Path
import re
from html.parser import HTMLParser
import xml.etree.ElementTree as ET
routes = re.findall(r"href: '([^']+)'", Path('src/lib/site.ts').read_text().split('export const ALL_ROUTES = [',1)[1].split('] as const;',1)[0])
assert len(routes)==17, routes
class CanonicalParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonicals=[]
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        if tag=='link' and attrs.get('rel')=='canonical':
            self.canonicals.append(attrs.get('href'))
for route in routes:
    p=Path('out') / route.strip('/') / 'index.html'
    assert p.is_file(), f'Missing {route}'
    html=p.read_text()
    parser=CanonicalParser()
    parser.feed(html)
    assert parser.canonicals==['https://unicodekruti.com'+route], (route, parser.canonicals)
    print('PASS',route,p.stat().st_size)
for name in ('robots.txt','sitemap.xml','404.html'):
    assert (Path('out') / name).is_file(), name
assert 'https://unicodekruti.com/sitemap.xml' in Path('out/robots.txt').read_text()
root=ET.parse('out/sitemap.xml').getroot()
urls=[x.text for x in root.findall('{*}url/{*}loc')]
assert len(urls)==11, urls
assert 'https://unicodekruti.com/krutidev-010-to-unicode-converter/' not in urls
assert not Path('out/krutidev-010-to-unicode-converter/index.html').exists(), 'Retired page still exported'
assert all(u.startswith('https://unicodekruti.com/') for u in urls)
print('PASS sitemap, robots and 404 artifact; HTTP routing, security headers, PWA and functionality still require separate checks')
PY
node scripts/prepare-cloudflare.mjs
