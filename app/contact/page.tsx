import { Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

// Le vestiaire 3D ouvre cette page avec ?sujet=Maillot 7 | MOHIT&taille=L pour pré-remplir la commande.
export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';
  const sujet = first(params.sujet);
  const taille = first(params.taille);
  const message = sujet
    ? `Bonjour, je souhaite commander ce maillot : ${sujet}${taille ? `, taille ${taille}` : ''}.`
    : '';

  return (
    <div className="container-shell py-14 md:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Join the Punjab prestige."
          description="This page is already structured like your mockup with a direct inquiry form area, secondary information block and a full-width quote section."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="panel rounded-3xl p-6 md:p-8">
            <div className="text-xs uppercase tracking-[0.25em] text-white/42">Direct inquiry</div>
            <form className="mt-6 grid gap-4">
              <input className="rounded-xl border border-white/8 bg-black/24 px-4 py-3 text-sm outline-none placeholder:text-white/28" placeholder="Full name" />
              <input className="rounded-xl border border-white/8 bg-black/24 px-4 py-3 text-sm outline-none placeholder:text-white/28" placeholder="Email address" />
              <input className="rounded-xl border border-white/8 bg-black/24 px-4 py-3 text-sm outline-none placeholder:text-white/28" placeholder="Subject" defaultValue={sujet} />
              <textarea className="min-h-36 rounded-xl border border-white/8 bg-black/24 px-4 py-3 text-sm outline-none placeholder:text-white/28" placeholder="Tell us about your project or request" defaultValue={message} />
              <button type="submit" className="rounded-sm bg-[#f2a321] px-5 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-black">
                Send inquiry
              </button>
            </form>
          </div>
        </Reveal>

        <div className="grid gap-6">
          <Reveal delay={0.08}>
            <div className="rounded-3xl bg-[#1238ff] p-6 md:p-8">
              <div className="text-xs uppercase tracking-[0.25em] text-white/74">Follow the journey</div>
              <div className="mt-6 space-y-4 text-sm text-white/88">
                <div className="flex items-start gap-3"><MapPin className="mt-1 h-4 w-4" /> Paris, France</div>
                <div className="flex items-start gap-3"><Mail className="mt-1 h-4 w-4" /> contact@fcpunjab.club</div>
                <div className="flex items-start gap-3"><Phone className="mt-1 h-4 w-4" /> +33 6 00 00 00 00</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="panel rounded-3xl p-6 md:p-8">
              <div className="h-52 rounded-2xl border border-white/8 bg-gradient-to-b from-white/8 to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.2}>
        <div className="mt-12 rounded-3xl border border-white/8 bg-black/18 px-6 py-10 md:px-10">
          <p className="max-w-3xl text-2xl font-semibold leading-tight text-white md:text-4xl">
            “Football is not just a game. It is our heritage.”
          </p>
        </div>
      </Reveal>
    </div>
  );
}
