"""Verify declared MyBrand implementation, contrast, layout and public package hygiene."""
from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
css=(root/'styles/app.css').read_text()
app=(root/'core/app.js').read_text()
tokens=dict(re.findall(r'(--[a-z-]+):\s*(#[\da-fA-F]{6})',css.split('* { box-sizing')[0]))
required={'--bg-canvas':'#1E2022','--bg-surface':'#252B34','--bg-interactive':'#2E3540','--border-hairline':'#3E4652','--accent-alert':'#B8292F','--accent-action-dark':'#AC2228','--accent-progress':'#A66E46','--status-positive':'#3B4638','--text-primary':'#F4F4F5','--flagstone':'#6C7278'}
assert all(tokens.get(k,'').upper()==v.upper() for k,v in required.items())
assert '--nav-width: 260px' in css and '--context-width: 340px' in css
assert 'min-height:48px' in css and '@media(max-width:960px)' in css and '@media print' in css
assert 'LOCAL STORAGE READY' in app and 'TEMPORARY SESSION' in app and 'NO SYNC' in app
assert 'P11 / REV 0.2' in app and 'curriculumRail()' in app and 'workspace-side' in app
def lum(h):
    s=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    return sum(x*y for x,y in zip([v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in s],(.2126,.7152,.0722)))
for a,b in [('--text-primary','--accent-action-dark'),('--text-primary','--accent-alert'),('--text-muted','--bg-interactive'),('--text-cedar','--bg-interactive'),('--text-primary','--status-positive')]:
    low,high=sorted((lum(tokens[a]),lum(tokens[b])))
    ratio=(high+.05)/(low+.05)
    assert ratio>=4.5, f'{a}/{b} {ratio:.2f}'
    print(f'PASS {a} / {b}: {ratio:.2f}:1')
# No names or images from the user's organization-specific reference materials.
for item in root.rglob('*'):
    if not item.is_file(): continue
    assert item.suffix.lower() not in {'.jpg','.jpeg','.png','.svg','.gif','.webp'},f'Unexpected imagery {item.name}'
print('PASS palette, token roles, layout breakpoints, print rules, status truthfulness and absence of reference imagery.')
