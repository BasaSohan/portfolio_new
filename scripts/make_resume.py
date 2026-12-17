#!/usr/bin/env python3
"""Generate public/resume.pdf from facts already shown on the portfolio site.

Run:  python3 scripts/make_resume.py
"""
import zlib

W, H = 612, 792  # US Letter, points
MARGIN = 46
LINE = 12

F_REG = "F1"
F_BOLD = "F2"
F_ITAL = "F3"
FONTS = {
    F_REG: "Helvetica",
    F_BOLD: "Helvetica-Bold",
    F_ITAL: "Helvetica-Oblique",
}


def esc(s: str) -> str:
    return (
        s.replace("\\", r"\\")
        .replace("(", r"\(")
        .replace(")", r"\)")
    )


def wrap(text: str, size: float, max_w: float) -> list[str]:
    """Greedy word-wrap using Helvetica average width approximation."""
    # avg glyph width factor for Helvetica ~0.5 * size; be conservative (0.52)
    est = max(1, int(max_w / (size * 0.52)))
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if len(trial) <= est or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


class Doc:
    def __init__(self):
        self.y = H - MARGIN
        self.ops: list[str] = []
        self.pages: list[list[str]] = [self.ops]

    def new_page(self):
        self.ops = []
        self.pages.append(self.ops)
        self.y = H - MARGIN

    def need(self, n_lines: int = 1):
        if self.y - n_lines * LINE < MARGIN:
            self.new_page()

    def text(self, x: float, size: float, font: str, color, s: str):
        r, g, b = color
        self.ops.append(
            f"BT /{font} {size} Tf {r} {g} {b} rg {x:.1f} {self.y:.1f} Td ({esc(s)}) Tj ET"
        )

    def draw_wrapped(self, x: float, width: float, size: float, font: str, color, s: str, leading=None):
        # reduce leading to fit more on the page
        leading = leading or size * 1.15
        for ln in wrap(s, size, width):
            self.need()
            self.text(x, size, font, color, ln)
            self.y -= leading

    def hline(self, x0, x1, color=(0.55, 0.36, 0.96)):
        y = self.y
        self.ops.append(
            f"{color[0]} {color[1]} {color[2]} RG {x0:.1f} {y:.1f} m {x1:.1f} {y:.1f} l 0.8 w S"
        )

    def space(self, h: float):
        self.y -= h


