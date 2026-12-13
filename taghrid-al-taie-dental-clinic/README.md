# Dr. Taghrid Al-Taie Dental Clinic website preview

Bilingual website preview for the clinic's review. This is an unofficial preview, not the clinic's official site. Clinic details are based on public listings. AI-generated image examples are illustrative only and are not Dr. Taghrid patient cases or outcomes. The hero image is third-party stock, explicitly captioned as not the clinic. See `public/stock/README.txt` for the image sources and license references.

The four 3D dental sequences are general educational illustrations, not clinic-specific guidance or results.

Built from Hady Ashraf's dental website template. Do not treat any preview content as clinic endorsement.


## GitHub Pages publish checklist

Before each publish, verify all of the following:

1. Set Next.js `basePath` to the exact repository name, so Pages assets and links stay beneath the project URL.
2. Include `.nojekyll` at the static export root so Next's `_next` directory is served.
3. Prefix any runtime-loaded model, Draco decoder, Basis transcoder, and handwritten asset URL with the same base path.
4. Confirm the page metadata is `noindex, nofollow` and `robots.txt` disallows crawling.
5. Immediately before pushing, run `git remote -v` and confirm it is the demo repository, not the source template.
6. Verify the live English and Arabic pages visually, inspect their network/asset paths, disclosure, WhatsApp links, and noindex after deployment.
