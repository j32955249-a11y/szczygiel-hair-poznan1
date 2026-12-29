import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { booksyUrl } from '@/data/salon';

const links = [
  { label: 'Usługi', href: '#cennik' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Zespół', href: '#zespol' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/85 backdrop-blur-md border-b border-linen shadow-[0_1px_0_rgba(30,29,27,0.02)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
        <a
          href="#top"
          className={`font-serif text-lg sm:text-xl tracking-wide transition-colors duration-300 ${
            scrolled ? 'text-espresso' : 'text-cream'
          }`}
        >
          SZCZYGIEŁ&nbsp;HAIR
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors duration-300 hover:opacity-70 ${
                scrolled ? 'text-espresso' : 'text-cream/90'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={booksyUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-olive hover:shadow-lg"
        >
          <Star className="h-3.5 w-3.5 fill-current" />
          Rezerwacja Booksy
        </a>
      </nav>

      <div
        className={`md:hidden flex items-center justify-center gap-1 overflow-x-auto whitespace-nowrap px-2 pb-2.5 transition-colors duration-300 ${
          scrolled ? 'text-olive' : 'text-cream/80'
        }`}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
              scrolled ? 'hover:bg-linen' : 'hover:bg-white/10'
            }`}
          >
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
