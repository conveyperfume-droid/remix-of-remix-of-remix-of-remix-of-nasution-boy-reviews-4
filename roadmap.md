# Nasution Boy corrections

- [x] Keep the complete logo inside its square border in preview and PDF/PNG downloads; mobile/desktop downloads verified and stored PDF refreshed.
  - Rule: the logo and all four sides of its frame must remain visible in the invoice and its downloads.
  - Checked invoice preview, PDF/PNG shared export, print layout, and stored-PDF generator; each now preserves the inset border.
  - Read homepage logo (object-contain, no clipped frame) and storyline downloads (unchanged pre-rendered documents, no shared invoice logo frame); neither needs this correction. No database or background invoice flow exists.

- [x] Ensure PDF embeds the decoded logo and Reel cover directly in the final image; mobile and desktop PDF/PNG downloads verified with both images visible and identical raster content.

- [x] Restore the Nasution Boy homepage and shared metadata; GGS remix work is superseded by the user's correction.
- [x] Download PDF and PNG from the actual invoice displayed on the current screen.
- [x] Remove outer black shadows and the summary shadow from preview and downloads.
- [x] Crop exactly to the invoice frame, excluding the surrounding page, toolbar and copy control.
- [x] Verify actual PDF and PNG downloads on mobile and desktop without console errors.
- [x] Visually inspect both PDFs against preview; correct font-loading errors and remove the copy control from exports.
- [x] Regenerate and upload the stored invoice PDF using the same visitor download path.
- [x] Ensure every invoice image is loaded before PNG capture and verify the downloaded file.
- [x] Invoice PNG embeds the Nasution Boy logo and Reel cover as data URLs before capture; verified in the downloaded file, and the download now fails with a visible message instead of exporting without them.


# Remix: Agri Sora

- [ ] Homepage becomes Agri Sora once the user says what the business is and what the site should do.
- [ ] Old Nasution Boy pages: keep for now until the user picks keep / delete / invoice-only.
- [x] Post-remix check: invoice page renders, PDF and PNG downloads work, no console errors.
