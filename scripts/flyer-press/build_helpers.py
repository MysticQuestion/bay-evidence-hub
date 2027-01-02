#!/usr/bin/env python3
"""Shared canonical HTML layout components (English & Spanish), PDF builder, and automated zero-overflow page auditor."""
import re
import shutil
import subprocess
from pathlib import Path

PRESS_DIR = Path(__file__).resolve().parent
REPO_ROOT = PRESS_DIR.parents[1]
ASSETS_DIR = PRESS_DIR / "assets"
PRINT_ASSETS = ("print-system.css", "bayevidence-b-icon.png")
SRC_DIR = REPO_ROOT / ".tmp-flyer-preview"
PDF_DIR = SRC_DIR


def render_brand_crown(series_badge: str, lang: str = "en") -> str:
    tagline = (
        "Datos Verificados para un Área de la Bahía Más Responsable"
        if lang == "es"
        else "Facts for a More Accountable Bay Area"
    )
    pillars = (
        'INVESTIGAR <span class="dot">&bull;</span> VERIFICAR <span class="dot">&bull;</span> INFORMAR <span class="dot">&bull;</span> EMPODERAR'
        if lang == "es"
        else 'INVESTIGATE <span class="dot">&bull;</span> VERIFY <span class="dot">&bull;</span> INFORM <span class="dot">&bull;</span> EMPOWER'
    )
    alt = "Emblema de BayEvidence" if lang == "es" else "BayEvidence emblem"
    return f"""
      <div class="top-accent-bar"><div class="bar-navy"></div><div class="bar-cobalt"></div></div>
      <header class="brand-crown">
        <div class="brand-lockup">
          <img src="bayevidence-b-icon.png" alt="{alt}" class="brand-icon" />
          <div class="brand-text-group">
            <div class="brand-wordmark"><span class="bay">Bay</span><span class="evidence">Evidence</span></div>
            <div class="brand-tagline">{tagline}</div>
          </div>
        </div>
        <div class="brand-meta-right">
          <div class="series-id-pill">{series_badge}</div>
          <div class="brand-pillars">{pillars}</div>
        </div>
      </header>
    """


def render_masthead(
    eyebrow: str,
    title: str,
    subtitle: str,
    scope_lines: str = "Alameda &bull; Contra Costa<br/>San Francisco Counties",
    compact: bool = False,
    scope_label: str = "Coverage Area",
) -> str:
    cls = "doc-masthead doc-masthead-compact" if compact else "doc-masthead"
    sub_html = f'<div class="doc-subtitle">{subtitle}</div>' if subtitle else ""
    return f"""
      <div class="{cls}">
        <div>
          <div class="doc-eyebrow">{eyebrow}</div>
          <h1 class="doc-title">{title}</h1>
          {sub_html}
        </div>
        <div class="county-scope-box">
          <div class="county-scope-label">{scope_label}</div>
          <div class="county-scope-list">{scope_lines}</div>
        </div>
      </div>
    """


def render_masthead_es(
    eyebrow: str,
    title: str,
    subtitle: str,
    scope_lines: str = "Condados de Alameda,<br/>Contra Costa y San Francisco",
    compact: bool = False,
) -> str:
    return render_masthead(
        eyebrow=eyebrow,
        title=title,
        subtitle=subtitle,
        scope_lines=scope_lines,
        compact=compact,
        scope_label="Cobertura",
    )


def render_footer(
    doc_code: str,
    page_num: int,
    total_pages: int,
    right_note: str = "Edition: December 2026",
    lang: str = "en",
) -> str:
    if lang == "es":
        note = "Edición: Diciembre 2026" if right_note == "Edition: December 2026" else right_note
        series_lbl = "Serie Pública de Recursos · Alameda, Contra Costa y San Francisco"
        page_lbl = f"Página {page_num} de {total_pages}"
    else:
        note = right_note
        series_lbl = "Alameda, Contra Costa &amp; San Francisco Public Resource Series"
        page_lbl = f"Page {page_num} of {total_pages}"
    return f"""
      <footer class="page-footer">
        <div class="footer-left">
          <span class="footer-brand">BayEvidence</span>
          <span>&middot;</span>
          <span>bayevidence.com</span>
          <span>&middot;</span>
          <span>{series_lbl}</span>
        </div>
        <div class="footer-right">{doc_code} &middot; {note} &middot; {page_lbl}</div>
      </footer>
    """


