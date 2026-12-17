GEOSITE INTEL V5 — SAFE CLIMATE DEMO REPAIR

This is a repair patch, not a complete site replacement. It uses the V3 mobile-fixed homepage as its base and separates the interactive Kasson Road demonstration from the homepage. The homepage includes the two map previews. All Kasson imagery, styles, and scripts are embedded into the two HTML files; no new folders or CSS/JS uploads are required.

1. Back up the existing publishing branch or note its current commit.
2. Extract this ZIP to a local folder. Open index.html and click the climate demonstration link. The demo should switch seasons, show/hide shadows and enlarge maps. The existing GeoSite logo and portfolio images still use their original live URLs, so the preview needs internet for those images.
3. In the SAME GitHub Pages publishing directory where the original homepage lived, upload ONLY index.html and kasson-climate-demo.html together. Do not upload READ_ME_FIRST.txt. Replace index.html, add kasson-climate-demo.html. Do not upload the ZIP itself. Do not delete or replace existing site assets, other pages, CNAME or configuration.
4. Wait for the GitHub Pages deployment to finish in GitHub Actions. Test https://geositeintel.com/?v=5 and https://geositeintel.com/kasson-climate-demo.html?v=5 on desktop and mobile.
5. V4's kasson-integrated.css and climate-demo/ folder are no longer referenced by the homepage. They can remain in the repository for now; do not remove unrelated files.

If other existing pages or images were accidentally overwritten during V4 upload, this patch does not restore those files. Restore them from your last working GitHub commit. The V3 rollback ZIP is also available separately if you need to restore just the homepage.
