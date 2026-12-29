import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { booksyUrl, team } from '@/data/salon';

export default function Team() {
  return (
    <section id="zespol" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Zespół
        </p>
        <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
          Ludzie, którym zaufasz swoje włosy
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {team.map((member, i) => (
          <motion.article
            key={member.name}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="group flex h-full flex-col items-center rounded-2xl border border-linen bg-white/60 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(30,29,27,0.08)]"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-espresso font-serif text-2xl text-cream transition-colors duration-300 group-hover:bg-olive">
              {member.initials}
            </div>
            <h3 className="mt-5 font-serif text-xl">{member.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-olive">
              {member.role}
            </p>
            <p className="mt-4 mb-6 text-sm leading-relaxed text-olive-dark">
              {member.description}
            </p>
            <a
              href={booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-auto inline-flex items-center gap-2 rounded-full border border-espresso/20 px-5 py-2.5 text-sm font-semibold text-espresso transition-all duration-300 hover:bg-espresso hover:text-cream"
            >
              Umów się na Booksy
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
