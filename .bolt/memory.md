# Project memory

## Product intent & audience

- Marketing site for **Hair House Poznań**, a boutique hair salon at ul. Jana Matejki 48/49, 60-767 Poznań (phone 882 570 250, Instagram `@hairhouse_poznan`).
- Primary audience: clients (largely women) seeking color work — Natural/Full Highlights, advanced colorization — plus precision cuts and Hair Spa INTELLIGENT regeneration.
- Core conversions: booking via Booksy (external link is the main CTA), viewing the price list, phone contact, Instagram engagement.
- Social proof: 4.9/5.0 rating with 601 reviews on Booksy — surfaced prominently (hero badge, dedicated tile).
- All site copy is in Polish.

## Brand personality & voice

- Editorial luxury, Aesop / Hershesons-inspired: quiet, warm, premium rather than loud or promotional.
- Polish copy is elegant and natural: e.g. "Włosy, które wyglądają naturalnie i zachwycają lekkością."
- Voice: understated expertise; emphasis on natural-looking color, lightness, precision, hair health.

## Visual design & UX direction

- Palette: warm off-white `#F7F5F2`, deep espresso/antracyt `#1E1D1B`, olive/taupe accent `#6E6A5E`, soft borders `#E5E0D8`.
- Typography: serif display headings (DM Serif Display / Playfair Display) + clean sans body (Plus Jakarta Sans / Inter).
- Geometry: soft card radius (16–32px for imagery), pill buttons (9999px).
- Section architecture (established order):
  1. Sticky minimal navbar with blur (transparent → blurred cream on scroll), logo "HAIR HOUSE", links (Usługi, Zespół, FAQ, Kontakt), pill Booksy CTA.
  2. Full-bleed hero: salon photo background with subtle dark gradient, centered serif headline, rating badge, dual CTAs (Booksy + price list anchor).
  3. Dark scrolling marquee strip with service keywords, address, and rating.
  4. "Dlaczego Hair House?" bento grid: wide colorization tile + Hair Spa tile + dark ratings card.
  5. Interactive pricing with 4 tabs: Koloryzacja i rozjaśnianie, Strzyżenie damskie i modelowanie, Strzyżenie męskie, Pielęgnacja — name, duration, price, optional note.
  6. **Gallery "Wybrane efekty"** (light, minimalist): small olive eyebrow "PORTFOLIO" + serif title; desktop = single row of 4 vertical images (`grid-cols-4 gap-4`, `aspect-[4/5]`, `rounded-2xl`, `object-cover`, no text/frames on images); mobile = horizontal snap carousel (`flex overflow-x-auto snap-x gap-3`) to keep page short; one subtle pill CTA below: "Zobacz więcej na Instagramie" → salon Instagram.
  7. Team: 3 cards (Patrycja, Marta Czajka, Paulina Skarzyńska) with circular initial avatars (P, MC, PS), short bios, per-stylist Booksy CTA.
  8. FAQ accordion + dark contact/footer: address with "Skopiuj adres" button (shows "Skopiowano"), clickable phone, Maps link, Instagram/Booksy links.
- Motion: framer-motion for subtle scroll-triggered fade-ups; gentle image zoom on hover; gallery images fade in on scroll.
- Mobile-first, fully responsive.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX, Tailwind, lucide-react icons), `@/` path alias. framer-motion for animations. No extra UI/icon packages.
- Central data module holds site content: booking/social URLs (Instagram URL `https://www.instagram.com/hairhouse_poznan/` used by gallery CTA), rating, hero copy, team, typed `ServiceCategory[]` pricing, FAQ, and a Zod `contactSchema` (name, phone with regex, specialist, message).
- Pricing data includes durations and "od X zł+" ranges from the salon's Booksy listing; FAQ answers booking/location/service questions.
- Booking always routes to the salon's Booksy page (same URL for all stylists).
- Gallery images point to temporary paths `/efekt-1.jpg`–`/efekt-4.jpg`; they will display once files are added to `public/`. Galeria celowo bez podpisów/ramek, by zachować minimalistyczny charakter.
- Web build passes cleanly; CSS `@import` for fonts kept at top of stylesheet.

## Open questions & assumptions

- Gallery photos are temporary placeholders — awaiting real effect photos from the salon for `/efekt-1.jpg`–`/efekt-4.jpg`.
- Contact form: schema exists but no confirmed backend/email delivery method.
- Team avatars use initials; real photos may replace them if provided.
- Hero/background images currently stock/editorial; whether the salon will supply authentic photography is unconfirmed.
- Prices marked "od ... +" may vary by hair length/complexity; no dynamic pricing calculator.
- Instagram handle and phone number assumed current; verify on client updates.