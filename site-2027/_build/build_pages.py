"""Builds the inner pages from index.html's head, header and footer.
Usage (from the site folder): python3 _build/build_pages.py _build/page_services.py
"""
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent  # the site folder
idx = (root/'index.html').read_text()
head = idx[:idx.index('</head>')]
body_start = idx[idx.index('<body>'):idx.index('</header>')+len('</header>')]
footer = idx[idx.index('<footer'):idx.index('</footer>')+len('</footer>')].replace('href="#checklist"','href="index.html#checklist"')
scripts = idx[idx.index('<script src="assets/vendor/gsap.min.js"'):idx.index('</body>')]
def page(fname, title, desc, current, main):
    h = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', head)
    h = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', h)
    h = re.sub(r'(<link rel="canonical" href="[^"]*/)(">)', lambda m: m.group(1) + fname + m.group(2), h)
    h = re.sub(r'(<meta property="og:url" content="[^"]*/)(">)', lambda m: m.group(1) + fname + m.group(2), h)
    h = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{title}">', h)
    h = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{desc}">', h)
    nav = body_start.replace(' aria-current="page"', '')
    nav = nav.replace(f'<a href="{current}">', f'<a href="{current}" aria-current="page">', 1)
    ft = footer
    H2 = '<h2>Less confusion. More confidence.</h2>'
    TOP = '<span>For dentists starting out</span>'
    closers = {
      'services.html': ('Not sure which stage you&rsquo;re at?', 'Services'),
      'ask-mint.html': ('Rather read first?', 'Ask Mint'),
      'learning-centre.html': ('Want the short version?', 'Learning Centre'),
    }
    if fname == 'ask-mint.html':
        ft = ft.replace('<a class="textlink mk-link" href="ask-mint.html">Ask Mint one question</a>', '<a class="textlink mk-link" href="learning-centre.html">Read the guides</a>')
    if fname in closers:
        ch, top = closers[fname]
        ft = ft.replace(H2, f'<h2>{ch}</h2>').replace(TOP, f'<span>{top}</span>')
    if fname.startswith('guide-') or fname == '404.html':
        # these pages end on their own next step: no closing slip, just the wordmark and the base
        s = ft.index('<div class="wrap">\n      <div class="slip close-slip">')
        e = ft.index('    <p class="giant"')
        ft = ft[:s] + ft[e:]
        ft = ft.replace('<div class="finale-top on-mint">', '<div class="finale-top on-mint finale-quiet">')
    out = h + '</head>\n' + nav + '\n\n<main id="main">\n' + main + '\n</main>\n\n' + ft + '\n' + scripts + '</body>\n</html>\n'
    (root/fname).write_text(out)
    print('wrote', fname, len(out))
PAGES = {}
exec(open(sys.argv[1]).read())
