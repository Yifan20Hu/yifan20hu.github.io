"""Build the offline edition: every page of docs/ in one self-contained HTML file.

The published site has one page per file (index.html, research.html, ...). This
script puts each page's <div class="view"> into one file, turns links between
pages into hashes (research.html#rl -> #rl, people.html -> #team), and inlines
the CSS, data, JS and images. script.js sees several views and switches between
them by the address hash.

An image used more than once is embedded once; later copies take their source
from the first through a two-line script.

Usage: python3 scripts/build_offline.py docs <output.html>
Needs Pillow (pip install pillow).
"""
import base64, io, re, sys
from pathlib import Path
from PIL import Image

docs, out = Path(sys.argv[1]), Path(sys.argv[2])
# Page files in navigation order; the view id is in each file.
FILES = ['index.html', 'research.html', 'publications.html', 'people.html', 'teaching.html',
         'course-regression-analysis.html', 'course-data-mining.html', 'course-optimization-for-data-science.html',
         'talks.html', 'about.html', 'blog.html', 'working-with-us.html']

def data_uri(rel):
    path = docs / rel
    if path.suffix == '.svg':
        return 'data:image/svg+xml;base64,' + base64.b64encode(path.read_bytes()).decode()
    img = Image.open(path)
    if img.mode not in ('RGB', 'L'):
        bg = Image.new('RGB', img.size, (255, 255, 255))
        bg.paste(img, mask=img.convert('RGBA').split()[-1])
        img = bg
    scale = max(192 / img.width, 224 / img.height) if 'people/' in rel else min(1, 840 / img.width)
    if scale < 1:
        img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    buf = io.BytesIO()
    img.convert('RGB').save(buf, 'JPEG', quality=84, optimize=True, progressive=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()

view_of, views = {}, []
for name in FILES:
    page = (docs / name).read_text(encoding='utf-8')
    main = re.search(r'  <main id="main">\n(.*?)  </main>\n', page, re.S).group(1)
    view_of[name] = re.search(r'<div class="view" id="([^"]+)"', main).group(1)
    views.append(main)

html = (docs / 'index.html').read_text(encoding='utf-8')
html = re.sub(r'(  <main id="main">\n).*?(  </main>\n)', lambda m: m.group(1) + ''.join(views) + m.group(2), html, flags=re.S)
html = html.replace('<html lang="en" data-view="home">', '<html lang="en">')
html = html.replace("<script>document.documentElement.classList.add('js');</script>",
                    "<script>document.documentElement.classList.add('js');document.documentElement.dataset.view=location.hash.slice(1)||'home';</script>")
html = re.sub(r'  <!-- One page per file\.[^\n]*-->', '  <!-- Offline edition: every page is a view in this file; the hash names the page (#research). -->', html)
html = re.sub(r'\s*<(?:link rel="canonical"|meta property="og:)[^>]*>', '', html)
html = re.sub(r'\s*<script type="application/ld\+json">.*?</script>', '', html, flags=re.S)
def link(m):
    file, anchor = m.group(1), m.group(2)
    return f'href="#{anchor or view_of[file]}"'
html = re.sub(r'href="(' + '|'.join(map(re.escape, FILES)) + r')(?:#([^"]+))?"', link, html)

css = (docs / 'styles.css').read_text(encoding='utf-8')
js = (docs / 'script.js').read_text(encoding='utf-8')
data = (docs / 'data.js').read_text(encoding='utf-8')
html = re.sub(r'\s*<link rel="preload"[^>]*>', '', html)
html = re.sub(r'<link rel="stylesheet" href="styles\.css[^"]*">', lambda m: '<style>\n' + css + '\n  </style>', html)
html = re.sub(r'\s*<script src="(?:data|script)\.js[^"]*" defer></script>', '', html)
cache, keys = {}, {}
def sub(m):
    attr, rel = m.group(1), m.group(2)
    if rel in cache and attr == 'src':
        return f'data-same-image="{keys[rel]}"'
    cache.setdefault(rel, data_uri(rel))
    keys.setdefault(rel, f'img{len(keys) + 1}')
    extra = f' data-src-key="{keys[rel]}"' if attr == 'src' else ''
    return f'{attr}="{cache[rel]}"{extra}'
html = re.sub(r'(src|href)="(assets/[^"]+\.(?:jpe?g|png|svg))"', sub, html)
same = ("document.querySelectorAll('img[data-same-image]').forEach((img) => {"
        " img.src = document.querySelector(`img[data-src-key=\"${img.dataset.sameImage}\"]`).src; });")
html = html.replace('</body>', '<script>\n' + same + '\n</script>\n<script>\n' + data + '\n</script>\n<script>\n' + js + '\n</script>\n</body>')
out.write_text(html, encoding='utf-8')

ids = re.findall(r'\bid="([^"]+)"', html)
relative = re.findall(r'(?:href|src)="(?!https?:|#|data:)([^"]+)"', html)
print(f'{out.name}: {len(html) / 1e6:.2f} MB, images embedded={len(cache)}, shared={html.count("data-same-image=")}, views={html.count("<div class=\"view\"")}, duplicate ids={len(ids) - len(set(ids))}, relative links={relative or "none"}')
