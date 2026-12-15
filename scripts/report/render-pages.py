"""Render PDF pages to PNG contact sheets for page-by-page inspection."""
import sys, fitz
from PIL import Image
pdf, outdir = sys.argv[1], sys.argv[2]
doc = fitz.open(pdf)
imgs = []
for p in doc:
    pix = p.get_pixmap(dpi=60)
    imgs.append(Image.frombytes('RGB', (pix.width, pix.height), pix.samples))
per = 8
for s in range(0, len(imgs), per):
    chunk = imgs[s:s + per]
    w, h = chunk[0].size
    sheet = Image.new('RGB', (w * 4 + 30, h * 2 + 10), 'white')
    for i, im in enumerate(chunk):
        sheet.paste(im, ((i % 4) * (w + 10), (i // 4) * (h + 10)))
    sheet.save(f'{outdir}/sheet-{s // per + 1:02d}.png')
print(len(imgs), 'pages')
