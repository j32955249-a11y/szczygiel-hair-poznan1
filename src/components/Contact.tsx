import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  MapPin,
  Instagram,
  Copy,
  Check,
  Star,
  ArrowUpRight,
} from 'lucide-react';
import {
  address,
  booksyUrl,
  instagramUrl,
  mapsUrl,
  phone,
  phoneHref,
  rating,
} from '@/data/salon';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="kontakt" className="scroll-mt-24 bg-espresso py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 gap-12 md:grid-cols-2"
        >
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive-light">
              Kontakt
            </p>
            <h2 className="font-serif text-3xl leading-tight text-cream sm:text-4xl md:text-5xl">
              Umów się na wizytę
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-cream/75">
              Rezerwuj online przez Booksy — wybierz usługę, termin i stylistkę
              w kilku kliknięciach. W razie pytań zadzwoń, chętnie doradzimy.
            </p>
            <a
              href={booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-4 text-sm font-semibold text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-2xl"
            >
              <Star className="h-4 w-4 fill-current" />
              Zarezerwuj na Booksy
            </a>
            <p className="mt-4 flex items-center gap-2 text-sm text-cream/70">
              <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
              {rating.score.toFixed(1)} / 5.0 · {rating.count} opinii na{' '}
              {rating.source}
            </p>
          </div>

          <div className="flex flex-col justify-center gap-6">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-cream/15 p-6 transition-all duration-300 hover:border-cream/40 hover:bg-cream/5"
            >
              <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-olive-light">
                <MapPin className="h-4 w-4" />
                Adres
              </span>
              <span className="mt-3 block font-serif text-lg text-cream sm:text-xl">
                {address}
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-cream/70 group-hover:text-cream">
                Otwórz w Mapach Google
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <a
                href={phoneHref}
                className="group rounded-2xl border border-cream/15 p-6 transition-all duration-300 hover:border-cream/40 hover:bg-cream/5"
              >
                <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-olive-light">
                  <Phone className="h-4 w-4" />
                  Telefon
                </span>
                <span className="mt-3 block font-serif text-lg text-cream sm:text-xl">
                  {phone}
                </span>
              </a>

              <button
                onClick={copyAddress}
                className="group rounded-2xl border border-cream/15 p-6 text-left transition-all duration-300 hover:border-cream/40 hover:bg-cream/5"
              >
                <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-olive-light">
                  <Copy className="h-4 w-4" />
                  Adres
                </span>
                <span className="mt-3 flex items-center gap-2 font-serif text-lg text-cream sm:text-xl">
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-green-400" />
                      Skopiowano
                    </>
                  ) : (
                    'Skopiuj adres'
                  )}
                </span>
              </button>
            </div>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-cream/15 p-6 transition-all duration-300 hover:border-cream/40 hover:bg-cream/5"
            >
              <span className="flex items-center gap-3">
                <Instagram className="h-5 w-5 text-cream" />
                <span className="font-serif text-lg text-cream">
                  @hairhouse_poznan
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-cream/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream" />
            </a>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Hair House Poznań. Wszelkie prawa zastrzeżone.</p>
          <p>ul. Jana Matejki 48/49, 60-767 Poznań · Łazarz / Grunwald</p>
        </div>
      </div>
    </section>
  );
}
