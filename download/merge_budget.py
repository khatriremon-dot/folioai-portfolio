#!/usr/bin/env python3
"""Merge cover + body PDFs for the Lean SaaS Launch Budget."""
from pypdf import PdfReader, PdfWriter, Transformation

A4_W, A4_H = 595.28, 841.89
COVER = "/home/z/my-project/download/budget_cover.pdf"
BODY = "/home/z/my-project/download/budget_body.pdf"
OUTPUT = "/home/z/my-project/download/Lean_SaaS_Launch_Budget.pdf"

def normalize(page):
    box = page.mediabox
    w, h = float(box.width), float(box.height)
    if abs(w - A4_W) > 2 or abs(h - A4_H) > 2:
        sx, sy = A4_W / w, A4_H / h
        page.add_transformation(Transformation().scale(sx=sx, sy=sy))
        page.mediabox.lower_left = (0, 0)
        page.mediabox.upper_right = (A4_W, A4_H)
    return page

writer = PdfWriter()
# Cover page
cover_page = PdfReader(COVER).pages[0]
writer.add_page(normalize(cover_page))
# Body pages
for page in PdfReader(BODY).pages:
    writer.add_page(normalize(page))
# Metadata
writer.add_metadata({
    '/Title': 'Lean SaaS Launch Budget - Portfolio Creator',
    '/Author': 'Z.ai',
    '/Creator': 'Z.ai',
    '/Subject': 'Detailed launch budget and product strategy for a portfolio creator SaaS'
})
with open(OUTPUT, 'wb') as f:
    writer.write(f)

import os
size = os.path.getsize(OUTPUT)
num_pages = len(writer.pages)
print(f"Final PDF: {OUTPUT}")
print(f"Pages: {num_pages}")
print(f"Size: {size / 1024:.1f} KB")
