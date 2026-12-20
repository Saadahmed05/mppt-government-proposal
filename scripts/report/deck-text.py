"""Print JSON {pptx: [slide texts], pdf: [page texts]} for the proposal deck."""
import json, re, sys
from pptx import Presentation
from pypdf import PdfReader

def norm(t):
    t = t.replace('\u00a0', ' ')
    t = re.sub(r'\s+', ' ', t)
    return t.replace('₹ ', '₹').replace('− ', '−').replace('– ', '–').strip()

pptx, pdf = sys.argv[1], sys.argv[2]
slides = []
for s in Presentation(pptx).slides:
    parts = [sh.text_frame.text for sh in s.shapes if sh.has_text_frame]
    for sh in s.shapes:  # chart labels drawn on the slide (bar and line charts)
        if sh.has_chart and sh.chart.chart_type is not None and 'DOUGHNUT' not in str(sh.chart.chart_type):
            ch = sh.chart
            parts += [str(c) for c in ch.plots[0].categories]
            if 'LINE' not in str(ch.chart_type):  # line charts carry no data labels; their values are shown as text beside them
                parts += [f'₹{v:g}' for se in ch.series for v in se.values]
    slides.append(norm(' '.join(parts)))
pages = [norm(p.extract_text()) for p in PdfReader(pdf).pages]
sys.stdout.reconfigure(encoding='utf-8')
print(json.dumps({'pptx': slides, 'pdf': pages}, ensure_ascii=False))
