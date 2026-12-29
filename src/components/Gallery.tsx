import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { instagramUrl } from '@/data/salon';

const galleryImages = ['/121.png', '/122.png', '/123.png', '/124.png'];

export default function Gallery() {
  return (
    <section
      id="galeria"
      className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-10 text-center"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Portfolio
        </p>
        <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
          Wybrane efekty
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:pb-0"
      >
        {galleryImages.map((src, i) => (
          <div
            key={src}
            className="aspect-[4/5] w-[70vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-2xl bg-espresso/5 sm:w-full sm:max-w-none"
          >
            <img
              src={src}
              alt={`Efekt pracy salonu Hair House — ${i + 1}`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
            />
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-8 text-center"
      >
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-espresso/20 px-6 py-3 text-sm font-semibold text-espresso transition-all duration-300 hover:bg-espresso hover:text-cream"
        >
          <Instagram className="h-4 w-4" />
          Zobacz więcej na Instagramie
        </a>
      </motion.div>
    </section>
  );
}
