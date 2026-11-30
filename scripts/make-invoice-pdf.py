#!/usr/bin/env python3
"""Regenerate the 3Second invoice PDF so it matches the on-screen page.

The PDF is a print of the live route, so any change to
src/routes/invoice-3second.tsx must be followed by re-running this script
and re-uploading the result, otherwise the download drifts from the preview.

    python3 scripts/make-invoice-pdf.py            # writes /tmp/invoice-pdf/Invoice_Nasution_Boy_3Second.pdf
    python3 scripts/make-invoice-pdf.py --upload   # also uploads it as a project asset

Requires the dev server on http://localhost:8080.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import asyncio

from playwright.async_api import async_playwright

ROUTE = "http://localhost:8080/invoice-3second"
OUT_DIR = Path(tempfile.gettempdir()) / "invoice-pdf"
PDF_NAME = "Invoice_Nasution_Boy_3Second.pdf"
POINTER = Path("src/assets/Invoice_Nasution_Boy_3Second.pdf.asset.json")
SCALE = 0.72  # keeps the whole invoice on a single A4 sheet


def build_pdf(target: Path) -> None:
    async def run() -> None:
        async with async_playwright() as playwright:
            browser = await playwright.chromium.launch(headless=True)
            context = await browser.new_context(viewport={"width": 794, "height": 1123})
            page = await context.new_page()
            await page.goto(ROUTE, wait_until="networkidle")
            await page.wait_for_function(
                "document.fonts && document.fonts.status === 'loaded'", timeout=20000
            )
            await page.wait_for_timeout(1200)
            await page.pdf(
                path=str(target),
                format="A4",
                print_background=True,
                margin={"top": "0", "bottom": "0", "left": "0", "right": "0"},
                scale=SCALE,
            )
            await browser.close()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    asyncio.run(run())

    info = subprocess.run(["pdfinfo", str(target)], capture_output=True, text=True).stdout
    pages = next((line for line in info.splitlines() if line.startswith("Pages")), "Pages: ?")
    print(f"wrote {target} ({target.stat().st_size} bytes, {pages.strip()})")
    if "Pages:           1" not in info:
        print("warning: the invoice no longer fits on one A4 page", file=sys.stderr)


def upload(target: Path) -> None:
    result = subprocess.run(
        ["lovable-assets", "create", "--file", str(target), "--filename", PDF_NAME],
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        print(result.stdout + result.stderr, file=sys.stderr)
        raise SystemExit("upload failed")
    payload = json.loads(result.stdout[result.stdout.index("{") :])
    POINTER.write_text(json.dumps(payload, indent=2) + "\n")
    print(f"updated {POINTER} -> {payload['url']}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--upload", action="store_true", help="upload the PDF and refresh the asset pointer")
    args = parser.parse_args()

    pdf = OUT_DIR / PDF_NAME
    build_pdf(pdf)
    if args.upload:
        upload(pdf)
