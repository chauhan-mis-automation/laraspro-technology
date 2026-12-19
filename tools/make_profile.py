"""LarasPro Company Profile PDF — website ke content (src/data.js) se banta hai.
Chalane ka tareeka: node se data JSON banao, phir: python3 make_profile.py <data.json> <logo.png> <out.pdf>
"""
import json
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, Table,
                                TableStyle, KeepTogether, Image, PageBreak)

data_path, logo_path, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
D = json.load(open(data_path))

NAVY = colors.HexColor('#072a66')
INK = colors.HexColor('#071a3d')
TEAL = colors.HexColor('#14b1ad')
TEXT = colors.HexColor('#34495e')
MUTED = colors.HexColor('#5f7184')
SOFT = colors.HexColor('#eef6f7')
LINE = colors.HexColor('#d6e3ea')

W, H = A4
M = 18 * mm

def esc(s):
    return (s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;'))

st = {
    'eyebrow': ParagraphStyle('eyebrow', fontName='Helvetica-Bold', fontSize=8, leading=11, textColor=TEAL, spaceAfter=3),
    'h1': ParagraphStyle('h1', fontName='Helvetica-Bold', fontSize=24, leading=29, textColor=colors.white),
    'h2': ParagraphStyle('h2', fontName='Helvetica-Bold', fontSize=16, leading=20, textColor=INK, spaceAfter=6),
    'h3': ParagraphStyle('h3', fontName='Helvetica-Bold', fontSize=11, leading=14, textColor=NAVY, spaceAfter=3),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=10, leading=15, textColor=TEXT, spaceAfter=6),
    'lead': ParagraphStyle('lead', fontName='Helvetica-Bold', fontSize=11, leading=16, textColor=NAVY, spaceAfter=6),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=10, leading=14.5, textColor=TEXT, leftIndent=12, bulletIndent=0, spaceAfter=2.5),
    'small': ParagraphStyle('small', fontName='Helvetica', fontSize=9, leading=13, textColor=MUTED),
    'cell': ParagraphStyle('cell', fontName='Helvetica', fontSize=9.5, leading=13, textColor=TEXT),
    'cellb': ParagraphStyle('cellb', fontName='Helvetica-Bold', fontSize=9.5, leading=13, textColor=INK),
    'cellh': ParagraphStyle('cellh', fontName='Helvetica-Bold', fontSize=9.5, leading=13, textColor=colors.white),
    'herotext': ParagraphStyle('herotext', fontName='Helvetica', fontSize=10.5, leading=16, textColor=colors.HexColor('#d9f4f2')),
    'herosub': ParagraphStyle('herosub', fontName='Helvetica-Bold', fontSize=12, leading=17, textColor=colors.white),
    'quote': ParagraphStyle('quote', fontName='Helvetica-BoldOblique', fontSize=12, leading=17, textColor=NAVY, alignment=TA_CENTER),
}

def bullets(items):
    return [Paragraph(esc(t), st['bullet'], bulletText='•') for t in items]

def section(eyebrow, title):
    from reportlab.platypus import CondPageBreak
    return [CondPageBreak(60 * mm), Spacer(1, 8), Paragraph(esc(eyebrow).upper(), st['eyebrow']), Paragraph(esc(title), st['h2'])]

def card(flowables, bg=SOFT):
    t = Table([[flowables]], colWidths=[W - 2 * M])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), bg), ('BOX', (0, 0), (-1, -1), 0.6, LINE),
        ('LEFTPADDING', (0, 0), (-1, -1), 12), ('RIGHTPADDING', (0, 0), (-1, -1), 12),
        ('TOPPADDING', (0, 0), (-1, -1), 10), ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
    ]))
    return t

C = D['CONTACT']
phones = ', '.join(p['display'] for p in C['phones'])

