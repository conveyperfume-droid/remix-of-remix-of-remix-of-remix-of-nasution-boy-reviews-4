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


# Homepage refresh

- [x] Refresh the Nasution Boy homepage with a photo-led opening, editorial review grid, existing Callum collaboration, and clearer contact links; retain invoice and storyline pages.
- [x] Verify mobile and desktop layout, navigation, images, and existing tests.

# Creative illustrations

- [x] Generate and install a cohesive creator illustration and four review-category illustrations; keep real Reel evidence and invoice images unchanged.
- [x] Verify illustrations and text framing at 320px, 491px, and 1440px; all images load, navigation works, and existing tests pass.

# Illustration frame shapes

- [x] Replace plain square category frames with arch, asymmetric rounded, petal, and cut-corner shapes; curve the mobile opening illustration without changing invoice media.
- [ ] Check framing and layout on mobile and desktop.
