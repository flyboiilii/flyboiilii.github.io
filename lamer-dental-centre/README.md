# LA MER Dental Centre — unofficial website preview

A bilingual preview site (English at `/`, Arabic at `/ar`) for LA MER Dental Centre, Fujairah. Made for the clinic's review. Not the clinic's official site, not indexed.

## Facts and sources (all checked 13 December 2026)

| Fact on the site | Value used | Source |
| --- | --- | --- |
| Trading name | LA MER Dental Centre / مركز لا مير لطب الأسنان | The clinic's logo, its Instagram profile name and its reception wall sign. The clinic writes itself three ways (LAMER on Google and WhatsApp, LA MER … CENTRE on Instagram and the logo, Arabic لامير on Google and لا مير on Instagram); the logo and wall-sign pair is used, as instructed |
| Wordmark | LA MER / Dental Centre / لا مير / لطب الأسنان | Logo and reception wall sign |
| City | Fujairah | Google listing |
| Address | Flat 105, Al Shareef Tower, Al Ghurfah Rd, Fujairah | Google listing address field and the clinic's Instagram bio |
| Coordinates / map | 25.1310186, 56.3542819 | Google listing, place ID ChIJMZxX3qj59D4Rm0mFUbISGFw |
| WhatsApp | +971 58 884 4660 (0588844660) | Instagram bio, labelled "Mob/Whatsapp"; `wa.me/971588844660` resolves to the profile "LA MER DENTAL CENTER" |
| Landline | +971 9 277 1797 | Google listing and Instagram bio |
| Hours | Sun–Thu 9:30 AM–10:00 PM, Fri 5:00 PM–10:00 PM, Sat 10:30 AM–10:00 PM | Google listing hours panel |
| Google rating | 5.0 from 272 reviews | Google listing |
| Treatments | Porcelain veneers; smile design (Smile 3D, Smile Creation) | The clinic's own Instagram highlight titles: القشور الخزفية, Smile 3D, Smile Creation |
| Instagram | instagram.com/lamerclinic | The clinic's own profile |

Google Maps place: https://www.google.com/maps/search/?api=1&query=LAMER+DENTAL+CENTER&query_place_id=ChIJMZxX3qj59D4Rm0mFUbISGFw

### Treatments: the clinic's own two, nothing more

Only porcelain veneers and smile design are published by the clinic itself. Implants, orthodontics, whitening, extractions and general dentistry are absent from the page: nothing the clinic controls names them, and reviews are not the clinic's own claims. The education sections (what a veneer involves, how a smile is planned) are labelled on the page as general education, not as this clinic's services or results.

### No prices, and no consultation fee

The clinic publishes no treatment prices. Its reply to a one-star review states a consultation policy with a 100 AED fee where a patient does not proceed with treatment; that is a review reply, not a published price, so it is not printed anywhere on the page.

### Doctors: no roster

The clinic publishes no doctor names or bios. Reviews name several dentists; reviews are not a roster, so no doctors section is built.

### Deliberately left out

- **Prices and the consultation fee.** Not published by the clinic.
- **Patient photographs.** The listing's smile close-up is a patient photo and is not reused.
- **Facebook, email.** None published by the clinic.

## Illustrations and photography

The hero photograph and the photo in the "Inside the clinic" band are the clinic's own photographs from its public Google listing (reception and treatment room), captioned on the page as exactly that. No stock photography is used. Before/after pairs are generated illustrations, captioned as illustrations. 3D explainers use the template's models.

## Build

```
npm install
npm run build   # static export into out/
```

Base path is `/lamer-dental-centre`, matching the repository name on GitHub Pages.