def on_page(canv, doc):
    canv.saveState()
    # top strip (page 2 onwards)
    if doc.page > 1:
        canv.drawImage(logo_path, M, H - 15 * mm, width=34 * mm, height=34 * mm * 108 / 531, mask='auto')
        canv.setFont('Helvetica', 8); canv.setFillColor(MUTED)
        canv.drawRightString(W - M, H - 11.5 * mm, 'Company Profile')
        canv.setStrokeColor(TEAL); canv.setLineWidth(1.2); canv.line(M, H - 17.5 * mm, W - M, H - 17.5 * mm)
    # footer
    canv.setStrokeColor(LINE); canv.setLineWidth(0.6); canv.line(M, 15 * mm, W - M, 15 * mm)
    canv.setFont('Helvetica', 7.6); canv.setFillColor(MUTED)
    canv.drawString(M, 10.5 * mm, f"{phones}  |  {C['email']}")
    canv.drawString(M, 7 * mm, f"{C['addressLabel']}: {C['address']}")
    canv.setFillColor(NAVY); canv.setFont('Helvetica-Bold', 8)
    canv.drawRightString(W - M, 10.5 * mm, f"Page {doc.page}")
    canv.restoreState()

doc = BaseDocTemplate(out_path, pagesize=A4, leftMargin=M, rightMargin=M, topMargin=24 * mm, bottomMargin=22 * mm,
                      title='LarasPro — Company Profile', author='LarasPro (A Unit of Saralpro Technologies Pvt Ltd)')
first = Frame(M, 22 * mm, W - 2 * M, H - 22 * mm - 12 * mm, id='first')
rest = Frame(M, 22 * mm, W - 2 * M, H - 24 * mm - 22 * mm, id='rest')
doc.addPageTemplates([PageTemplate(id='First', frames=[first], onPage=on_page),
                      PageTemplate(id='Rest', frames=[rest], onPage=on_page)])

S = []
from reportlab.platypus.doctemplate import NextPageTemplate
S.append(NextPageTemplate('Rest'))

# ---------- Cover ----------
logo = Image(logo_path, width=70 * mm, height=70 * mm * 108 / 531)
logo.hAlign = 'LEFT'
tag = Paragraph('<font color="#072a66"><b>Reliable</b></font> <font color="#14b1ad">|</font> <font color="#072a66"><b>Innovative</b></font> <font color="#14b1ad">|</font> <font color="#072a66"><b>Growth Focused</b></font>', ParagraphStyle('tg', fontName='Helvetica', fontSize=9.6, leading=12, leftIndent=70 * mm * 0.294))
S += [logo, Spacer(1, -6), tag, Spacer(1, 16)]

hero = D['HERO']
hero_block = [
    Paragraph(esc(hero['eyebrow']).upper(), ParagraphStyle('he', parent=st['eyebrow'], textColor=colors.HexColor('#9fe3df'))),
    Spacer(1, 4),
    Paragraph(esc(hero['titleA']) + f'<font color="#5fd4cf">{esc(hero["titleB"])}</font>' + esc(hero['titleC']), st['h1']),
    Spacer(1, 8),
    Paragraph(esc(hero['sub']), st['herosub']), Spacer(1, 6),
    Paragraph(esc(hero['text']), st['herotext']),
    Paragraph(esc(hero['who']), st['herotext']), Spacer(1, 6),
    Paragraph('<b>Our promise:</b> ' + esc(hero['promise']), st['herotext']),
]
ht = Table([[hero_block]], colWidths=[W - 2 * M])
ht.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), INK), ('LEFTPADDING', (0, 0), (-1, -1), 18),
                        ('RIGHTPADDING', (0, 0), (-1, -1), 18), ('TOPPADDING', (0, 0), (-1, -1), 18), ('BOTTOMPADDING', (0, 0), (-1, -1), 18)]))
S += [ht, Spacer(1, 12)]
S.append(Paragraph(' &nbsp;•&nbsp; '.join(esc(x) for x in hero['strip']), ParagraphStyle('strip', parent=st['lead'], alignment=TA_CENTER, textColor=TEAL)))
S.append(Paragraph(esc(hero['intro']), ParagraphStyle('intro', parent=st['body'], alignment=TA_CENTER)))

# ---------- About ----------
A = D['ABOUT']
S += section('About Us', A['title'])
S += [Paragraph(esc(p), st['body']) for p in A['paras']]
S.append(card([Paragraph(esc(A['flowIntro']), st['body']),
               Paragraph('  →  '.join(esc(f['label']) for f in A['flow']), st['cellb'])]))

