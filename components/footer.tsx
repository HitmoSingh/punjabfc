import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-black/30">
      <div className="container-shell grid gap-8 py-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[#f2a321]">FC Punjab</div>
          <h3 className="mt-3 text-2xl font-semibold text-white">From Punjab to Paris.</h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/55">
            A concept club identity built around heritage, ambition and community. This starter project is designed
            to match your Figma direction with a premium sports aesthetic.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-white/40">Navigation</div>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            <Link href="/">Home</Link>
            <Link href="/achievements">Achievements</Link>
            <Link href="/team">The Team</Link>
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-white/40">Club</div>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            <Link href="/story">Our Story</Link>
            <Link href="/contact">Contact</Link>
            <a href="#">Academy</a>
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-white/40">Headquarters</div>
          <div className="mt-4 space-y-3 text-sm leading-7 text-white/65">
            <p>Paris, France</p>
            <p><a href="mailto:engagez@punjabfc.fr" className="hover:text-white">engagez@punjabfc.fr</a></p>
            <p>Mon — Fri / 9:00 — 18:00</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
