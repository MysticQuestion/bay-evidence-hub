# Versioned public resource downloads

Polished, reviewed artifacts land here only after editorial review.
Do not place unreviewed source PDFs, medical content, or placeholder files in this directory.

Expected layout after integration:
  /downloads/resources/v2026-11-05/<human-filename>.{pdf,csv,md,html}

CI (`scripts/check-resource-downloads.mjs`) fails the build if the manifest points at a missing or corrupt file, or if a linked download URL would return HTML.
