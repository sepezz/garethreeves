"""Run with Python and ReportLab from the project root when the checklist changes."""
import json
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white

groups = json.loads(Path("src/constants/checklist.json").read_text(encoding="utf8"))
pdf = canvas.Canvas("public/thesis-submission-checklist.pdf", pagesize=A4)
pdf.setTitle("The final read — a thesis submission checklist")
pdf.setAuthor("Gareth Reeves")
ink, sage, line = map(HexColor, ("#1f2522", "#53645a", "#cccac4"))
def write(x, y, text, size=11, font="Helvetica", colour=ink):
    assert x + pdf.stringWidth(text, font, size) <= 553, text
    pdf.setFont(font, size)
    pdf.setFillColor(colour)
    pdf.drawString(x, y, text)

write(46, 786, "Gareth Reeves", 19, "Times-Roman")
write(438, 787, "E D I T O R I A L", 10, colour=sage)
pdf.setStrokeColor(line)
pdf.line(46, 771, 549, 771)
write(46, 725, "The final read", 38, "Times-Roman")
write(46, 699, "A thesis submission checklist", 19, "Times-Italic", sage)
write(46, 670, "Use this alongside your department’s instructions. Tick each item as you go.", colour=sage)
for i, (heading, items) in enumerate(groups):
    y = 627 - i * 116
    write(46, y, f"0{i+1}", 11, colour=sage)
    write(74, y, heading, 18, "Times-Roman")
    for j, item in enumerate(items):
        row = y - 24 - j * 22
        write(74, row, item)
        pdf.acroForm.checkbox(name=f"check{i+1}_{j+1}", tooltip=item, x=46, y=row-2,
                              size=12, borderWidth=0.8, borderColor=sage, fillColor=white,
                              textColor=ink, buttonStyle="check", fieldFlags="")
    pdf.setStrokeColor(line)
    pdf.line(46, y-88, 549, y-88)
write(46, 47, "garethreeves.com", 11, colour=sage)
pdf.linkURL("https://garethreeves.com/", (46, 44, 150, 60))
write(430, 47, "Cambridge, UK", 11, colour=sage)
pdf.save()
