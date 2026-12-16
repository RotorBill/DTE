"""Verify static files resolve under a project subpath without a backend."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from urllib.request import urlopen
from urllib.parse import urljoin
from html.parser import HTMLParser

root=Path(__file__).resolve().parents[1]
class Assets(HTMLParser):
    def __init__(self): super().__init__(); self.paths=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='script' and 'src' in a:self.paths.append(a['src'])
        if tag=='link' and a.get('rel')=='stylesheet':self.paths.append(a['href'])
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root.parent)))
thread=Thread(target=server.serve_forever,daemon=True);thread.start()
try:
    base=f'http://127.0.0.1:{server.server_port}/{root.name}/'
    with urlopen(base) as response:
        assert response.status==200 and 'text/html' in response.headers['content-type']
        markup=response.read().decode()
    parser=Assets();parser.feed(markup)
    assert len(parser.paths)==5 and all(p.startswith('./') for p in parser.paths)
    for asset in parser.paths:
        with urlopen(urljoin(base,asset)) as response:
            assert response.status==200 and response.read()
    # CSS font assets are also local and available under project subpaths.
    for font in ('Inter_400Regular.ttf','Inter_700Bold.ttf'):
        with urlopen(urljoin(base,'styles/fonts/'+font)) as response:
            assert response.status==200 and len(response.read())>1000
    assert (root/'styles/fonts/OFL.txt').exists()
    assert (root/'.nojekyll').exists()
    assert "connect-src 'none'" in markup
    print('PASS static project-subpath entry, all five relative script/style assets, two local font assets, .nojekyll and no network API dependency.')
finally:
    server.shutdown();server.server_close()