def build() -> bytes:
    d = Doc()
    TEXT = (0.10, 0.11, 0.16)
    MUTED = (0.42, 0.44, 0.52)
    PRIMARY = (0.545, 0.361, 0.965)  # #8B5CF6

    content_w = W - 2 * MARGIN

    # Header
    d.text(MARGIN, 22, F_BOLD, TEXT, "SOHAN BASA")
    d.space(26)
    d.text(MARGIN, 10.5, F_REG, MUTED, "AI/ML Engineer  ·  Data Scientist  ·  Software Developer")
    d.space(16)
    d.text(MARGIN, 9.5, F_REG, MUTED, "sohan.basa@gmail.com  |  github.com/BasaSohan  |  linkedin.com/in/sohanbasa")
    d.space(8)
    d.hline(MARGIN, W - MARGIN, PRIMARY)
    d.space(18)

    # Summary
    d.text(MARGIN, 12, F_BOLD, TEXT, "SUMMARY")
    d.space(16)
    d.draw_wrapped(
        MARGIN, content_w, 9.5, F_REG, MUTED,
        "3rd-year B.Tech Computer Science Engineering student at Keshav Memorial "
        "Institute of Technology (2024-2028), working at the intersection of Data "
        "Analytics, AI/ML and Software Development. Hands-on experience across four "
        "internships spanning full-stack Java, React/Spring Boot, and machine "
        "learning model development.",
    )
    d.space(10)

    def section(title: str, items: list[tuple[str, str, str, list[str]]]):
        d.space(6)
        d.text(MARGIN, 12, F_BOLD, TEXT, title)
        d.space(16)
        for role, org, dates, bullets in items:
            d.need(3)
            d.text(MARGIN, 10.5, F_BOLD, TEXT, role)
            d.text(W - MARGIN, 10.5, F_ITAL, MUTED, dates)  # right-ish
            d.space(13)
            d.text(MARGIN, 9.5, F_ITAL, MUTED, org)
            d.space(13)
            for b in bullets:
                d.need()
                d.draw_wrapped(MARGIN + 10, content_w - 10, 8.5, F_REG, MUTED, "- " + b)
            d.space(6)

    section("EXPERIENCE", [
        ("AI Data Analyst Intern", "InAmigos Foundation (IAF)", "June 2026 - Present",
         ["Data analysis and visualization for NGO projects",
          "Building predictive models using Python and ML libraries"]),
        ("Developer Intern", "ABC SynergyTech LLP", "May 2026 - October 2026",
         ["Full-stack development using React and Java Spring Boot",
          "Building REST APIs with CRUD operations and MVC architecture"]),
        ("AI & Data Science Intern", "XYlofy AI", "June 2026 - July 2026",
         ["Machine learning model development and deployment",
          "Computer vision projects and deep learning applications"]),
        ("Full Stack Java Developer Intern", "The Developers Arena", "February 2026 - May 2026",
         ["Full-stack development with Java and JavaScript",
          "Building responsive web applications with MVC pattern"]),
    ])

    section("PROJECTS", [
        ("ASD Detection Model (MAVEN)", "github.com/BasaSohan/-MAVEN-Motion-Aware-Visual-Evaluation-Network", "",
         ["Binary ASD classifier from raw toddler video using MobileNetV3-Small CNN "
          "backbone and Bidirectional LSTM with Self-Attention",
          "96% validation accuracy, 0.9953 AUC-ROC"]),
        ("Nexus SaaS Platform", "github.com/BasaSohan/nexus-saas", "",
         ["Production-grade multi-tenant SaaS platform with Stripe billing, RBAC "
          "and real-time analytics"]),
        ("E-Commerce Microservices", "github.com/BasaSohan/week11-ecommerce-microservices", "",
         ["Distributed e-commerce platform with 7 microservices using Spring "
          "Cloud, Kafka and Eureka"]),
    ])

    section("SKILLS", [
        ("", "", "", [
            "Programming: Python, Java, JavaScript, C, SQL",
            "Frontend: React, React Three Fiber, Three.js",
            "Backend: Spring Boot, FastAPI",
            "AI/ML: Machine Learning, Deep Learning, Computer Vision",
            "Data: Power BI, Tableau, Data Visualization",
        ]),
    ])

    section("EDUCATION", [
        ("B.Tech Computer Science & Engineering", "Keshav Memorial Institute of Technology", "2024 - 2028", []),
    ])

    # --- serialize PDF ---
    def serialize(pages):
        objs = []  # (num, bytes)

        def add(body: bytes) -> int:
            objs.append(body)
            return len(objs)

        font_nums = {f: add(f"<< /Type /Font /Subtype /Type1 /BaseFont /{name} >>".encode())
                     for f, name in FONTS.items()}
        pages_id = len(objs) + len(pages) + 1  # after page objects
        page_ids = []
        for i, ops in enumerate(pages):
            stream = "\n".join(ops).encode("latin-1", "replace")
            comp = zlib.compress(stream)
            page_ids.append(add(
                b"<< /Type /Page /Parent %d 0 R /MediaBox [0 0 %d %d] "
                b"/Resources << /Font << /F1 %d 0 R /F2 %d 0 R /F3 %d 0 R >> >> "
                b"/Contents %d 0 R >>"
                % (pages_id, W, H, font_nums[F_REG], font_nums[F_BOLD], font_nums[F_ITAL],
                   len(objs) + 2)
            ))
            add(b"<< /Length %d /Filter /FlateDecode >>\nstream\n" % len(comp)
                + comp + b"\nendstream")

        kids = " ".join(f"{pid} 0 R" for pid in page_ids)
        add(f"<< /Type /Pages /Kids [{kids}] /Count {len(page_ids)} >>".encode())
        add(b"<< /Type /Catalog /Pages %d 0 R >>" % pages_id)

        out = bytearray(b"%PDF-1.4\n")
        offsets = [0]
        for i, body in enumerate(objs, 1):
            offsets.append(len(out))
            out += f"{i} 0 obj\n".encode() + body + b"\nendobj\n"
        xref_pos = len(out)
        out += f"xref\n0 {len(objs)+1}\n".encode()
        out += b"0000000000 65535 f \n"
        for off in offsets[1:]:
            out += f"{off:010d} 00000 n \n".encode()
        out += (f"trailer\n<< /Size {len(objs)+1} /Root {len(objs)} 0 R >>\n"
                f"startxref\n{xref_pos}\n%%EOF").encode()
        return bytes(out)

    return serialize(d.pages)


if __name__ == "__main__":
    with open("public/resume.pdf", "wb") as f:
        f.write(build())
    print("wrote public/resume.pdf")
