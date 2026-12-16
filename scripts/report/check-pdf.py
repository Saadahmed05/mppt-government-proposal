"""Check the executive PDF: page count, 'Page N of T' on every page after the cover, clickable links."""
import json
import re
import sys
from pypdf import PdfReader

path, expected = sys.argv[1], int(sys.argv[2])
reader = PdfReader(path)
pages = len(reader.pages)
problems = []
if pages != expected:
    problems.append(f'{pages} pages, expected {expected}')
links = 0
for i, page in enumerate(reader.pages):
    text = page.extract_text() or ''
    if i > 0 and not re.search(rf'Page\s*{i + 1}\s*of\s*{expected}', text):
        problems.append(f'page {i + 1}: footer number missing or out of order')
    if not text.strip():
        problems.append(f'page {i + 1}: blank')
    for a in page.get('/Annots') or []:
        if a.get_object().get('/A', {}).get('/URI'):
            links += 1
print(json.dumps({'ok': not problems, 'pages': pages, 'links': links, 'problems': problems}))