# ---------- Solutions ----------
S.append(PageBreak())  # cover ke baad naya page
S += section('Our Core Solutions', 'Complete Digital Solutions for Diagnostic Laboratories')
rows = []
for i, s in enumerate(D['SOLUTIONS'], 1):
    rows.append([Paragraph(f'{i:02d}', ParagraphStyle('n', parent=st['cellb'], textColor=TEAL, fontSize=12)),
                 [Paragraph(esc(s['title']), st['h3']), Paragraph(esc(s['text']), st['cell'])]])
t = Table(rows, colWidths=[14 * mm, W - 2 * M - 14 * mm])
t.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LINEBELOW', (0, 0), (-1, -2), 0.5, LINE),
                       ('TOPPADDING', (0, 0), (-1, -1), 7), ('BOTTOMPADDING', (0, 0), (-1, -1), 7)]))
S.append(t)

# ---------- Smart Reporting ----------
R = D['REPORTING']
S += section('Smart Reporting — Beyond Traditional Pathology Reports', R['title'])
S.append(Paragraph(esc(R['intro']), st['body']))
S.append(KeepTogether([Paragraph('Key capabilities include:', st['h3'])] + bullets(R['points']) + [Spacer(1, 6), card([Paragraph('<b>Our goal:</b> ' + esc(R['goal']), st['body'])])]))

# ---------- Industries ----------

I = D['INDUSTRIES']
S += section('Solutions for Every Type of Diagnostic Business', 'Technology That Scales with Your Business')
S.append(Paragraph(esc(I['intro']), st['body']))
for it in I['list']:
    block = [Paragraph(esc(it['title']) + f' <font color="#14b1ad">({esc(it["tag"])})</font>', st['h3']), Paragraph(esc(it['text']), st['body'])]
    block += bullets(it['points'])
    S += [KeepTogether([card(block, colors.white)]), Spacer(1, 6)]

# ---------- Why ----------
Wy = D['WHY']
S += section('Why Choose Laraspro Technology?', Wy['title'])
S.append(Paragraph(esc(Wy['intro']), st['body']))
rows = [[Paragraph('Our approach', st['cellh']), Paragraph('Your advantage', st['cellh'])]]
rows += [[Paragraph(esc(a), st['cellb']), Paragraph(esc(b), st['cell'])] for a, b in Wy['rows']]
t = Table(rows, colWidths=[(W - 2 * M) / 2] * 2)
t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, 0), NAVY), ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, SOFT]),
                       ('BOX', (0, 0), (-1, -1), 0.6, LINE), ('LINEBELOW', (0, 1), (-1, -1), 0.4, LINE),
                       ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 6), ('LEFTPADDING', (0, 0), (-1, -1), 8)]))
S.append(KeepTogether([t, Spacer(1, 10), Paragraph('Our philosophy: ' + esc(' '.join(Wy['philosophy'])), st['quote'])]))

# ---------- Vision & Mission ----------

V = D['VISION']
S += section('Our Vision & Mission', 'Our Vision')
S += [Paragraph(esc(V['vision']['lead']), st['lead']), Paragraph(esc(V['vision']['text']), st['body'])]
S.append(KeepTogether([Spacer(1, 4), Paragraph('Our Mission', st['h2']), Paragraph(esc(V['mission']['lead']), st['lead']),
      Paragraph('Our mission is to:', st['h3'])] + bullets(V['mission']['points'])))

# ---------- Approach ----------
P = D['APPROACH']
S += section('Our Approach — Understand. Customize. Deliver.', P['title'])
S.append(Paragraph(esc(P['intro']), st['body']))
rows = [[Paragraph(str(i), ParagraphStyle('sn', fontName='Helvetica-Bold', fontSize=11, textColor=colors.white, alignment=TA_CENTER)),
         [Paragraph(esc(s['title']), st['h3']), Paragraph(esc(s['text']), st['cell'])]] for i, s in enumerate(P['steps'], 1)]
