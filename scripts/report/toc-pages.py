"""Print JSON {sectionNumber: pageNumber} by finding each 'Section N ·' kicker in a PDF."""
import json, re, sys
from pypdf import PdfReader

reader = PdfReader(sys.argv[1])
found = {}
for i, page in enumerate(reader.pages):
    text = page.extract_text() or ''
    for m in re.finditer(r'SECTION\s+(\d+)\s*·', text.upper()):
        found.setdefault(m.group(1), i + 1)
print(json.dumps({'pages': len(reader.pages), 'sections': found}))
