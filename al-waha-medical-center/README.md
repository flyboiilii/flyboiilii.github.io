# Al Waha Medical Center — dental clinic preview

A bilingual preview site (English at `/`, Arabic at `/ar`) for the dental clinic at Al Waha Medical Center, Al Sharq, Sharjah. Made so the clinic can look at a website before deciding whether it wants one. It is not the clinic's official site, it is not indexed, and nothing on it is a claim the clinic has not already published.

The name says Medical Center, but the listing's primary category is Dentist, the building signage reads AL WAHA MEDICAL CENTRE / LADY DENTIST / DENTAL with separate DENTAL and ORTHODONTIC window signs, and the reviews are dental reviews. So this is a dental page, not a page for the whole medical centre, and it makes no claim about the general-medicine side.

## Facts and sources (all checked 13 December 2026)

| Fact on the site | Value used | Source |
| --- | --- | --- |
| Trading name | Al Waha Medical Center | Google Business listing |
| Arabic name | مركز الواحة الطبي | Building signage photographed on the listing |
| Address | Street 40, Al Sharq St, opposite Baby Park Center, Al Majarra, Sharjah | Google Business listing |
| Coordinates | 25.3677944, 55.3951738 | Google Business listing |
| Phone and WhatsApp | +971 6 565 4542 | Google listing and the sign; `wa.me/97165654542` resolves to WhatsApp for that number |
| Hours | Sun, Mon, Tue, Sat 9:00 AM–1:00 PM and 4:30–9:00 PM; Wed 9:00 AM–1:00 PM and 4:00–9:00 PM; Thu 9:00 AM–1:30 PM and 4:30–9:00 PM | Google listing hours panel |
| Google rating | 4.8 from 375 reviews | Google listing |
| Motto in the hero | "Providing beautiful smiles and better health at any age" | The clinic's About text, as quoted by two directory listings |
| Instagram | instagram.com/alwahamcsharjah | Clinic profile |

Google Maps place: https://www.google.com/maps/search/?api=1&query=Al+Waha+Medical+Center&query_place_id=ChIJvZZKdyRaXz4RiG0xVALD4RU

### Friday hours are deliberately not published

The listing gives Friday as 4:30 AM – 9:30 PM, which is almost certainly a typo for 4:30 PM. Rather than publish a time that is probably wrong, the hours section shows the other six days and says plainly that Friday is not listed and that the clinic should be asked.

### Deliberately left out

- **Treatments.** The clinic publishes no service list of its own (its Instagram bio is cut off by Instagram itself, and the service lists that exist are directories' categorisation). The page therefore carries no treatments section; the four 3D sections are general dental education, labelled as such.
- **Doctors.** No roster is published by the clinic. Names in directories and reviews are not a clinic roster, so there is no doctors section.
- **Prices, warranties, cases, founding date, insurance.** None published, none invented.
- **The medical (non-dental) side.** Nothing current confirms it, so the page does not describe it.

## Illustrations and photography

- The hero photograph is licensed stock (CC BY 2.0, Wikimedia Commons), captioned on the page as a stock photo and not this clinic. The clinic's own two signage photographs are not used, because they are the clinic's images and this preview is not the clinic's site.
- The before/after pairs are generated illustrations, captioned as illustrations and not this clinic's cases.
- The 3D explainers use the template's own models.

## Build

```bash
npm install
npm run build   # static export to out/
```

`basePath: /al-waha-medical-center-demo-instinct`, every model, Draco, Basis, font and image path prefixed, every route `noindex, nofollow`.

## Credit

Site by Hady Ashraf — https://flyboiilii-ai.github.io/
