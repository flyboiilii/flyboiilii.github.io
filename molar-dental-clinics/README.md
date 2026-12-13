# Molar Dental Clinics — unofficial website preview

A bilingual preview site (English at `/`, Arabic at `/ar`) made for Molar Dental Clinics, Dhahrat Laban, Riyadh, so the clinic can look at a website before deciding whether it wants one. It is not the clinic's official site, it is not indexed, and nothing on it is a claim the clinic has not already published.

Built with Next.js (static export), three.js for four general dental explainers, and a WhatsApp booking link. The design system, 3D models and section structure come from Hady Ashraf's dental template (`flyboiilii/drahmedelhoshy`, tag `dental-template-v1`), restructured to the preview layout.

## What the page carries, and where every fact came from

All clinic facts were verified on 13 December 2026 from public sources. No price, warranty, doctor, review quote, certification or before-and-after case appears anywhere on the site.

| Fact on the site | Value used | Source |
| --- | --- | --- |
| Trading name (English) | Molar Dental Clinics | Google Business listing `Molar dental clinics`; Instagram profile name |
| Trading name (Arabic) | عيادات مولر لطب الأسنان | Instagram profile name (the form the clinic uses itself) |
| Address | 6882 Al Shifa, Dhahrat Laban, 4586, Riyadh 13784 | Google Business listing |
| Coordinates | 24.6240481, 46.5514783 | Google Business listing |
| Phone | +966 57 070 7029 | Google listing; Instagram bio («للحجز والاستفسارات 0570707029») |
| WhatsApp | +966 57 070 7029 | `https://wa.me/966570707029` resolves to a live WhatsApp Business profile named "molar clinics عيادات مولر لطب الأسنان" |
| Hours | Sun–Thu 8:00 AM–12:00 AM, Fri–Sat 4:00 PM–12:00 AM | Google listing hours panel; matches the clinic's own Instagram bio |
| Google rating | 4.7 from 1,055 reviews | Google listing, 13 Dec 2026 |
| Tagline in the hero | «تجدنا حينما تبحث عن إبتسامة مختلفة» | The clinic's own Linktree (`linktr.ee/molar_clinics`) |
| Instagram | instagram.com/molar_clinics | Clinic profile |

Google Maps place: https://www.google.com/maps/search/?api=1&query=Molar+dental+clinics&query_place_id=ChIJ703zVw8fLz4RWMUhxgNj0xM

### Deliberately left out

- **Treatments.** The clinic publishes no service list (Google "About" tab, Instagram bio, Linktree and Facebook carry none), so the page has no treatments section and no treatments strip. The four 3D sections are general dental education, labelled as such, and are not a statement of this clinic's services.
- **Doctors.** The clinic publishes no doctor names or titles on any page that could be reached. Reviewers name doctors; reviews are not a source for a clinic's own roster, so no doctors section exists.
- **Prices, warranties, before-and-after cases, founding date.** None published, none invented.

## Illustrations and photography

- The hero photograph is licensed stock (CC BY 2.0, Wikimedia Commons), captioned on the page as a stock photo and not this clinic.
- The before/after pairs are generated illustrations, captioned on the page as illustrations and not this clinic's cases or results.
- The 3D explainers use the template's own models.

## Build

```bash
npm install
npm run build   # static export to out/
```

The export is configured with `basePath: /molar-dental-clinics` for GitHub Pages project hosting. Every model, Draco, Basis, font and image path is prefixed with that base path. Every route carries `noindex, nofollow`.

## Credit

Site by Hady Ashraf — https://flyboiilii-ai.github.io/
