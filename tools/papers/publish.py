"""Copy rendered PDFs into the site and make preview images: python3 publish.py s2_maths sec-2-maths [inside_page]"""
import sys, os, shutil, subprocess, importlib
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, 'sets'))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
m = importlib.import_module(sys.argv[1]); cid = sys.argv[2]; inside = int(sys.argv[3]) if len(sys.argv) > 3 else 4
dl = os.path.join(ROOT, 'downloads', cid + '-practice-papers'); im = os.path.join(ROOT, 'images', 'papers')
os.makedirs(dl, exist_ok=True); os.makedirs(im, exist_ok=True)
for st in m.SETS:
    src = os.path.join(HERE, 'out', st['stem'])
    for kind, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
        shutil.copy(f'{src} {kind}.pdf', os.path.join(dl, f"{st['slug']}-{suf}.pdf"))
    for pg, name in ((1, 'cover'), (inside, 'page')):
        subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True)
        i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width)))
        i.save(os.path.join(im, f"{st['slug']}-{name}.webp"), quality=80)
    print('published', st['slug'])