t = Table(rows, colWidths=[10 * mm, W - 2 * M - 10 * mm])
t.setStyle(TableStyle([('BACKGROUND', (0, 0), (0, -1), TEAL), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                       ('LINEBELOW', (1, 0), (1, -2), 0.5, LINE), ('TOPPADDING', (0, 0), (-1, -1), 6),
                       ('BOTTOMPADDING', (0, 0), (-1, -1), 6), ('LEFTPADDING', (1, 0), (1, -1), 10)]))
S.append(KeepTogether([t]))

# ---------- Technology Promise ----------

S += section('Our Technology Promise', "Built for Today's Laboratories. Ready for Tomorrow's Healthcare.")
S.append(Paragraph(esc(D['PROMISE_INTRO']), st['body']))
cells = [[Paragraph(esc(p['title']), st['h3']), Paragraph(esc(p['text']), st['cell'])] for p in D['PROMISE']]
grid = [cells[i:i + 2] for i in range(0, len(cells), 2)]
t = Table(grid, colWidths=[(W - 2 * M) / 2] * 2)
t.setStyle(TableStyle([('BOX', (0, 0), (-1, -1), 0.6, LINE), ('INNERGRID', (0, 0), (-1, -1), 0.6, LINE),
                       ('VALIGN', (0, 0), (-1, -1), 'TOP'), ('TOPPADDING', (0, 0), (-1, -1), 9),
                       ('BOTTOMPADDING', (0, 0), (-1, -1), 9), ('LEFTPADDING', (0, 0), (-1, -1), 10), ('BACKGROUND', (0, 0), (-1, -1), SOFT)]))
S.append(t)

# ---------- CTA + Contact ----------
F = D['FINAL_CTA']
S += [Spacer(1, 14)]
cta = [Paragraph(esc(F['title']), ParagraphStyle('ct', parent=st['h2'], textColor=colors.white)),
       Paragraph(esc(F['sub']), ParagraphStyle('cs', parent=st['lead'], textColor=colors.HexColor('#5fd4cf'))),
       Paragraph(esc(F['text']), st['herotext']), Paragraph(esc(F['line']), st['herosub']), Spacer(1, 8),
       Paragraph('<b>Book Your Personalized Software Demo Today.</b>', st['herotext'])]
ct = Table([[cta]], colWidths=[W - 2 * M])
ct.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), INK), ('LEFTPADDING', (0, 0), (-1, -1), 18),
                        ('RIGHTPADDING', (0, 0), (-1, -1), 18), ('TOPPADDING', (0, 0), (-1, -1), 16), ('BOTTOMPADDING', (0, 0), (-1, -1), 16)]))
S += [ct, Spacer(1, 12)]

contact_rows = [
    [Paragraph('WhatsApp', st['cellb']), Paragraph(esc(C['whatsappDisplay']), st['cell'])],
] + [[Paragraph(esc(p['label']), st['cellb']), Paragraph(esc(p['display']), st['cell'])] for p in C['phones']] + [
    [Paragraph('Email', st['cellb']), Paragraph(esc(C['email']), st['cell'])],
    [Paragraph(esc(C['addressLabel']), st['cellb']), Paragraph(esc(C['address']), st['cell'])],
]
t = Table(contact_rows, colWidths=[38 * mm, W - 2 * M - 38 * mm])
t.setStyle(TableStyle([('BOX', (0, 0), (-1, -1), 0.6, LINE), ('LINEBELOW', (0, 0), (-1, -2), 0.4, LINE),
                       ('BACKGROUND', (0, 0), (0, -1), SOFT), ('TOPPADDING', (0, 0), (-1, -1), 6),
                       ('BOTTOMPADDING', (0, 0), (-1, -1), 6), ('LEFTPADDING', (0, 0), (-1, -1), 8), ('VALIGN', (0, 0), (-1, -1), 'TOP')]))
S += [KeepTogether([Paragraph('Contact Us', st['h2']), t]), Spacer(1, 10),
      Paragraph('LarasPro — A Unit of Saralpro Technologies Pvt Ltd', ParagraphStyle('fin', parent=st['small'], alignment=TA_CENTER))]

doc.build(S)
print('ok', out_path)