def wrap_document(doc_title: str, pages_html: list[str], extra_css: str = "", lang: str = "en") -> str:
    joined_pages = "\n".join(pages_html)
    style_block = f"<style>{extra_css}</style>" if extra_css else ""
    audit_script = """
    <script>
      window.addEventListener('DOMContentLoaded', () => {
        const results = Array.from(document.querySelectorAll('.sheet-page')).map((p, idx) => {
          const footer = p.querySelector('.page-footer');
          const pRect = p.getBoundingClientRect();
          const fRect = footer ? footer.getBoundingClientRect() : null;
          const vOvf = Math.round(p.scrollHeight - p.clientHeight);
          const hOvf = Math.round(p.scrollWidth - p.clientWidth);
          const footerGapPx = fRect ? Math.round(pRect.bottom - fRect.bottom) : -999;
          return `p${idx+1}:vOvf=${vOvf}px/hOvf=${hOvf}px/fGap=${footerGapPx}px`;
        });
        document.body.setAttribute('data-layout-audit', results.join(' | '));
      });
    </script>
    """
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{doc_title} — BayEvidence</title>
  <link rel="stylesheet" href="print-system.css" />
  {style_block}
  {audit_script}
</head>
<body>
{joined_pages}
</body>
</html>
"""


def verify_layout_audit(audit: str, expected_pages: int | None = None) -> None:
    """Raise unless every sheet was audited, fits its bounds, and keeps its footer inside."""
    pages = re.findall(r"(p\d+):vOvf=(-?\d+)px/hOvf=(-?\d+)px/fGap=(-?\d+)px", audit)
    if not pages:
        raise RuntimeError("Layout audit is missing: no .sheet-page results were captured")
    if expected_pages is not None and len(pages) != expected_pages:
        raise RuntimeError(f"Expected {expected_pages} sheet page(s), audited {len(pages)}")
    # A negative footer gap means the footer is outside the sheet (-999: no footer).
    failed = [p for p, v_ovf, h_ovf, gap in pages if int(v_ovf) > 0 or int(h_ovf) > 0 or int(gap) < 0]
    if failed:
        raise RuntimeError(f"Layout audit failed on {', '.join(failed)}: [{audit}]")


def compile_pdf(html_filename: str, pdf_filename: str, expected_pages: int | None = None) -> str:
    """Relative paths resolve against SRC_DIR and PDF_DIR; absolute paths are used as given."""
    html_path = (SRC_DIR / html_filename).resolve()
    pdf_path = (PDF_DIR / pdf_filename).resolve()
    pdf_path.parent.mkdir(parents=True, exist_ok=True)

    audit_cmd = [
        "/usr/bin/google-chrome",
        "--headless",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--window-size=1000,1400",
        "--dump-dom",
        html_path.as_uri(),
    ]
    dom = subprocess.run(audit_cmd, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True).stdout
    m = re.search(r'data-layout-audit="([^"]+)"', dom)
    audit_str = m.group(1) if m else "no-audit"
    verify_layout_audit(audit_str, expected_pages)

    cmd = [
        "/usr/bin/google-chrome",
        "--headless",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_path}",
        html_path.as_uri(),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    print(f"Rendered {pdf_path.name} ({pdf_path.stat().st_size // 1024} KB) -> [{audit_str}]")
    return audit_str


def render_and_verify(doc_html: str, pdf_path: Path, html_path: Path, expected_pages: int) -> str:
    """Write the HTML beside its print assets, audit the layout, then print the PDF."""
    missing = [name for name in PRINT_ASSETS if not (ASSETS_DIR / name).is_file()]
    if missing:
        raise FileNotFoundError(f"Missing print assets in {ASSETS_DIR}: {', '.join(missing)}")
    html_path.parent.mkdir(parents=True, exist_ok=True)
    for name in PRINT_ASSETS:
        shutil.copyfile(ASSETS_DIR / name, html_path.parent / name)
    html_path.write_text(doc_html, encoding="utf-8")
    return compile_pdf(str(html_path), str(pdf_path), expected_pages)
