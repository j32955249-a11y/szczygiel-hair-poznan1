import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { booksyUrl, serviceCategories } from '@/data/salon';

export default function Pricing() {
  const [active, setActive] = useState(0);
  const category = serviceCategories[active];

  return (
    <section id="cennik" className="scroll-mt-24 bg-linen/40 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Cennik
          </p>
          <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
            Usługi i ceny
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3"
        >
          {serviceCategories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-6 sm:text-sm ${
                active === i
                  ? 'bg-espresso text-cream shadow-lg'
                  : 'bg-white/70 text-espresso hover:bg-white hover:shadow-md'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        <div
          key={active}
          className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_40px_rgba(30,29,27,0.06)]"
        >
          {category.services.map((service, i) => (
            <div
              key={service.name}
              className={`flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 ${
                i !== category.services.length - 1
                  ? 'border-b border-linen'
                  : ''
              }`}
            >
              <div className="min-w-0">
                <h3 className="font-serif text-lg text-espresso sm:text-xl">
                  {service.name}
                </h3>
                {service.note && (
                  <p className="mt-1.5 text-sm leading-relaxed text-olive">
                    {service.note}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-5 sm:gap-8">
                <span className="inline-flex items-center gap-1.5 text-sm text-olive-dark">
                  <Clock className="h-4 w-4" />
                  {service.duration}
                </span>
                <span className="font-serif text-xl text-espresso sm:text-2xl">
                  {service.price}
                </span>
              </div>
            </div>
          ))}

          <div className="flex flex-col items-center justify-between gap-4 bg-espresso p-6 sm:flex-row sm:p-8">
            <p className="text-sm text-cream/80">
              Nie jesteś pewna/y, która usługa będzie odpowiednia? Skonsultuj z nami — dobierzemy metodę do Twoich włosów.
            </p>
            <a
              href={booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-espresso transition-all duration-300 hover:bg-white hover:shadow-lg"
            >
              Zarezerwuj termin
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
