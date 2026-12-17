# Al Waha Medical Center, Al Sharq Street, Sharjah: unofficial website preview

A bilingual preview (English at `/`, Arabic at `/ar/`) for Al Waha Medical Center, Street no 40,
Al Sharq Street, Sharjah. Made for the clinic to review. It is not the clinic's official site and
it is not indexed (`noindex, nofollow, nocache` on both routes, and `robots.txt` disallows everything).

Built and checked on 17 December 2026.

## Facts and sources

| Fact on the page | Value used | Source |
| --- | --- | --- |
| Trading name (English) | Al Waha Medical Center | The clinic's own sign (AL WAHA MEDICAL CENTRE, WMC) and its Google listing |
| Trading name (Arabic) | مركز الواحة الطبي | The same sign and the lettering on its door |
| Address | Street no 40, Al Sharq Street, opposite Baby Park Center, Sharjah | Google listing address field, read 17 Dec 2026 |
| Landmark note | The listing's own note names a trading company, الصفقة الرابحة للتجارة, not the clinic | The listing, read 17 Dec 2026. Shown as a note, because a visitor looking for a clinic name will not find it |
| Phone | 06 565 4542 (+971 6 565 4542) | The listing's phone field and the clinic's own sign (TEL/FAX 06-5654542) |
| WhatsApp | **No button on this page.** `wa.me/97165654542` returns a plain number with no business profile name, checked 17 Dec 2026, so the number is unconfirmed rather than absent. The page is phone-first: the number is printed plainly, as a call link and as text | As above |
| Hours | Sat, Sun, Mon, Tue 9:00-13:00 and 16:30-21:00; Wed 9:00-13:00 and 16:00-21:00; Thu 9:00-13:30 and 16:30-21:00; **Friday omitted** | The listing's hours panel, read from its per-day entries on 17 Dec 2026. Friday's entry reads 4:30 AM to 9:30 PM, which cannot be right, so no Friday time is printed anywhere on the page |
| Rating | 4.8 from 376 reviews | Google listing, 17 Dec 2026 |
| Review topics | Prices 20, service 16, extraction 8, the dentist 7 | The listing's own review-topic chips, read 17 Dec 2026 |
| Badges | Woman-owned business; the sign adds LADY DENTIST under the clinic's name | The listing's badge, and the clinic's own sign |
| Web presence | **None.** The listing's website field is `m.me`, a Facebook Messenger chat link. No site, no menu, no roster published anywhere we could find | Listing read 17 Dec 2026, plus name searches in English and Arabic |
| Photographs | The reception desk, the waiting area, the doorway into the treatment room, the desk from behind, the door lettering and the building at night | The clinic's own photographs on its public Google listing, downloaded 17 Dec 2026 |

Google Maps place: https://www.google.com/maps/search/?api=1&query=Al+Waha+Medical+Center+Sharjah

### Review quote

Mahmoud Ashour, two months ago, on the clinic's Google listing, quoted as written in Arabic:
"عياده جيده واهتمام كامل ومتابعه مستمره". Chosen because it is typical: the reviews are about
attention and follow-up far more often than about a result. The loudest review on the page, a
month-old account of a four-year-old's broken tooth, was passed over for that reason. The English
route carries a rendering labelled as a translation.

### The admission on the page

The page says, in its own body and once, that the only link on the clinic's listing is a Messenger
chat and there is no site behind it, so this is a preview rather than the clinic's site. That is
the same class of statement as the other previews: what the listing does not publish.

There is no sentence anywhere about the clinic's WhatsApp status. No business name on wa.me means
unconfirmed, not absent, and a claim like that would be both unverifiable and a criticism printed
on the clinic's own demo page.

### Deliberately left out

- **Friday hours.** See above: the listing's value cannot be right, so the page omits the day and
  says why in one line.
- **A treatment menu, prices and a doctor roster.** None are published. The four topics on the page
  are the listing's own review-topic chips, in its order, and the page says so.
- **Parking and insurance.** Not published anywhere verifiable.

## Layout and build

`build.py` writes both routes from one source; it takes the base path and the output directory:

    python3 build.py "/al-waha-medical-center" ~/work/build-alwaha

The order follows what this clinic's own listing leads with: the split shift, because two shifts a
day is the thing a visitor most needs to know and it is unusual. Palette is measured from the
clinic's photographs: the royal blue of the sign, the leaf green of the tooth in its mark, the sand
walls and grey marble of the reception. Display type is a light sans, so the page does not read
like the serif previews, and the section order matches neither of the other previews.

Photographs in `photos/` are the clinic's own, cropped and upscaled from the listing. `ba/` holds
the shared before-and-after illustration set; the page says in both languages that those are
illustrations, not this clinic's patients, and that they show a different kind of change from the
work this clinic's reviews describe.

Fonts are self-hosted in `fonts/`.
