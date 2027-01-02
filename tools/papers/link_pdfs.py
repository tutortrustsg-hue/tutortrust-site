# Makes every "tutortrust.sg" in the practice-paper PDFs clickable, so a printed or forwarded paper leads back to the site.
# Each link carries UTM tags (utm_source=pdf) so Google Analytics shows the visits these PDFs bring.
# Run after exporting papers:  python3 tools/papers/link_pdfs.py   (files that already have links are skipped)
import glob, logging, os, re, sys
logging.disable(logging.WARNING)
import pdfplumber
from pypdf import PdfReader, PdfWriter
from pypdf.annotations import Link

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = 'https://tutortrust.sg'

def page_for_pdfs():
    """Map each PDF path to the paper page that offers it for download."""
    m = {}
    for f in glob.glob(os.path.join(ROOT, 'dist/resources/*-practice-papers/*/index.html')):
        h = open(f, encoding='utf-8').read()
        url = '/' + os.path.relpath(os.path.dirname(f), os.path.join(ROOT, 'dist')).replace(os.sep, '/') + '/'
        for href in re.findall(r'href="[^"]*?(downloads/[^"]+?\.pdf)"', h):
            m.setdefault(href, url)
    return m

def main():
    pages = page_for_pdfs()
    done = 0
    for pdf in sorted(glob.glob(os.path.join(ROOT, 'downloads/*-practice-papers/*.pdf'))):
        rel = os.path.relpath(pdf, ROOT).replace(os.sep, '/')
        target = pages.get(rel)
        if not target:
            print('no page for', rel); continue
        r = PdfReader(pdf)
        if any('tutortrust.sg' in str(a.get_object().get('/A', {}).get('/URI', '')) for p in r.pages for a in (p.get('/Annots') or [])):
            continue
        camp = os.path.basename(pdf)[:-4]
        utm = f'utm_source=pdf&utm_medium=practice-paper&utm_campaign={camp}'
        w = PdfWriter(clone_from=r)
        with pdfplumber.open(pdf) as P:
            for i, p in enumerate(P.pages):
                H = float(p.height)
                for wd in p.extract_words():
                    t = wd['text']
                    if 'tutortrust.sg' not in t.lower():
                        continue
                    m = re.search(r'tutortrust\.sg(/[\w\-/]*)?', t)
                    path = (m.group(1) or '') if m else ''
                    url = BASE + (path.rstrip('/') + '/' if path else target) + '?' + utm
                    rect = (wd['x0'] - 2, H - wd['bottom'] - 2, wd['x1'] + 2, H - wd['top'] + 2)
                    w.add_annotation(page_number=i, annotation=Link(rect=rect, url=url))
        w.write(pdf); done += 1
    print(done, 'PDFs linked')

if __name__ == '__main__':
    main()
