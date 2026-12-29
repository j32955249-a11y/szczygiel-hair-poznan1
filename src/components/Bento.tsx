import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';
import { bento, booksyUrl } from '@/data/salon';

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7 },
};

export default function Bento() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <motion.div {...fadeUp} className="mb-12 max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Dlaczego Szczygieł Hair?
        </p>
        <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
          Butikowe podejście do każdego rodzaju włosów
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <motion.article
          {...fadeUp}
          className="group relative col-span-1 overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 min-h-[380px] md:min-h-[520px]"
        >
          <img
            src={bento.main.image}
            alt={bento.main.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/15" />
          <div className="relative flex h-full flex-col justify-end p-7 sm:p-10">
            <h3 className="font-serif text-2xl text-cream sm:text-3xl">
              {bento.main.title}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-cream/90 sm:text-base">
              {bento.main.description}
            </p>
            <a
              href="#cennik"
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-cream/40 px-5 py-2.5 text-sm font-medium text-cream transition-all duration-300 hover:bg-cream hover:text-espresso"
            >
              Zobacz cennik
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.article>

        <motion.article
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="group relative overflow-hidden rounded-2xl min-h-[260px]"
        >
          <img
            src={bento.hairSpa.image}
            alt={bento.hairSpa.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/15" />
          <div className="relative flex h-full flex-col justify-end p-7">
            <h3 className="font-serif text-xl text-cream sm:text-2xl">
              {bento.hairSpa.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/90">
              {bento.hairSpa.description}
            </p>
          </div>
        </motion.article>

        <motion.a
          {...fadeUp}
          href={booksyUrl}
          target="_blank"
          rel="noreferrer"
          transition={{ duration: 0.7, delay: 0.2 }}
          className="group flex flex-col justify-between rounded-2xl bg-espresso p-7 min-h-[260px] transition-colors duration-300 hover:bg-olive"
        >
          <span className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-300 text-amber-300" />
            ))}
          </span>
          <div>
            <h3 className="font-serif text-2xl text-cream sm:text-3xl">
              {bento.rating.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/80">
              {bento.rating.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cream group-hover:gap-3 transition-all duration-300">
              Zobacz opinie na Booksy
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
