#!/usr/bin/env python3
"""Regenerate the 3Second invoice PDF from the on-screen article.

The PDF embeds a screenshot of the live route, so any change to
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
OUT_DIR = Path(tempfile.gettempdir()) / "browser" / "invoice-pdf"
PDF_NAME = "Invoice_Nasution_Boy_3Second.pdf"
POINTER = Path("src/assets/Invoice_Nasution_Boy_3Second.pdf.asset.json")


def build_pdf(target: Path) -> None:
    async def run() -> None:
        async with async_playwright() as playwright:
            browser = await playwright.chromium.launch(headless=True)
            context = await browser.new_context(viewport={"width": 794, "height": 1123}, device_scale_factor=3)
            page = await context.new_page()
            await page.goto(ROUTE, wait_until="networkidle")
            await page.wait_for_function(
                "document.fonts && document.fonts.status === 'loaded'", timeout=20000
            )
            article = page.locator("article")
            await article.evaluate("async el => { await document.fonts.ready; await Promise.all([...el.querySelectorAll('img')].map(img => img.decode())); }")
            # Exercise the exact visitor download path, not print styles or a separate composition.
            async with page.expect_download(timeout=120000) as event:
                await page.get_by_role("button", name="Unduh PDF", exact=True).click()
            await (await event.value).save_as(str(target))
            await browser.close()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    asyncio.run(run())

    info = subprocess.run(["pdfinfo", str(target)], capture_output=True, text=True).stdout
    pages = next((line for line in info.splitlines() if line.startswith("Pages")), "Pages: ?")
    print(f"wrote {target} ({target.stat().st_size} bytes, {pages.strip()})")
    if "Pages:           1" not in info:
        raise SystemExit("The invoice must fit on exactly one page")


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
