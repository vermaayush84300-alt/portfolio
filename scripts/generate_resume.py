"""Generate the portfolio's one-page resume with ReportLab."""

import argparse
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parents[1]
PAGE_WIDTH, PAGE_HEIGHT = A4
MARGIN = 42
CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN
INK = colors.HexColor("#2F2238")
BODY = colors.HexColor("#493B50")
PLUM = colors.HexColor("#603C83")
SAGE = colors.HexColor("#426B50")
PALE = colors.HexColor("#F0E7F5")
RULE = colors.HexColor("#DBCBE3")
PAPER = colors.HexColor("#FFFCF8")


def register_fonts():
    """Use an installed sans serif family and embed it in the PDF."""
    families = [
        (
            Path("C:/Windows/Fonts"),
            ("segoeui.ttf", "segoeuib.ttf", "segoeuii.ttf"),
        ),
        (
            Path("/usr/share/fonts/truetype/dejavu"),
            ("DejaVuSans.ttf", "DejaVuSans-Bold.ttf", "DejaVuSans-Oblique.ttf"),
        ),
    ]
    for directory, filenames in families:
        paths = [directory / name for name in filenames]
        if all(path.is_file() for path in paths):
            for name, path in zip(("Resume", "Resume-Bold", "Resume-Italic"), paths):
                pdfmetrics.registerFont(TTFont(name, str(path)))
            pdfmetrics.registerFontFamily(
                "Resume", normal="Resume", bold="Resume-Bold",
                italic="Resume-Italic", boldItalic="Resume-Bold"
            )
            return "Resume", "Resume-Bold"
    return "Helvetica", "Helvetica-Bold"


