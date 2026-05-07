#!/usr/bin/env python3
"""Merge cover PDF + body PDF into final output."""
from pypdf import PdfReader, PdfWriter, Transformation

A4_W, A4_H = 595.28, 841.89
COVER_PDF = "/home/z/my-project/download/cover.pdf"
BODY_PDF = "/home/z/my-project/download/body.pdf"
OUTPUT_PDF = "/home/z/my-project/download/Portfolio_Creator_Market_Analysis.pdf"

def normalize_page_to_a4(page):
    box = page.mediabox
    w, h = float(box.width), float(box.height)
    if abs(w - A4_W) > 2 or abs(h - A4_H) > 2:
        sx, sy = A4_W / w, A4_H / h
        page.add_transformation(Transformation().scale(sx=sx, sy=sy))
        page.mediabox.lower_left = (0, 0)
        page.mediabox.upper_right = (A4_W, A4_H)
    return page

writer = PdfWriter()

# Cover page first
cover_page = PdfReader(COVER_PDF).pages[0]
writer.add_page(normalize_page_to_a4(cover_page))

# Body pages follow
for page in PdfReader(BODY_PDF).pages:
    writer.add_page(normalize_page_to_a4(page))

writer.add_metadata({
    '/Title': 'Portfolio Creator - Comprehensive Market Analysis & Business Plan',
    '/Author': 'Z.ai',
    '/Creator': 'Z.ai',
    '/Subject': 'Market analysis of the developer portfolio website builder market',
})

with open(OUTPUT_PDF, 'wb') as f:
    writer.write(f)

print(f"Final PDF merged: {OUTPUT_PDF}")
print(f"Total pages: {len(writer.pages)}")
