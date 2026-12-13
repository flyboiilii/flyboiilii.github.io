# Almadar Dental Clinic — unofficial website preview

A bilingual preview site (English at `/`, Arabic at `/ar`) made for Almadar Dental Clinic, Al Shifa / Badr, Riyadh, so the clinic can look at a website before deciding whether it wants one. It is not the clinic's official site, it is not indexed, and nothing on it is a claim the clinic has not already published.

Built with Next.js (static export), three.js for four general dental explainers, and a WhatsApp booking link. The design system, 3D models and section structure come from Hady Ashraf's dental template (`flyboiilii/drahmedelhoshy`, tag `dental-template-v1`), restructured to the preview layout.

## What the page carries, and where every fact came from

All clinic facts were verified on 13 December 2026 from public sources. No price, warranty, doctor, review quote, certification or before-and-after case appears anywhere on the site.

| Fact on the site | Value used | Source |
| --- | --- | --- |
| Trading name (English) | Almadar Dental Clinic | Google Business listing |
| Trading name (Arabic) | مجمع عيادات المدار لطب الأسنان والجلدية | Google Business listing and the clinic's own signage |
| Address | 2686 Al Khalil Ibn Ahmad, Badr, Riyadh 14724 | Google Business listing |
| District note | The clinic describes its location as Al Shifa | Clinic Instagram and Facebook |
| Coordinates | 24.5418593, 46.6954038 | Google Business listing |
| Phone | +966 11 208 6177 | Google listing; group website contact block |
| WhatsApp | +966 50 360 5899 | `https://wa.me/966503605899` resolves to a live WhatsApp profile named "عيادات المدار حي الشفا"; also the Google listing's website button (`wsend.co/966503605899`) and the clinic's Facebook and X booking number |
| Hours | Sun–Thu and Sat 8:00 AM–9:30 PM, Fri 2:30 PM–9:00 PM | Google listing hours panel |
| Google rating | 4.2 from 1,309 reviews | Google listing, 13 Dec 2026 |
| Tagline in the hero | «ابتسامتك تستاهل الأفضل!» | The clinic's own Instagram bio |
| Instagram | instagram.com/almadar_medical | Clinic profile |
| Treatments | cleaning, orthodontics, whitening, implants, fixed and removable implants, fillings, night guards, X-rays | The clinic group's website, https://madarr.com.sa/ (dental section, Arabic and English versions) |

Google Maps place: https://www.google.com/maps/search/?api=1&query=Almadar+Dental+Clinic&query_place_id=ChIJ3db442kOLz4R9l6l6siVquc

### The treatments list is the group's, not this branch's

The eight treatments come from the clinic group's site, whose address block is a different branch. The section heading says so, and a note under the list says it again: the list is the group's published dental offering, and the clinic's own Instagram names teeth, orthodontics, implants and cosmetic dentistry. A visitor is told to ask the clinic what this branch offers.

### Deliberately left out

- **Doctors.** The clinic publishes four doctor names only as Instagram highlight titles, with no titles, specialities or bios. Reviewers name doctors too; reviews are not a source for a clinic's own roster. No doctors section exists.
- **Prices, warranties, before-and-after cases, founding date.** None published, none invented.
- **Insurance.** Nothing published.

## Illustrations and photography

- The hero photograph is licensed stock (CC BY 2.0, Wikimedia Commons), captioned on the page as a stock photo and not this clinic.
- The before/after pairs are generated illustrations, captioned on the page as illustrations and not this clinic's cases or results.
- The 3D explainers use the template's own models.

## Build

```bash
npm install
npm run build   # static export to out/
```

The export is configured with `basePath: /almadar-dental-clinic` for GitHub Pages project hosting. Every model, Draco, Basis, font and image path is prefixed with that base path. Every route carries `noindex, nofollow`.

## Credit

Site by Hady Ashraf — https://flyboiilii-ai.github.io/