def build_resume(output):
    regular, bold = register_fonts()
    document = canvas.Canvas(str(output), pagesize=A4, pageCompression=1)
    document.setTitle("Ayush Kumar | Resume")
    document.setAuthor("Ayush Kumar")
    document.setSubject("AI/ML and Software Development internship resume")

    body_style = ParagraphStyle(
        "Body", fontName=regular, fontSize=10, leading=13.4,
        textColor=BODY, alignment=TA_LEFT, splitLongWords=False
    )
    small_style = ParagraphStyle(
        "Small", parent=body_style, fontSize=9.3, leading=12.2
    )
    heading_style = ParagraphStyle(
        "Heading", parent=body_style, fontName=bold, fontSize=11.2,
        leading=14.2, textColor=INK
    )

    def paragraph(text, top, style=body_style, x=MARGIN, width=CONTENT_WIDTH, gap=0):
        item = Paragraph(text, style)
        _, height = item.wrap(width, PAGE_HEIGHT)
        item.drawOn(document, x, PAGE_HEIGHT - top - height)
        return top + height + gap

    def section(title, top):
        document.setFillColor(SAGE)
        document.roundRect(MARGIN, PAGE_HEIGHT - top - 12, 3, 12, 1.5, fill=1, stroke=0)
        document.setFillColor(PLUM)
        document.setFont(bold, 10.2)
        document.drawString(MARGIN + 9, PAGE_HEIGHT - top - 10, title.upper())
        document.setStrokeColor(RULE)
        document.setLineWidth(0.65)
        document.line(MARGIN, PAGE_HEIGHT - top - 16, PAGE_WIDTH - MARGIN, PAGE_HEIGHT - top - 16)
        return top + 22

    def bullet(text, top):
        document.setFillColor(SAGE)
        document.circle(MARGIN + 3, PAGE_HEIGHT - top - 5.5, 1.6, fill=1, stroke=0)
        return paragraph(text, top, small_style, MARGIN + 12, CONTENT_WIDTH - 12, 2)

    def link(label, url):
        return '<link href="' + url + '" color="#603C83">' + label + "</link>"

    # A pale header preserves a clear reading order and prints well in grayscale.
    document.setFillColor(PAPER)
    document.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, fill=1, stroke=0)
    document.setFillColor(PALE)
    document.rect(0, PAGE_HEIGHT - 108, PAGE_WIDTH, 108, fill=1, stroke=0)
    document.setFillColor(SAGE)
    document.rect(0, PAGE_HEIGHT - 3, PAGE_WIDTH, 3, fill=1, stroke=0)
    document.setFillColor(INK)
    document.setFont(bold, 26)
    document.drawString(MARGIN, PAGE_HEIGHT - 37, "Ayush Kumar")
    document.setFillColor(PLUM)
    document.setFont(bold, 11)
    document.drawString(MARGIN, PAGE_HEIGHT - 55, "AI/ML & Software Development")
    top = paragraph(
        'Ghaziabad, Uttar Pradesh, India  |  '
        + link("+91 9956625995", "tel:+919956625995") + "  |  "
        + link("vermaayush84300@gmail.com", "mailto:vermaayush84300@gmail.com"),
        64, small_style, gap=1
    )
    paragraph(
        link("linkedin.com/in/ayush-kumar-15a04a401", "https://www.linkedin.com/in/ayush-kumar-15a04a401")
        + "  |  " + link("github.com/vermaayush84300-alt", "https://github.com/vermaayush84300-alt"),
        top, small_style
    )

    top = section("Professional Summary", 120)
    top = paragraph(
        "Second-year B.Tech Computer Science and Engineering student with a <b>9.2/10 CGPA</b>. "
        "Built three projects spanning AI, geospatial analysis and web development using Python, FastAPI, React.js and Next.js. "
        "Solved <b>100+ C++ DSA problems</b> and applied machine learning, geospatial analysis "
        "and multi-agent workflows in projects. Seeking an AI/ML or Software Development internship.",
        top, gap=9
    )

    top = section("Education", top)
    top = paragraph("<b>ABES Engineering College, AKTU</b>  ·  Ghaziabad, India", top, heading_style, gap=1)
    top = paragraph(
        "B.Tech in Computer Science and Engineering  ·  2025 - 2029 (Expected)  ·  "
        "<b>CGPA 9.2/10</b>  ·  1st Year YGPA 9.31 (46/46 credits)", top, small_style, gap=1
    )
    top = paragraph(
        "Coursework includes DSA in C++, OOP, DBMS, Linear Algebra, Probability &amp; Statistics, "
        "Machine Learning Foundations and Discrete Mathematics.", top, small_style, gap=4
    )
    top = paragraph(
        "<b>Bal Guide Inter College</b>  ·  Lucknow, India  ·  Secondary (Class X), UP Board  ·  "
        "<b>92.00%</b>  ·  2023", top, small_style, gap=9
    )

    top = section("Projects", top)
    top = paragraph(
        "<b>AgriSentinel</b>  ·  "
        + link("GitHub", "https://github.com/vermaayush84300-alt/AgriSentinel") + "  |  "
        + link("Live Demo", "https://agri-sentinel-peach.vercel.app/"),
        top, heading_style
    )
    top = paragraph("React.js  ·  Python  ·  FastAPI  ·  Sentinel-2  ·  Google Earth Engine", top, small_style, gap=2)
    top = bullet("Developed a satellite-driven crop monitoring pipeline using Sentinel-2 imagery and Google Earth Engine to assess crop health.", top)
    top = bullet("Built geospatial processing workflows, interactive maps and FastAPI REST APIs that serve satellite data to React.js dashboards.", top) + 4

    top = paragraph(
        "<b>StartupPilot AI</b>  ·  "
        + link("GitHub", "https://github.com/vermaayush84300-alt/venturepilotAi") + "  |  "
        + link("Live Demo", "https://backend-ashen-one-tavu743kdx.vercel.app/"),
        top, heading_style
    )
    top = paragraph("Python  ·  FastAPI  ·  Next.js", top, small_style, gap=2)
    top = bullet("Developed a FastAPI multi-agent system that turns startup ideas into business plans using four agents for market research, competitors, finance and risk.", top)
    top = bullet("Designed a Next.js dashboard for financial projections, investor pitch decks and execution roadmaps.", top) + 4

    top = paragraph(
        "<b>Community Renewable Energy Management System</b>  ·  "
        + link("Live Demo", "https://smartflex-67cc24.netlify.app"),
        top, heading_style
    )
    top = paragraph("HTML5  ·  CSS3  ·  JavaScript", top, small_style, gap=2)
    top = bullet("Built a responsive dashboard to visualize neighbourhood energy generation and consumption, including production, utilization and surplus distribution.", top) + 7

    top = section("Technical Skills", top)
    for line in (
        "<b>Languages</b>  ·  Python, C++, C, JavaScript, SQL",
        "<b>Web</b>  ·  React.js, Next.js, Node.js, Express.js, FastAPI, RESTful APIs, HTML5, CSS3, Tailwind CSS, Three.js",
        "<b>Databases &amp; Cloud</b>  ·  MongoDB, MySQL, Google Cloud Platform",
        "<b>AI &amp; Geospatial</b>  ·  Google Earth Engine, Leaflet.js, Sentinel-2, NumPy, Pandas, Scikit-learn, PyTorch, OpenCV, Matplotlib",
        "<b>Tools</b>  ·  Git, GitHub, VS Code, Postman, Jupyter Notebook, Google Colab, Power BI",
        "<b>Fundamentals</b>  ·  DSA, OOP, DBMS, Machine Learning",
    ):
        top = paragraph(line, top, small_style)
    top += 8

    top = section("Achievements & Leadership", top)
    top = bullet("Solved 100+ C++ DSA problems on LeetCode and CodeChef and earned the CodeChef 50 Days Badge.", top)
    top = bullet("Built a quantum computing disease analyser and a policy analyser with problem prediction in teams of four at two hackathons.", top)
    top = bullet("Represented Campuscrew as a Campus Ambassador. Maintain public GitHub repositories for three projects and DSA practice.", top) + 5

    top = section("Certifications", top)
    top = paragraph(
        "AI Essentials and Prompt Essentials (Coursera)  ·  Introduction to AI and Cybersecurity (TCS iON)  ·  "
        "React Basic to Advance and How to Use Antigravity (PW Skills)  ·  Programming in C++ (Infosys Springboard)  ·  "
        "Power BI Training  ·  Quiz Certification (Campuscrew)",
        top, small_style
    )
    if top > PAGE_HEIGHT - 25:
        raise ValueError(f"Resume exceeds the page height by {top - PAGE_HEIGHT + 25:.1f} points")
    document.showPage()
    document.save()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "public" / "resume.pdf")
    args = parser.parse_args()
    build_resume(args.output)
