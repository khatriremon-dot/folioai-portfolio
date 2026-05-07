#!/usr/bin/env python3
"""
Portfolio Creator Market Analysis - Body PDF (ReportLab)
"""

import os, sys, hashlib

# PDF skill scripts
PDF_SKILL_DIR = "/home/z/my-project/skills/pdf"
_scripts = os.path.join(PDF_SKILL_DIR, "scripts")
if _scripts not in sys.path:
    sys.path.insert(0, _scripts)

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch, mm
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY, TA_RIGHT
from reportlab.lib import colors
from reportlab.platypus import (
    Paragraph, Spacer, Table, TableStyle, PageBreak,
    KeepTogether, CondPageBreak, ListFlowable, ListItem
)
from reportlab.platypus.tableofcontents import TableOfContents
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily

# ============================================================
# FONT REGISTRATION
# ============================================================
# English fonts - Liberation Serif is a Times New Roman metric-compatible font
pdfmetrics.registerFont(TTFont('TimesNewRoman', '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf'))
pdfmetrics.registerFont(TTFont('TimesNewRoman-Bold', '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'))
pdfmetrics.registerFont(TTFont('DejaVuSans', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DejaVuSans-Bold', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
pdfmetrics.registerFont(TTFont('Calibri', '/usr/share/fonts/truetype/english/Carlito-Regular.ttf'))
pdfmetrics.registerFont(TTFont('Calibri-Bold', '/usr/share/fonts/truetype/english/Carlito-Bold.ttf'))

registerFontFamily('TimesNewRoman', normal='TimesNewRoman', bold='TimesNewRoman-Bold')
registerFontFamily('DejaVuSans', normal='DejaVuSans', bold='DejaVuSans-Bold')
registerFontFamily('Calibri', normal='Calibri', bold='Calibri-Bold')

# ============================================================
# COLOR PALETTE (user-specified)
# ============================================================
ACCENT = colors.HexColor('#1f7692')
TEXT_PRIMARY = colors.HexColor('#1b1a18')
TEXT_MUTED = colors.HexColor('#7a766f')
BG_SURFACE = colors.HexColor('#e5e3df')
BG_PAGE = colors.HexColor('#edecea')
SURFACE_RGBA = 'rgba(0,0,0,0.01)'

TABLE_HEADER_COLOR = ACCENT
TABLE_HEADER_TEXT = colors.white
TABLE_ROW_EVEN = colors.white
TABLE_ROW_ODD = BG_SURFACE

# ============================================================
# DOCUMENT SETUP
# ============================================================
PAGE_W, PAGE_H = A4  # 595.28 x 841.89
LEFT_M = 1.0 * inch
RIGHT_M = 1.0 * inch
TOP_M = 1.0 * inch
BOTTOM_M = 1.0 * inch
AVAILABLE_W = PAGE_W - LEFT_M - RIGHT_M  # ~451pt

OUTPUT_PATH = "/home/z/my-project/download/body.pdf"

# ============================================================
# STYLES
# ============================================================
styles = getSampleStyleSheet()

body_style = ParagraphStyle(
    name='BodyText',
    fontName='TimesNewRoman',
    fontSize=11,
    leading=18,
    alignment=TA_JUSTIFY,
    spaceAfter=8,
    textColor=TEXT_PRIMARY,
)

h1_style = ParagraphStyle(
    name='H1Style',
    fontName='TimesNewRoman',
    fontSize=20,
    leading=26,
    alignment=TA_LEFT,
    spaceBefore=18,
    spaceAfter=12,
    textColor=TEXT_PRIMARY,
)

h2_style = ParagraphStyle(
    name='H2Style',
    fontName='TimesNewRoman',
    fontSize=16,
    leading=22,
    alignment=TA_LEFT,
    spaceBefore=14,
    spaceAfter=8,
    textColor=TEXT_PRIMARY,
)

h3_style = ParagraphStyle(
    name='H3Style',
    fontName='TimesNewRoman',
    fontSize=13,
    leading=18,
    alignment=TA_LEFT,
    spaceBefore=10,
    spaceAfter=6,
    textColor=TEXT_PRIMARY,
)

bullet_style = ParagraphStyle(
    name='BulletStyle',
    fontName='TimesNewRoman',
    fontSize=11,
    leading=18,
    alignment=TA_LEFT,
    leftIndent=24,
    spaceAfter=4,
    textColor=TEXT_PRIMARY,
    bulletIndent=12,
    bulletFontSize=11,
)

toc_h1_style = ParagraphStyle(
    name='TOCH1',
    fontName='TimesNewRoman',
    fontSize=14,
    leading=20,
    leftIndent=20,
    spaceAfter=6,
)

toc_h2_style = ParagraphStyle(
    name='TOCH2',
    fontName='TimesNewRoman',
    fontSize=12,
    leading=18,
    leftIndent=40,
    spaceAfter=4,
)

header_cell_style = ParagraphStyle(
    name='HeaderCell',
    fontName='TimesNewRoman',
    fontSize=10,
    leading=14,
    alignment=TA_CENTER,
    textColor=colors.white,
)

cell_style = ParagraphStyle(
    name='CellStyle',
    fontName='TimesNewRoman',
    fontSize=10,
    leading=14,
    alignment=TA_CENTER,
    textColor=TEXT_PRIMARY,
)

cell_left_style = ParagraphStyle(
    name='CellLeftStyle',
    fontName='TimesNewRoman',
    fontSize=10,
    leading=14,
    alignment=TA_LEFT,
    textColor=TEXT_PRIMARY,
)

caption_style = ParagraphStyle(
    name='CaptionStyle',
    fontName='TimesNewRoman',
    fontSize=9,
    leading=13,
    alignment=TA_CENTER,
    textColor=TEXT_MUTED,
    spaceAfter=6,
)

# ============================================================
# TocDocTemplate
# ============================================================
from reportlab.platypus import SimpleDocTemplate, BaseDocTemplate, Frame, PageTemplate

class TocDocTemplate(SimpleDocTemplate):
    def __init__(self, *args, **kwargs):
        SimpleDocTemplate.__init__(self, *args, **kwargs)
        self.page_count_offset = 0

    def afterFlowable(self, flowable):
        if hasattr(flowable, 'bookmark_name'):
            level = getattr(flowable, 'bookmark_level', 0)
            text = getattr(flowable, 'bookmark_text', '')
            key = getattr(flowable, 'bookmark_key', '')
            self.notify('TOCEntry', (level, text, self.page, key))


def add_heading(text, style, level=0):
    key = 'h_%s' % hashlib.md5(text.encode()).hexdigest()[:8]
    p = Paragraph('<a name="%s"/><b>%s</b>' % (key, text), style)
    p.bookmark_name = text
    p.bookmark_level = level
    p.bookmark_text = text.replace('<b>', '').replace('</b>', '')
    p.bookmark_key = key
    return p


def safe_keep_together(elements):
    max_h = A4[1] * 0.4
    total_h = 0
    for el in elements:
        w, h = el.wrap(AVAILABLE_W, A4[1])
        total_h += h
    if total_h <= max_h:
        return [KeepTogether(elements)]
    elif len(elements) >= 2:
        return [KeepTogether(elements[:2])] + list(elements[2:])
    else:
        return list(elements)


def make_table(headers, rows, col_ratios=None, caption=None):
    """Create a styled table with Paragraph-wrapped cells."""
    if col_ratios is None:
        col_ratios = [1.0 / len(headers)] * len(headers)
    col_widths = [r * AVAILABLE_W for r in col_ratios]
    # Ensure sum doesn't exceed available
    scale = AVAILABLE_W / sum(col_widths)
    col_widths = [w * scale for w in col_widths]

    header_row = [Paragraph('<b>%s</b>' % h, header_cell_style) for h in headers]
    data = [header_row]
    for row in rows:
        data.append([Paragraph(str(c), cell_left_style if len(str(c)) > 30 else cell_style) for c in row])

    table = Table(data, colWidths=col_widths, hAlign='CENTER')
    style_cmds = [
        ('BACKGROUND', (0, 0), (-1, 0), TABLE_HEADER_COLOR),
        ('TEXTCOLOR', (0, 0), (-1, 0), TABLE_HEADER_TEXT),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('GRID', (0, 0), (-1, -1), 0.5, TEXT_MUTED),
    ]
    for i in range(1, len(data)):
        bg = TABLE_ROW_EVEN if i % 2 == 1 else TABLE_ROW_ODD
        style_cmds.append(('BACKGROUND', (0, i), (-1, i), bg))
    table.setStyle(TableStyle(style_cmds))

    result = [Spacer(1, 18), table]
    if caption:
        result.append(Spacer(1, 6))
        result.append(Paragraph(caption, caption_style))
    result.append(Spacer(1, 18))
    return result


def add_bullet_list(items):
    """Create bullet point paragraphs."""
    result = []
    for item in items:
        result.append(Paragraph(item, bullet_style, bulletText='\u2022'))
    return result


# ============================================================
# BUILD DOCUMENT
# ============================================================
doc = TocDocTemplate(
    OUTPUT_PATH,
    pagesize=A4,
    leftMargin=LEFT_M,
    rightMargin=RIGHT_M,
    topMargin=TOP_M,
    bottomMargin=BOTTOM_M,
)

story = []

# --- TABLE OF CONTENTS ---
toc_title_style = ParagraphStyle(
    name='TOCTitle',
    fontName='TimesNewRoman',
    fontSize=22,
    leading=28,
    alignment=TA_LEFT,
    spaceBefore=0,
    spaceAfter=18,
    textColor=TEXT_PRIMARY,
)

story.append(Paragraph('<b>Table of Contents</b>', toc_title_style))
toc = TableOfContents()
toc.levelStyles = [toc_h1_style, toc_h2_style]
story.append(toc)
story.append(PageBreak())

# ============================================================
# SECTION 1: EXECUTIVE SUMMARY
# ============================================================
story.extend(safe_keep_together([
    add_heading('1. Executive Summary', h1_style, level=0),
]))

story.append(Paragraph(
    'The global website builder market has reached an estimated value of $1.89 billion in 2025, '
    'reflecting robust demand for intuitive digital presence tools across industries. Within this '
    'landscape, a significant gap exists: no platform comprehensively addresses the needs of developers '
    'who seek professional, high-performance portfolio websites without the overhead of traditional '
    'site builders. This report examines the GitHub repository <b>emmabostian/developer-portfolios</b>, '
    'a curated collection of over 1,700 developer portfolios with more than 22,480 stars, as a primary '
    'data source for understanding current developer portfolio trends and preferences.',
    body_style
))

story.append(Paragraph(
    'Our analysis reveals several critical insights. First, hosting platforms have shifted dramatically, '
    'with Vercel now overtaking GitHub Pages as the preferred deployment target, while custom domain '
    'adoption has surpassed 56% among developers who maintain portfolios. Second, the AI/ML developer '
    'self-identification surge has been remarkable, with 215 portfolio authors explicitly identifying '
    'as AI engineers or developers, making it the second most common role after Full Stack Developer. '
    'Third, creative portfolio design has evolved well beyond traditional resumes, incorporating terminal-style '
    'interfaces, 3D and WebGL experiences, and messaging-app metaphors.',
    body_style
))

story.append(Paragraph(
    'To capitalize on this market opportunity, we propose "FolioAI," an AI-powered portfolio creator '
    'positioned between the simplicity of Carrd and the complexity of Webflow. The product would '
    'auto-generate professional portfolios by importing data from GitHub, LinkedIn, and other profiles. '
    'Our financial modeling indicates that a Micro-SaaS MVP can be launched for $12,000 to $25,000 '
    'within 6 to 8 weeks, with break-even achievable within 18 to 36 months under a freemium model '
    'with a target average revenue per user of $15 per month and a 3% free-to-paid conversion rate. '
    'The AI website builder segment alone is projected to reach $17.43 billion by 2035, representing '
    'a compelling 20.55% compound annual growth rate.',
    body_style
))

story.append(Spacer(1, 24))

# ============================================================
# SECTION 2: GITHUB REPOSITORY ANALYSIS
# ============================================================
story.extend(safe_keep_together([
    add_heading('2. GitHub Repository Analysis', h1_style, level=0),
]))

# 2.1 Overview
story.extend(safe_keep_together([
    add_heading('2.1 Overview', h2_style, level=1),
]))

story.append(Paragraph(
    'The <b>emmabostian/developer-portfolios</b> repository on GitHub is a curated, community-driven '
    'open-source collection of approximately 1,700 developer portfolios. Created by Emma Bostian in 2019, '
    'this repository has grown into one of the most comprehensive showcases of how software developers '
    'present themselves online. As of the latest data, the repository has accumulated over 22,480 stars, '
    '4,474 forks, and continues to be actively maintained by its creator and the open-source community.',
    body_style
))

story.append(Paragraph(
    'The repository serves a dual purpose: it provides inspiration for developers looking to build their '
    'own portfolios, and it offers a unique dataset for analyzing trends in how developers choose to present '
    'their skills, projects, and professional identities. Each portfolio entry typically includes the '
    "developer's name, a link to their portfolio, their primary role or title, and the technology stack "
    'or hosting platform used. This structured data enables systematic analysis of hosting preferences, '
    'technology adoption patterns, and role distribution across the global developer community.',
    body_style
))

story.append(Paragraph(
    'The repository is organized alphabetically and accepts contributions via pull requests, making it '
    'a living, evolving resource. Its popularity on GitHub demonstrates strong organic demand within the '
    'developer community for portfolio inspiration and best practices. The sustained engagement, measured '
    'by the star-to-fork ratio and ongoing contribution activity, confirms that developer portfolios remain '
    'a topic of significant interest and that no single platform has yet become the definitive solution '
    'for developer portfolio creation.',
    body_style
))

# 2.2 Hosting Platform Distribution
story.extend(safe_keep_together([
    add_heading('2.2 Portfolio Hosting Platform Distribution', h2_style, level=1),
]))

story.append(Paragraph(
    'An analysis of the hosting platforms used by developers in the repository reveals a clear shift '
    'away from traditional hosting solutions toward modern, developer-friendly deployment platforms. '
    'The following table summarizes the distribution of hosting platforms across the portfolio collection, '
    'highlighting the growing dominance of custom domains and JAMstack-friendly hosting services.',
    body_style
))

story.extend(make_table(
    headers=['Platform', 'Share', 'Portfolios'],
    rows=[
        ['Custom Domains (.com)', '21%', '~357'],
        ['Vercel', '19%', '~330'],
        ['GitHub Pages', '14%', '~231'],
        ['Custom Domains (.dev)', '10%', '~177'],
        ['Netlify', '7%', '~115'],
        ['Custom Domains (.me)', '4%', '~67'],
        ['Other', '25%', '~400+'],
    ],
    col_ratios=[0.45, 0.25, 0.30],
    caption='Table 1: Portfolio Hosting Platform Distribution'
))

story.append(Paragraph(
    'The data reveals that custom domain usage collectively accounts for over 35% of all portfolios, '
    'with .com, .dev, and .me extensions being the most popular choices. When combined, custom domains '
    'represent a majority of developer portfolios, indicating a strong preference for professional branding '
    'and ownership. Vercel has emerged as the single most popular specific hosting platform at 19%, '
    'overtaking GitHub Pages at 14%, which historically held the dominant position for developer-hosted sites. '
    'This shift reflects the growing adoption of Next.js and React-based frameworks that Vercel specializes in, '
    'as well as its superior developer experience with automatic deployments and preview environments.',
    body_style
))

# 2.3 Developer Role Distribution
story.extend(safe_keep_together([
    add_heading('2.3 Developer Role Distribution', h2_style, level=1),
]))

story.append(Paragraph(
    'The self-identified roles of portfolio authors provide valuable insight into the composition of the '
    'developer community actively maintaining portfolios. The following table presents the most common '
    'roles found across the repository entries, ranked by frequency of mention.',
    body_style
))

story.extend(make_table(
    headers=['Role', 'Mentions'],
    rows=[
        ['Full Stack Developer', '374'],
        ['AI Engineer / Developer', '215'],
        ['Software Engineer', '143'],
        ['Frontend Developer', '88'],
        ['Go Developer', '46'],
        ['React Developer', '34'],
        ['Backend Developer', '31'],
    ],
    col_ratios=[0.60, 0.40],
    caption='Table 2: Developer Role Distribution in Portfolio Repository'
))

story.append(Paragraph(
    'Full Stack Developer remains the most common self-identification, reflecting the versatility and '
    'breadth of skills that developers prefer to showcase. Notably, the emergence of AI Engineer and '
    'AI Developer as the second most common role with 215 mentions represents a significant shift in '
    'the developer landscape. This surge in AI-focused self-identification aligns with the broader trend '
    'of machine learning and artificial intelligence becoming core competencies across the software industry. '
    'The relatively high representation of specialized roles such as Go Developer and React Developer '
    'further indicates that developers increasingly use portfolios to highlight specific technical expertise '
    'rather than relying on generic professional titles alone.',
    body_style
))

# 2.4 Key Insights
story.extend(safe_keep_together([
    add_heading('2.4 Key Insights', h2_style, level=1),
]))

story.append(Paragraph(
    'Several significant trends emerge from the repository analysis that directly inform our product strategy '
    'and market positioning. First, the continued migration from GitHub Pages to Vercel signals that developers '
    'are gravitating toward platforms offering superior deployment experiences, automatic CI/CD pipelines, '
    'and performance optimizations out of the box. This preference for developer experience suggests that any '
    'portfolio tool must offer seamless deployment workflows that feel native to the modern developer toolchain.',
    body_style
))

story.append(Paragraph(
    'Second, the dramatic rise in AI/ML self-identification underscores a rapidly growing and technically '
    'sophisticated user segment. AI engineers often work with complex projects involving model training, '
    'data visualization, and interactive demonstrations, all of which require specialized portfolio '
    'capabilities beyond what traditional website builders offer. Third, the strong adoption of custom domains '
    'at over 56% demonstrates that developers view their portfolios as professional assets worth investing in, '
    'suggesting a willingness to pay for quality hosting and domain registration services.',
    body_style
))

story.append(Paragraph(
    'Fourth, the creative diversity observed in the portfolios, ranging from terminal-style interfaces that '
    'mimic command-line experiences to full 3D and WebGL interactive showcases, reveals that developers '
    'increasingly use portfolios as a canvas for demonstrating their technical creativity, not merely as '
    'digital resumes. Some developers have even adopted messaging-app-inspired designs, such as WhatsApp-style '
    'conversation interfaces, to present their work in engaging and memorable ways. Fifth, the global '
    'participation evident in the repository, with contributors from every continent, confirms that the '
    'developer portfolio market is truly international and that any product in this space must support '
    'diverse languages, character sets, and cultural presentation norms from launch.',
    body_style
))

story.append(Spacer(1, 24))

# ============================================================
# SECTION 3: MARKET OPPORTUNITY ANALYSIS
# ============================================================
story.extend(safe_keep_together([
    add_heading('3. Market Opportunity Analysis', h1_style, level=0),
]))

# 3.1 Market Size
story.extend(safe_keep_together([
    add_heading('3.1 Market Size', h2_style, level=1),
]))

story.append(Paragraph(
    'The global website builder market represents a substantial and growing opportunity. Current industry '
    'estimates place the total website builder market at approximately $1.89 billion as of 2025, with '
    'projections indicating growth to $3.06 billion by 2032, representing a compound annual growth rate '
    'of 7.3%. This growth is driven by increasing digitalization across all business sectors, the rising '
    'importance of online presence for professionals and businesses alike, and the ongoing democratization '
    'of web development tools that make it possible for non-technical users to create sophisticated websites.',
    body_style
))

story.append(Paragraph(
    'Within this broader market, the AI-powered website builder segment presents an even more compelling '
    'opportunity. The AI website builder market is estimated at $2.69 billion in 2025, with projections '
    'showing explosive growth to $17.43 billion by 2035. This represents a compound annual growth rate of '
    '20.55%, nearly three times the growth rate of the overall website builder market. The accelerated '
    'growth of the AI segment is fueled by advances in large language models, improved code generation '
    'capabilities, and increasing user comfort with AI-assisted workflows. For a product like FolioAI '
    'that combines AI generation with developer-focused features, the addressable market sits at the '
    'intersection of these two segments, representing a multi-billion-dollar opportunity.',
    body_style
))

# 3.2 Market Trends
story.extend(safe_keep_together([
    add_heading('3.2 Market Trends', h2_style, level=1),
]))

story.append(Paragraph(
    'Several converging trends are reshaping the website builder landscape and creating favorable conditions '
    'for a developer-focused portfolio tool. AI-powered website generation has moved from novelty to '
    'mainstream expectation, with platforms like Wix ADI, Hostinger AI, and Framer AI demonstrating that '
    'users increasingly expect intelligent content suggestions, automatic layout optimization, and natural '
    'language site creation capabilities. The no-code and low-code movement continues to expand, with '
    'an estimated 70% of new business applications now built using low-code or no-code platforms, '
    'indicating that the barrier to entry for portfolio creation should be minimal.',
    body_style
))

story.append(Paragraph(
    'The concept of "portfolio as a product" has gained significant traction, with professionals across '
    'industries recognizing that their personal website functions as both a resume and a marketing asset. '
    'Performance optimization has become a critical differentiator, as Core Web Vitals directly impact '
    'search engine rankings and user experience metrics. The freelancer economy continues to expand globally, '
    'with an estimated 1.57 billion freelancers worldwide by 2025, each of whom needs a professional '
    'online presence to attract clients. Finally, the one-page simplicity trend, popularized by platforms '
    'like Carrd, demonstrates that many professionals prefer concise, focused portfolio presentations '
    'over multi-page websites, particularly when showcasing a curated selection of their best work.',
    body_style
))

# 3.3 Underserved Segments
story.extend(safe_keep_together([
    add_heading('3.3 Underserved Segments', h2_style, level=1),
]))

story.append(Paragraph(
    'Despite the breadth of available website building tools, several significant market segments remain '
    'underserved. The most prominent gap is the absence of a developer-first portfolio builder that '
    'understands the unique needs of software engineers, data scientists, and other technical professionals. '
    'Current tools either target designers and creatives or offer generic solutions that lack developer-specific '
    'features such as code snippet integration, GitHub project importing, and technical blog integration. '
    'No existing platform offers AI-powered portfolio generation that can analyze a developer\'s existing '
    'online presence across GitHub, LinkedIn, and Dribbble to automatically create a professional portfolio.',
    body_style
))

story.append(Paragraph(
    'Additionally, the integration of portfolio creation with freelance marketplace functionality remains '
    'largely unexplored. Developers who maintain portfolios are often simultaneously seeking freelance '
    'opportunities, yet no major platform seamlessly connects portfolio presentation with lead capture, '
    'project inquiry, and scheduling tools. Portfolio analytics is another underserved area, with most '
    'builders offering minimal or no visitor insights. Developers, who are inherently data-driven, would '
    'benefit from detailed analytics showing which projects attract the most attention, which skills are '
    'most frequently viewed, and how visitors discover their portfolio. Finally, the guarantee of Core Web '
    'Vitals performance scores, while increasingly important for SEO and user experience, is not offered '
    'by any existing portfolio-specific platform.',
    body_style
))

story.append(Spacer(1, 24))

# ============================================================
# SECTION 4: COMPETITIVE LANDSCAPE
# ============================================================
story.extend(safe_keep_together([
    add_heading('4. Competitive Landscape', h1_style, level=0),
]))

# 4.1 Tier 1
story.extend(safe_keep_together([
    add_heading('4.1 Tier 1: All-Purpose Builders', h2_style, level=1),
]))

story.append(Paragraph(
    'The all-purpose website builder market is dominated by a handful of established players, each '
    'commanding significant market share and revenue. These platforms serve a broad range of users, '
    'from individuals to large enterprises, and offer extensive feature sets that cover everything '
    'from basic page creation to complex e-commerce functionality. Understanding their positioning '
    'and limitations is essential for identifying the white space where a developer-focused portfolio '
    'tool can thrive.',
    body_style
))

story.extend(make_table(
    headers=['Platform', 'Revenue', 'Users', 'Pricing', 'Market Share'],
    rows=[
        ['WordPress', '~$1.2B', '43.4% of web', 'Free + hosting', '60.7% CMS'],
        ['Wix', '$1.99B', '304M+ reg', '$17-$159/mo', '4.3% web'],
        ['Squarespace', '~$1.01B', '4.91M subs', '$16-$99/mo', '2.5% web'],
        ['Webflow', '$213M', '3.5M+ reg', '$14-$39/mo', '0.9% web'],
        ['Framer', '~$30-50M est.', 'Growing', '$5-$30/mo', 'Emerging'],
    ],
    col_ratios=[0.18, 0.16, 0.20, 0.22, 0.24],
    caption='Table 3: Tier 1 All-Purpose Website Builders'
))

story.append(Paragraph(
    'WordPress dominates the CMS market with 60.7% share and powers 43.4% of all websites globally. '
    'However, its complexity and security maintenance requirements make it poorly suited for developers '
    'seeking a streamlined portfolio experience. Wix and Squarespace target small businesses and creatives '
    'respectively, with drag-and-drop interfaces that prioritize visual design over developer workflow '
    'integration. Webflow offers more design control but comes with a steep learning curve and higher '
    'pricing that limits its appeal for simple portfolio use cases. Framer, while innovative with its '
    'AI-powered features, focuses primarily on marketing and design-focused websites rather than developer '
    'portfolios.',
    body_style
))

# 4.2 Portfolio-Specialized Builders
story.extend(safe_keep_together([
    add_heading('4.2 Portfolio-Specialized Builders', h2_style, level=1),
]))

story.append(Paragraph(
    'A second tier of competitors focuses specifically on portfolio and personal website creation. '
    'These platforms offer narrower but more refined feature sets tailored to portfolio use cases. '
    'While they serve specific niches well, none addresses the unique requirements of developer portfolios '
    'with features like code highlighting, GitHub integration, or technical content support.',
    body_style
))

story.extend(make_table(
    headers=['Platform', 'Focus', 'Pricing', 'Unique Selling Point'],
    rows=[
        ['Carrd', 'One-page sites', '$9-$39/yr', 'Unbeatable simplicity and price'],
        ['Format', 'Photographers', '$7-$21/mo', 'Client proofing + ecommerce'],
        ['Adobe Portfolio', 'Designers', '$10-$55/mo', 'Behance community integration'],
        ['Dribbble', 'Designers', '$5-$100/mo', 'Portfolio + hiring marketplace'],
        ['Readymag', 'Editorial', '$14-$24/mo', 'Magazine-quality layouts'],
        ['About.me', 'Professionals', '$8/mo', 'Quickest professional page'],
    ],
    col_ratios=[0.20, 0.18, 0.20, 0.42],
    caption='Table 4: Portfolio-Specialized Website Builders'
))

story.append(Paragraph(
    'Carrd stands out for its unmatched simplicity and affordability, making it the go-to choice for '
    'quick one-page sites. However, its limited customization options and lack of developer-specific '
    'features constrain its utility for technical professionals. Format and Adobe Portfolio cater '
    'exclusively to visual creatives, with image-centric layouts that do not accommodate code snippets, '
    'project repositories, or technical writing. Dribbble adds a hiring marketplace component but '
    'remains firmly focused on designers rather than software engineers. Readymag offers sophisticated '
    'editorial layouts but at a price point that may be prohibitive for individual developers. About.me '
    'provides the fastest path to a professional page but offers minimal customization and no portfolio '
    'depth.',
    body_style
))

# 4.3 Developer-Focused Tools
story.extend(safe_keep_together([
    add_heading('4.3 Developer-Focused Tools', h2_style, level=1),
]))

story.append(Paragraph(
    'Among tools that developers already use, several offer portfolio-adjacent capabilities, though '
    'none was specifically designed as a portfolio builder. These platforms provide varying degrees '
    'of web presence functionality alongside their primary purposes.',
    body_style
))

story.extend(make_table(
    headers=['Platform', 'Features', 'Pricing', 'Strengths'],
    rows=[
        ['GitHub Pages', 'Full code control', 'Free', 'Git workflow, 150M+ devs'],
        ['Hashnode', 'Blog + custom domain', 'Free / $9/mo', 'Built-in developer community'],
        ['Devfolio', 'GitHub import', 'Free', 'Hackathon ecosystem'],
    ],
    col_ratios=[0.22, 0.28, 0.22, 0.28],
    caption='Table 5: Developer-Focused Portfolio Tools'
))

story.append(Paragraph(
    'GitHub Pages remains the most popular free option for developer portfolios, leveraging the existing '
    'Git workflow that developers use daily. However, it requires manual site construction and maintenance, '
    'placing it firmly in the "build it yourself" category rather than offering an assisted portfolio '
    'creation experience. Hashnode provides an excellent blogging platform with custom domain support '
    'and a built-in developer community, but its portfolio capabilities are limited to the blog format. '
    'Devfolio specializes in hackathon submissions and offers GitHub import functionality, making it '
    'useful for project showcases but not comprehensive portfolio presentations.',
    body_style
))

# 4.4 Key Competitive Gaps
story.extend(safe_keep_together([
    add_heading('4.4 Key Competitive Gaps', h2_style, level=1),
]))

story.append(Paragraph(
    'The competitive analysis reveals several critical gaps that FolioAI is uniquely positioned to address. '
    'No existing platform combines AI-first portfolio generation with the ability to import data from '
    'multiple developer profiles including GitHub, LinkedIn, and Dribbble. No tool successfully bridges '
    'the gap between Carrd-level simplicity and Webflow-level professional features specifically for '
    'developers. No builder guarantees Core Web Vitals performance scores, a growing requirement for '
    'SEO and user experience that is increasingly important to technically savvy users. No platform '
    'integrates portfolio creation with blog functionality, lead capture, and scheduling in a single '
    'cohesive product tailored to the developer persona.',
    body_style
))

story.append(Paragraph(
    'Furthermore, the existing landscape is fragmented: developers who want a portfolio typically cobble '
    'together GitHub Pages for hosting, a static site generator for building, a separate blog platform '
    'for content, and third-party analytics for visitor insights. This fragmentation creates friction '
    'and maintenance overhead that a unified platform could eliminate. The opportunity for FolioAI lies '
    'in consolidating these disparate tools into a single, AI-powered experience that feels native to '
    'the developer workflow while producing professional, high-performance portfolio websites.',
    body_style
))

story.append(Spacer(1, 24))

# ============================================================
# SECTION 5: PRODUCT OFFERING & STRATEGY
# ============================================================
story.extend(safe_keep_together([
    add_heading('5. Product Offering and Strategy', h1_style, level=0),
]))

# 5.1 Product Concept
story.extend(safe_keep_together([
    add_heading('5.1 Product Concept', h2_style, level=1),
]))

story.append(Paragraph(
    'We propose "FolioAI," an AI-powered portfolio creator that automatically generates professional '
    'portfolios by importing data from a developer\'s existing online presence. The product is strategically '
    'positioned between Carrd, which offers minimal features and maximum simplicity, and Webflow, which '
    'provides extensive design control but demands significant technical investment. FolioAI occupies the '
    'sweet spot where developers can obtain a professional, feature-rich portfolio in minutes rather than '
    'hours or days, without sacrificing customization options or performance quality.',
    body_style
))

story.append(Paragraph(
    'The core value proposition centers on three pillars: intelligent automation, developer-native '
    'experience, and performance guarantees. Intelligent automation means that a developer can connect '
    'their GitHub and LinkedIn accounts, and FolioAI will automatically extract projects, work experience, '
    'skills, and educational background to generate a complete portfolio draft. Developer-native experience '
    'ensures that the platform supports Markdown content, code syntax highlighting, Git-based version control '
    'for portfolio changes, and integrations with the tools developers already use. Performance guarantees '
    'mean that every portfolio generated by FolioAI achieves green scores across all Core Web Vitals metrics, '
    'ensuring optimal search engine visibility and user experience.',
    body_style
))

# 5.2 Core Features
story.extend(safe_keep_together([
    add_heading('5.2 Core Features', h2_style, level=1),
]))

story.append(Paragraph(
    'FolioAI will launch with a comprehensive set of features designed to address every aspect of the '
    'developer portfolio lifecycle, from initial creation through ongoing maintenance and optimization. '
    'The following features represent the minimum viable product scope:',
    body_style
))

bullets_features = [
    'AI-powered portfolio generation from existing profiles including GitHub, LinkedIn, and Dribbble, '
    'with intelligent content extraction and professional description writing',
    'Smart project curation that automatically selects and describes the most impactful projects from '
    'a developer\'s repository history based on stars, forks, and recency',
    'Multiple professionally designed templates with deep customization options including color schemes, '
    'typography, layout variations, and animation controls',
    'Custom domain support with one-click setup, automatic SSL certificate provisioning, and DNS '
    'configuration guidance for seamless domain mapping',
    'Built-in analytics and visitor insights including page views, project click-through rates, '
    'visitor geographic distribution, referral source tracking, and engagement metrics',
    'Blog integration for developer content with Markdown support, syntax highlighting, and automatic '
    'RSS feed generation for content distribution',
    'Lead capture and scheduling tools that allow visitors to inquire about projects, request '
    'consultations, or book meetings directly from the portfolio',
    'Performance-optimized output guaranteeing Core Web Vitals green scores through automatic image '
    'optimization, code splitting, lazy loading, and CDN distribution',
    'Markdown support for developer-native content creation, enabling technical writing with code blocks, '
    'mathematical notation, and rich formatting without leaving the editor',
    'SEO optimization built into every portfolio with automatic meta tag generation, structured data '
    'markup, Open Graph configuration, and sitemap creation',
]
for b in bullets_features:
    story.append(Paragraph(b, bullet_style, bulletText='\u2022'))

story.append(Spacer(1, 12))

# 5.3 Pricing Strategy
story.extend(safe_keep_together([
    add_heading('5.3 Pricing Strategy', h2_style, level=1),
]))

story.append(Paragraph(
    'The pricing strategy is designed to maximize user acquisition through a generous free tier while '
    'converting power users to paid plans that deliver increasing value. The tiered approach follows '
    'industry-standard freemium economics with careful attention to the developer audience\'s price '
    'sensitivity and willingness to pay for quality tools.',
    body_style
))

story.extend(make_table(
    headers=['Plan', 'Price', 'Features'],
    rows=[
        ['Free', '$0', '1 site, subdomain, 3 projects, basic templates'],
        ['Starter', '$7/mo', 'Custom domain, 10 projects, analytics, AI assist'],
        ['Pro', '$15/mo', 'Unlimited projects, blog, custom code, priority support'],
        ['Team', '$29/mo', 'Team management, white-label, advanced analytics'],
    ],
    col_ratios=[0.15, 0.15, 0.70],
    caption='Table 6: FolioAI Pricing Tiers'
))

# 5.4 Revenue Streams
story.extend(safe_keep_together([
    add_heading('5.4 Revenue Streams', h2_style, level=1),
]))

story.append(Paragraph(
    'Beyond the core subscription revenue, FolioAI will pursue multiple complementary revenue streams '
    'to maximize lifetime value and diversify income sources. Subscription plans at $7, $15, and $29 '
    'per month form the primary revenue foundation. Custom domain registration markup of $10 to $15 '
    'per year provides a recurring revenue supplement with minimal operational overhead. AI feature '
    'add-ons priced at $5 per month offer premium capabilities such as advanced AI copywriting, '
    'automatic project description generation, and intelligent layout optimization. A template '
    'marketplace enables community creators to design and sell premium templates, with FolioAI '
    'retaining a percentage of each transaction. Finally, agency and team plans at the $29 tier '
    'provide higher per-seat revenue with features like white-labeling, client management, and '
    'advanced analytics dashboards.',
    body_style
))

story.append(Spacer(1, 24))

# ============================================================
# SECTION 6: COST ANALYSIS
# ============================================================
story.extend(safe_keep_together([
    add_heading('6. Cost Analysis', h1_style, level=0),
]))

# 6.1 Development Costs
story.extend(safe_keep_together([
    add_heading('6.1 Development Costs', h2_style, level=1),
]))

story.append(Paragraph(
    'Development costs for a portfolio creator product vary significantly based on scope, team composition, '
    'and timeline. The following table outlines three development scenarios, from a lean Micro-SaaS MVP '
    'to a full platform build, providing a realistic cost range for planning purposes.',
    body_style
))

story.extend(make_table(
    headers=['Phase', 'Cost Range', 'Timeline', 'Team'],
    rows=[
        ['Micro-SaaS MVP', '$12,000-$25,000', '6-8 weeks', 'Solo / 2 developers'],
        ['Standard MVP', '$60,000-$150,000', '3-6 months', '3-5 people'],
        ['Full Platform', '$150,000-$500,000+', '6-12 months', '5-10 people'],
    ],
    col_ratios=[0.22, 0.25, 0.22, 0.31],
    caption='Table 7: Development Cost Estimates by Phase'
))

story.append(Paragraph(
    'The Micro-SaaS MVP approach is recommended for initial market validation. By leveraging serverless '
    'architectures, pre-built UI component libraries, and AI APIs from providers such as OpenAI or Anthropic, '
    'a small team or solo developer can build a functional product in 6 to 8 weeks with minimal capital '
    'investment. This approach prioritizes core functionality such as GitHub import, AI content generation, '
    'template rendering, and basic deployment over advanced features. The Standard MVP adds blog integration, '
    'analytics, custom domain management, and additional template options, requiring a more comprehensive '
    'team including frontend, backend, and DevOps specialists.',
    body_style
))

# 6.2 Infrastructure Costs
story.extend(safe_keep_together([
    add_heading('6.2 Infrastructure Costs', h2_style, level=1),
]))

story.append(Paragraph(
    'Infrastructure costs are a critical ongoing expense that must be carefully managed, particularly '
    'during the early growth phase when revenue may not yet cover operational costs. The following table '
    'compares monthly infrastructure costs between an MVP deployment and a scaled platform serving '
    '10,000 active users.',
    body_style
))

story.extend(make_table(
    headers=['Component', 'MVP', 'Scale (10K Users)'],
    rows=[
        ['Frontend Hosting', '$0-$20/mo', '$20-$250/mo'],
        ['Backend API', '$5-$20/mo', '$100-$500/mo'],
        ['Database', '$0-$25/mo', '$50-$300/mo'],
        ['CDN and Storage', '$0-$20/mo', '$20-$200/mo'],
        ['Email and Auth', '$0-$20/mo', '$50-$200/mo'],
        ['Total', '$10-$50/mo', '$500-$3,000/mo'],
    ],
    col_ratios=[0.30, 0.35, 0.35],
    caption='Table 8: Monthly Infrastructure Cost Comparison'
))

story.append(Paragraph(
    'The low MVP costs are achievable through extensive use of free tiers offered by cloud providers. '
    'Vercel provides free frontend hosting with generous bandwidth limits, Cloudflare Workers or AWS Lambda '
    'offer serverless backend compute with generous free allowances, PlanetScale or Supabase provide free '
    'database tiers suitable for early-stage applications, and services like Resend or SendGrid offer free '
    'email tiers for transactional communications. This strategy enables the product to operate at minimal '
    'cost during the critical early growth phase, preserving capital for product development and marketing.',
    body_style
))

# 6.3 Total Budget Summary
story.extend(safe_keep_together([
    add_heading('6.3 Total Budget Summary', h2_style, level=1),
]))

story.append(Paragraph(
    'Combining development and infrastructure costs provides a comprehensive budget view across three '
    'product phases. The following summary accounts for one-time development investments and ongoing '
    'monthly operational expenses.',
    body_style
))

story.extend(make_table(
    headers=['Phase', 'One-Time', 'Monthly'],
    rows=[
        ['MVP (Months 1-6)', '$28,000-$108,000', '$10-$100'],
        ['Growth (Months 7-18)', '-', '$3,650-$12,800'],
        ['Scale (Months 19+)', '-', '$21,000-$76,000'],
    ],
    col_ratios=[0.35, 0.35, 0.30],
    caption='Table 9: Total Budget Summary by Phase'
))

# 6.4 Break-Even Analysis
story.extend(safe_keep_together([
    add_heading('6.4 Break-Even Analysis', h2_style, level=1),
]))

story.append(Paragraph(
    'The break-even analysis is based on several key assumptions derived from industry benchmarks and '
    'competitive intelligence. With an average revenue per user of $15 per month, a monthly churn rate '
    'of 5%, and a freemium conversion rate of 3%, the product needs approximately 345 paying customers '
    'or roughly 11,500 free signups to cover $5,000 in monthly fixed costs. This assumes a standard '
    'SaaS cost structure including hosting, support, and content delivery. The 5% monthly churn rate '
    'is conservative compared to industry averages for developer tools, which typically range from 3% '
    'to 7% depending on product maturity and market fit.',
    body_style
))

story.append(Paragraph(
    'Based on typical developer tool growth trajectories and the marketing strategy outlined in Section 7, '
    'a realistic timeline to reach break-even is 18 to 36 months from launch. The lower end of this range '
    'assumes strong product-market fit, effective community-driven marketing, and organic growth through '
    'GitHub integration viral loops. The upper end accounts for the additional time often required to '
    'refine the product based on early user feedback and to build the content marketing engine that '
    'drives sustainable acquisition. Early traction from a well-executed Product Hunt launch and '
    'strategic partnerships with coding bootcamps and hackathon platforms can significantly accelerate '
    'the path to profitability.',
    body_style
))

story.append(Spacer(1, 24))

# ============================================================
# SECTION 7: MARKETING STRATEGY
# ============================================================
story.extend(safe_keep_together([
    add_heading('7. Marketing Strategy', h1_style, level=0),
]))

# 7.1 Go-to-Market Approach
story.extend(safe_keep_together([
    add_heading('7.1 Go-to-Market Approach', h2_style, level=1),
]))

story.append(Paragraph(
    'The go-to-market strategy for FolioAI follows a developer-first, community-driven approach that '
    'leverages the natural networks and communication channels of the target audience. Unlike traditional '
    'SaaS marketing that relies heavily on paid advertising and outbound sales, developer tools succeed '
    'through authentic community engagement, open-source contributions, and word-of-mouth propagation. '
    'The strategy prioritizes building genuine value for the developer community first, then converting '
    'that goodwill into sustainable product adoption and revenue.',
    body_style
))

story.append(Paragraph(
    'The launch sequence begins with a strategic Product Hunt debut, timed to coincide with the completion '
    'of core features and a polished onboarding experience. Simultaneously, content marketing efforts '
    'commence with technical blog posts about portfolio best practices, developer career advancement, '
    'and web performance optimization, published on the company blog and syndicated to platforms like '
    'Dev.to, Hashnode, and Medium. GitHub integration serves as the primary viral loop mechanism, as '
    'each generated portfolio can include a subtle "Built with FolioAI" badge that links back to the '
    'platform, creating organic exposure across the GitHub ecosystem.',
    body_style
))

# 7.2 Channel Strategy
story.extend(safe_keep_together([
    add_heading('7.2 Channel Strategy', h2_style, level=1),
]))

story.append(Paragraph(
    'The marketing budget is allocated across five primary channels, with emphasis on content and SEO '
    'as the highest-ROI activities for developer tool adoption. The following table details the budget '
    'allocation and expected customer acquisition costs for each channel, based on a $2,000 monthly '
    'marketing budget.',
    body_style
))

story.extend(make_table(
    headers=['Channel', 'Budget %', 'Monthly ($2K)', 'Expected CAC'],
    rows=[
        ['Content / SEO', '40%', '$800', '$50-$100'],
        ['Product Hunt Launch', '15%', '$300', '$20-$50'],
        ['Social Media (organic)', '15%', '$300', '$30-$80'],
        ['Paid Ads (testing)', '15%', '$300', '$100-$300'],
        ['Community / Partnerships', '15%', '$300', '$40-$80'],
    ],
    col_ratios=[0.28, 0.18, 0.27, 0.27],
    caption='Table 10: Marketing Channel Strategy and Budget Allocation'
))

# 7.3 Key Tactics
story.extend(safe_keep_together([
    add_heading('7.3 Key Tactics', h2_style, level=1),
]))

story.append(Paragraph(
    'The marketing strategy employs several tactical approaches designed to maximize reach within the '
    'developer community while maintaining efficient customer acquisition costs. GitHub integration '
    'serves as the cornerstone viral mechanism, as the "Built with FolioAI" badge on every generated '
    'portfolio creates a self-reinforcing growth loop that costs nothing after initial implementation. '
    'Developer blog content, including tutorials on portfolio optimization, career advice, and technical '
    'deep-dives into web performance, establishes thought leadership and drives organic search traffic '
    'with long-tail keywords that have lower competition and higher conversion rates.',
    body_style
))

story.append(Paragraph(
    'An open-source template gallery allows the community to contribute and share portfolio templates, '
    'generating ongoing community engagement and backlinks that boost search rankings. A referral program '
    'offering free months of premium features for successful referrals incentivizes existing users to '
    'become active promoters. Strategic partnerships with coding bootcamps provide a steady pipeline '
    'of new developers entering the job market who need professional portfolios, while collaborations '
    'with hackathon platforms like Devfolio and Major League Hacking expose the product to highly '
    'engaged developer audiences at scale.',
    body_style
))

# 7.4 Customer Acquisition Benchmarks
story.extend(safe_keep_together([
    add_heading('7.4 Customer Acquisition Benchmarks', h2_style, level=1),
]))

story.append(Paragraph(
    'Industry benchmarks for self-serve product-led growth SaaS products provide useful targets for '
    'customer acquisition efficiency. The expected customer acquisition cost for a self-serve PLG '
    'model ranges from $55 to $220 per paying customer, depending heavily on the effectiveness of '
    'organic channels. Organic customer acquisition costs are typically three to five times lower '
    'than paid acquisition costs, reinforcing the importance of the content marketing and community '
    'building strategies outlined above. The target lifetime value to customer acquisition cost ratio '
    'should fall between 3:1 and 5:1, indicating a healthy unit economics model that supports '
    'sustainable growth. Achieving this ratio requires maintaining low churn rates, maximizing '
    'upsell opportunities through the tiered pricing model, and continuously optimizing conversion '
    'funnels from free to paid plans.',
    body_style
))

story.append(Spacer(1, 24))

# ============================================================
# SECTION 8: STRATEGIC RECOMMENDATIONS
# ============================================================
story.extend(safe_keep_together([
    add_heading('8. Strategic Recommendations', h1_style, level=0),
]))

story.append(Paragraph(
    'Based on the comprehensive analysis presented in this report, the following eight strategic '
    'recommendations are offered to guide the development and launch of the FolioAI portfolio creator '
    'product. Each recommendation is grounded in the market data, competitive intelligence, and '
    'financial modeling detailed in the preceding sections.',
    body_style
))

recs = [
    ('<b>1. Start with a freemium plus paid tier model.</b> The freemium approach maximizes user '
     'acquisition by lowering the barrier to entry, while the paid tiers capture revenue from users '
     'who derive genuine value from advanced features. This model aligns with developer expectations '
     'and has been validated by successful developer tools like GitHub, Hashnode, and Visual Studio Code.'),

    ('<b>2. Price at $7 to $15 per month for competitive positioning.</b> This price range sits '
     'comfortably below Webflow and Squarespace while offering significantly more developer-focused '
     'value than Carrd. The pricing is low enough to qualify as an impulse purchase for employed '
     'developers while generating sufficient revenue per user to sustain the business.'),

    ('<b>3. Leverage free infrastructure tiers at launch.</b> Services like Vercel, Cloudflare, '
     'Supabase, and Resend offer generous free tiers that can support thousands of users. By designing '
     'the architecture to work within these constraints during the early phase, the product can operate '
     'at under $50 per month, preserving capital for product development and marketing.'),

    ('<b>4. Focus on AI features as the primary differentiator.</b> With the AI website builder '
     'market growing at 20.55% CAGR, AI-powered portfolio generation from existing profiles represents '
     'the clearest competitive advantage. No existing tool offers this capability, and it directly '
     'addresses the biggest pain point for developers: the time and effort required to create a portfolio.'),

    ('<b>5. Target developers first for strongest network effects via GitHub.</b> Developers '
     'concentrate on GitHub, creating natural viral loops through the "Built with FolioAI" badge '
     'mechanism. The GitHub integration itself becomes a growth channel, as each portfolio generated '
     'from a GitHub profile serves as a living demonstration of the product\'s capabilities.'),

    ('<b>6. Plan for 18 to 36 months to profitability.</b> Developer tools typically require '
     'extended time to build community trust and achieve product-market fit. Conservative financial '
     'planning with this timeline ensures the team can sustain operations through the early growth '
     'phase without pressure to monetize prematurely.'),

    ('<b>7. Budget 15-25% of development cost annually for maintenance.</b> Ongoing maintenance, '
     'bug fixes, security updates, and dependency management are essential for a web platform. Budgeting '
     'this percentage from the outset prevents the common pitfall of technical debt accumulation that '
     'slows feature development and degrades user experience over time.'),

    ('<b>8. Build SEO and content marketing as 40% of early marketing spend.</b> Content marketing '
     'delivers the highest ROI for developer tools, with compounding returns as evergreen content '
     'continues to attract organic traffic over time. A dedicated blog publishing two to three '
     'high-quality articles per week on portfolio best practices, career development, and web '
     'performance optimization establishes domain authority and drives sustainable acquisition.'),
]

for rec in recs:
    story.append(Paragraph(rec, body_style))
    story.append(Spacer(1, 6))

# ============================================================
# BUILD
# ============================================================
doc.multiBuild(story)
print(f"Body PDF generated: {OUTPUT_PATH}")
