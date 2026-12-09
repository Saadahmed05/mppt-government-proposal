"""
Build a crisp 16:9 PowerPoint presentation (exports/transit-andhra-pradesh-12-slides.pptx)
from the verified 1920x1080 slide renders (exports/qa-1920/NN.png) and embed
structured speaker notes on every slide.
"""
import json
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches
from pptx.dml.color import RGBColor

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "exports" / "qa-1920"
NOTES_PATH = ROOT / "exports" / "notes-12.json"
OUT_PATH = ROOT / "exports" / "transit-andhra-pradesh-12-slides.pptx"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
blank_layout = prs.slide_layouts[6]

notes_data = json.loads(NOTES_PATH.read_text(encoding="utf-8"))

for entry in notes_data:
    num = entry["slide"]
    img_path = IMG_DIR / f"{num:02d}.png"
    if not img_path.exists():
        raise FileNotFoundError(f"Missing rendered slide image: {img_path}")

    slide = prs.slides.add_slide(blank_layout)
    bg = slide.background.fill
    bg.solid()
    bg.fore_color.rgb = RGBColor(0x0B, 0x0F, 0x12)

    slide.shapes.add_picture(
        str(img_path),
        Inches(0),
        Inches(0),
        width=prs.slide_width,
        height=prs.slide_height,
    )

    n = entry["notes"]
    notes_text = (
        f"Slide {num:02d}: {entry['sectionTitle']}: {entry['headline']}\n\n"
        f"WHAT TO EXPLAIN:\n{n['explain']}\n\n"
        f"HOW TO EXPLAIN THE NUMBERS:\n{n['numbers']}\n\n"
        f"WHY IT MATTERS TO GOVERNMENT:\n{n['matters']}\n\n"
        f"TRANSITION:\n{n['transition']}"
    )
    slide.notes_slide.notes_text_frame.text = notes_text

prs.save(str(OUT_PATH))
print(f"PPTX written: {OUT_PATH} ({len(prs.slides)} slides, {OUT_PATH.stat().st_size / 1e6:.2f} MB)")
