#!/usr/bin/env python3
"""
Starter template for generating any future Bay Evidence flyer simultaneously in
English (EN) and Spanish (ES) using the canonical Civic Editorial Modernism print
engine (build_helpers.py) with automatic zero-overflow geometry verification.

Usage:
  python3 scripts/flyer-press/new_bilingual_flyer_template.py
"""
from pathlib import Path
from build_helpers import (
    render_and_verify,
    render_brand_crown,
    render_footer,
    render_masthead,
    render_masthead_es,
    wrap_document,
)

REPO_ROOT = Path(__file__).resolve().parents[2]
DOWNLOADS_DIR = REPO_ROOT / "public" / "downloads"


def build_english_body() -> str:
    return """
    <div class="callout-brick">
      <div class="cb-kicker">IMMEDIATE DISPATCH · VERIFY WALK-IN HOURS BEFORE TRAVELING</div>
      <div class="cb-body">
        Dial <strong>2-1-1</strong> (Alameda <code>1-888-886-9660</code> · Contra Costa <code>1-800-830-5380</code>)
        or <strong>3-1-1</strong> (San Francisco <code>415-701-2311</code>) to confirm intake schedules.
      </div>
    </div>
    <div class="sec-hdr">
      <span class="sec-num">01</span>
      <span class="sec-title">Verified County Intake Directory</span>
      <span class="sec-sub">Addresses, direct phone numbers &amp; main points of contact</span>
    </div>
    <table class="be-table">
      <thead>
        <tr>
          <th style="width:26%">Agency / Program</th>
          <th style="width:30%">Street Address &amp; Hours</th>
          <th style="width:22%">Phone &amp; Web</th>
          <th style="width:22%">Main Point of Contact</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>■ Alameda Example Hub</strong></td>
          <td>2000 San Pablo Ave, Oakland, CA 94612<br><span class="muted">Mon–Fri 8:30am–5:00pm</span></td>
          <td><code>510-268-2000</code><br>alamedacountysocialservices.org</td>
          <td>Public Benefits Intake Window</td>
        </tr>
      </tbody>
    </table>
    """


def build_spanish_body() -> str:
    return """
    <div class="callout-brick">
      <div class="cb-kicker">ATENCIÓN INMEDIATA · CONFIRME HORARIOS ANTES DE VIAJAR</div>
      <div class="cb-body">
        Marque <strong>2-1-1</strong> (Alameda <code>1-888-886-9660</code> · Contra Costa <code>1-800-830-5380</code>)
        o <strong>3-1-1</strong> (San Francisco <code>415-701-2311</code>) y pida intérprete en español.
      </div>
    </div>
    <div class="sec-hdr">
      <span class="sec-num">01</span>
      <span class="sec-title">Directorio Verificado de Ventanillas por Condado</span>
      <span class="sec-sub">Direcciones exactas, teléfonos directos y puntos principales de contacto</span>
    </div>
    <table class="be-table">
      <thead>
        <tr>
          <th style="width:26%">Agencia / Programa</th>
          <th style="width:30%">Dirección y Horario</th>
          <th style="width:22%">Teléfono y Web</th>
          <th style="width:22%">Punto Principal de Contacto</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>■ Sede Ejemplo Alameda</strong></td>
          <td>2000 San Pablo Ave, Oakland, CA 94612<br><span class="muted">Lun–Vie 8:30am–5:00pm</span></td>
          <td><code>510-268-2000</code><br>alamedacountysocialservices.org</td>
          <td>Ventanilla de Admisión en Español</td>
        </tr>
      </tbody>
    </table>
    """


def build_document(lang: str, kicker: str, title: str, subtitle: str, edition_badge: str, body: str) -> str:
    doc_code = "BE-RES-XX-ES" if lang == "es" else "BE-RES-XX"
    masthead = render_masthead_es if lang == "es" else render_masthead
    page = (
        '<section class="sheet-page">'
        + render_brand_crown(f"{doc_code} · {edition_badge}", lang)
        + masthead(kicker, title, subtitle)
        + body
        + render_footer(doc_code, 1, 1, lang=lang)
        + "</section>"
    )
    return wrap_document(title, [page], lang=lang)


def main() -> None:
    slug = "bay-evidence-future-flyer-example"
    en_doc = build_document(
        lang="en",
        kicker="THREE-COUNTY PUBLIC RESOURCE DIRECTORY · ALAMEDA · CONTRA COSTA · SAN FRANCISCO",
        title="Replace With Future Flyer English Title",
        subtitle="Concise operational subtitle listing covered programs, counties, and statutory references",
        edition_badge="VERIFIED BILINGUAL EDITION · ENGLISH",
        body=build_english_body(),
    )
    es_doc = build_document(
        lang="es",
        kicker="DIRECTORIO PÚBLICO DE TRES CONDADOS · ALAMEDA · CONTRA COSTA · SAN FRANCISCO",
        title="Reemplazar con el Título en Español del Folleto",
        subtitle="Subtítulo operativo claro con los programas, condados y referencias legales cubiertas",
        edition_badge="EDICIÓN BILINGÜE VERIFICADA · ESPAÑOL",
        body=build_spanish_body(),
    )

    out_dir = REPO_ROOT / ".tmp-flyer-preview"
    out_dir.mkdir(exist_ok=True)
    render_and_verify(en_doc, out_dir / f"{slug}-en.pdf", out_dir / f"{slug}-en.html", expected_pages=1)
    render_and_verify(es_doc, out_dir / f"{slug}-es.pdf", out_dir / f"{slug}-es.html", expected_pages=1)
    print(f"Rendered bilingual preview pair in {out_dir}. Move into {DOWNLOADS_DIR} and register in BILINGUAL_FLYER_CATALOG.")


if __name__ == "__main__":
    main()
