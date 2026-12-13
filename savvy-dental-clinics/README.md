# Savvy Dental Clinics, Al Wurud — unofficial website preview

A bilingual preview site (English at `/`, Arabic at `/ar`) for the Savvy Dental Clinics branch on Al Urubah Road, Al Wurud, Riyadh. Made for the clinic's review. Not the clinic's official site, not indexed.

Savvy is a chain, not a single small clinic: its company page says it was founded in 2005 and runs 11 clinics, and the brand also appears on a page claiming more than 20 clinics and 20 specialists. The page therefore says "a branch of Savvy Dental Clinics", not "our clinic", and the treatments list is labelled as the brand's, not this branch's.

## Facts and sources (all checked 13 December 2026)

| Fact on the site | Value used | Source |
| --- | --- | --- |
| Trading name | Savvy Dental Clinics | Google Business listing; Instagram profile name |
| Arabic name | عيادات سافي لطب وتجميل الأسنان | Google Business listing and the illuminated sign photographed on it |
| Address | Al Urubah Rd, Al Wurud, Riyadh 12252 | Google Business listing (the lead sheet's Al Batha entry was wrong) |
| Coordinates | 24.7197528, 46.6885414 | Google Business listing |
| Phone | +966 9200 05796 | Google listing (the only number shown) |
| WhatsApp | +966 53 900 4407 | The clinic's Instagram bio, labelled واتساب; `wa.me/966539004407` resolves to a profile named "عيادات سافي لطب الاسنان" |
| Hours | Sun–Wed 10:00 AM–10:00 PM, Thu 10:00 AM–6:00 PM, Fri closed, Sat 10:00 AM–7:00 PM | Google listing hours panel |
| Google rating | 4.3 from 897 reviews | Google listing |
| Tagline (English) | "Aesthetic & Dental care" | The clinic's logo wordmark |
| Tagline (Arabic) | «نخبة أطباء وخبراء تجميل الأسنان بالرياض» | The clinic's Instagram bio |
| Treatments | orthodontics, implants, cosmetic, laser, restorative and prosthodontic, pediatric, gum treatments, whitening, sedation, oral surgery | The brand's own company page (LinkedIn) |
| Instagram | instagram.com/savvydental_riyadh | Clinic profile |

Google Maps place: https://www.google.com/maps/search/?api=1&query=%D8%B9%D9%8A%D8%A7%D8%AF%D8%A7%D8%AA+%D8%B3%D8%A7%D9%81%D9%8A+%D9%84%D8%B7%D8%A8+%D9%88%D8%AA%D8%AC%D9%85%D9%8A%D9%84+%D8%A7%D9%84%D8%A7%D8%B3%D9%86%D8%A7%D9%86+-+Savvy+Dental+Clinics&query_place_id=ChIJcUjZQN0CLz4RtQivf81A-Dg

### Thursday's hours

Google says Thursday closes at 6:00 PM; a page of the clinic's own says 4:00 PM. The page publishes Google's time, because that is what patients see, and adds a line that the clinic can confirm. Both versions are not printed.

### Deliberately left out

- **Doctors.** The clinic has an Instagram highlight called "Our Doctors", but it is images with no readable names. Reviews name doctors; reviews are not a roster. No doctors section.
- **Prices.** Nothing published by the clinic. The SAR 515 figure in one review is a review, not a price.
- **Branch-specific services.** The list is the brand's, and the page says so.
- **The dead domain.** savvydental.net is registered and serves a broken hosting page with no working HTTPS. Nothing on the preview mentions it; that belongs in the pitch, not on the page.
- **The existing Vercel demo** at savvydental.vercel.app is not referenced.

## Illustrations and photography

Hero photograph is licensed stock (CC BY 2.0, Wikimedia Commons), captioned as a stock photo and not this clinic. Before/after pairs are generated illustrations, captioned as illustrations. 3D explainers use the template's models.

## Build

```bash
npm install
npm run build   # static export to out/
```

`basePath: /savvy-dental-clinics`, every asset path prefixed, every route `noindex, nofollow`.

## Credit

Site by Hady Ashraf — https://flyboiilii-ai.github.io/
