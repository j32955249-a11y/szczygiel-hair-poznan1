export const salonName = "HAIR HOUSE POZNAŃ";
export const city = "Poznań";
export const district = "Łazarz / Grunwald";
export const phone = "882 570 250";
export const phoneHref = "tel:+48882570250";
export const email = "kontakt@hairhousepoznan.pl";
export const address = "ul. Jana Matejki 48/49, 60-767 Poznań";
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Hair+House+Pozna%C5%84+Matejki+48%2F49";
export const booksyUrl =
  "https://booksy.com/pl-pl/80189_hair-house-poznan_fryzjer_15608_poznan";
export const instagramUrl = "https://www.instagram.com/hairhouse_poznan/";

export const rating = { score: 4.9, count: 601, source: "Booksy" };

export const hero = {
  eyebrow: "Hair House · Matejki 48/49, Poznań",
  heading: "Włosy, które wyglądają naturalnie i zachwycają lekkością.",
  subheading:
    "Specjalizujemy się w rozjaśnianiu (Natural & Full Highlights), zaawansowanych koloryzacjach, precyzyjnych strzyżeniach oraz intensywnej regeneracji Hair Spa INTELLIGENT.",
  ctaLabel: "Zarezerwuj termin na Booksy",
  secondaryCta: "Zobacz cennik",
};

export const marqueeItems = [
  "Natural Highlights",
  "Full Highlights",
  "Zaawansowana koloryzacja",
  "Hair Spa Intelligent",
  "Strzyżenie prosta linia",
  "ul. Matejki 48/49, Poznań",
  "4.9 / 5.0 na Booksy",
];

export const bento = {
  main: {
    title: "Koloryzacja i rozjaśnianie",
    description:
      "Natural & Full Highlights, zaawansowane koloryzacje i tonowanie. Tworzymy wielotonowe, naturalne kolory, które pięknie układają się w codziennych fryzurach — bez efektu sztuczności.",
    image:
      "https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
  hairSpa: {
    title: "Hair Spa INTELLIGENT",
    description:
      "Intensywna regeneracja, która przywraca włosom elastyczność i zdrowy blask. 90 minut, które zmieniają kondycję włosów.",
    image:
      "https://images.pexels.com/photos/3738339/pexels-photo-3738339.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
  rating: {
    title: "4.9 / 5.0 na Booksy",
    description: "Na podstawie 601 opinii klientek i klientów salonu.",
  },
};

export const team = [
  {
    name: "Patrycja",
    initials: "P",
    role: "Stylistka & Kolorystka",
    description:
      "Specjalistka od rozjaśnień, koloryzacji jednolitych oraz regeneracji Hair Spa.",
  },
  {
    name: "Marta Czajka",
    initials: "MC",
    role: "Stylistka & Kolorystka",
    description:
      "Tworzy naturalne, wielotonowe koloryzacje i precyzyjne strzyżenia dopasowane do rysów twarzy.",
  },
  {
    name: "Paulina Skarzyńska",
    initials: "PS",
    role: "Stylistka Fryzur",
    description:
      "Dba o perfekcyjne wykończenie, lekkie formy i zdrową kondycję włosów.",
  },
];

export type ServiceCategory = {
  name: string;
  services: { name: string; duration: string; price: string; note?: string }[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    name: "Koloryzacja i rozjaśnianie",
    services: [
      {
        name: "Zaawansowana koloryzacja",
        duration: "5 godz. 30 min",
        price: "od 620 zł+",
        note: "Jeśli potrzebujesz dużej zmiany — usługa wymagająca więcej czasu i precyzji.",
      },
      {
        name: "Full Highlights — refleksy na całej głowie",
        duration: "4 godz. 30 min",
        price: "od 430 zł+",
        note: "Intensywne refleksy / total blond w refleksach.",
      },
      {
        name: "Natural Highlights — naturalne pojaśnienia",
        duration: "3 godz. 30 min",
        price: "od 400 zł+",
        note: "Naturalne rozjaśnienie / efekt „muśnięcia słońcem”.",
      },
      {
        name: "Koloryzacja jednolita",
        duration: "2 godz. 15 min",
        price: "od 280 zł",
        note: "Całość: widełki 280–420 zł.",
      },
      {
        name: "Tonowanie",
        duration: "2 godz.",
        price: "od 280 zł+",
        note: "Odświeżenie koloru między koloryzacjami.",
      },
    ],
  },
  {
    name: "Strzyżenie damskie i modelowanie",
    services: [
      {
        name: "Strzyżenie PROSTA LINIA",
        duration: "25 min",
        price: "od 100 zł+",
        note: "Podcięcie włosów na równo, czysta linia (bez mycia).",
      },
      {
        name: "Strzyżenie WŁOSY CIENKIE",
        duration: "1 godz.",
        price: "od 150 zł+",
      },
      {
        name: "Strzyżenie WŁOSY ŚREDNIE / DŁUGIE / GĘSTE",
        duration: "1 godz. 30 min",
        price: "190 zł",
      },
      {
        name: "Modelowanie — na szczotkę, fale, loki",
        duration: "1 godz. 15 min",
        price: "od 120 zł+",
        note: "Modelowanie jako osobna usługa (100/120 zł).",
      },
    ],
  },
  {
    name: "Strzyżenie męskie",
    services: [
      {
        name: "Strzyżenie męskie — maszynka",
        duration: "30 min",
        price: "60 zł",
        note: "Szybkie i precyzyjne strzyżenie wyłącznie maszynką.",
      },
      {
        name: "Strzyżenie męskie (klasyczne)",
        duration: "45 min",
        price: "80 zł",
        note: "Maszynka + nożyczki.",
      },
      {
        name: "Strzyżenie męskie — włosy dłuższe",
        duration: "1 godz.",
        price: "120 zł",
        note: "Głównie nożyczkami, z zachowaniem naturalnego kształtu.",
      },
    ],
  },
  {
    name: "Pielęgnacja",
    services: [
      {
        name: "Hair Spa INTELLIGENT — intensywna regeneracja",
        duration: "1 godz. 30 min",
        price: "199 zł",
        note: "Regeneracja struktury włosa i przywrócenie elastyczności.",
      },
    ],
  },
];

export const faq = [
  {
    question: "Jak umówić się na wizytę w Hair House Poznań?",
    answer:
      "Najszybciej przez naszą stronę na Booksy lub telefonicznie pod numerem 882 570 250.",
  },
  {
    question: "Gdzie znajduje się salon?",
    answer:
      "Mieścimy się w Poznaniu przy ul. Jana Matejki 48/49 (60-767 Poznań).",
  },
  {
    question: "Czym różni się Natural Highlights od Full Highlights?",
    answer:
      "Natural Highlights daje subtelny efekt „muśnięcia słońcem” (ok. 3,5 godz.), natomiast Full Highlights to intensywne refleksy na całej głowie / efekt total blond w refleksach (ok. 4,5 godz.).",
  },
  {
    question: "Czy strzyżenie PROSTA LINIA obejmuje mycie?",
    answer:
      "Nie — to szybkie podcięcie końcówek na równo bez mycia głowy (25 min, od 100 zł+).",
  },
];
