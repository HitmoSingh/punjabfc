import { Mail, MapPin } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import ContactForm from './ContactForm';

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
          description="Want to play for Punjab F.C., partner with the club or order a jersey? Send us a message and we will get back to you."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="panel rounded-3xl p-6 md:p-8">
            <div className="text-xs uppercase tracking-[0.25em] text-white/42">Direct inquiry</div>
            <ContactForm subject={sujet} message={message} />
          </div>
        </Reveal>

        <div className="grid gap-6">
          <Reveal delay={0.08}>
            <div className="rounded-3xl bg-[#1238ff] p-6 md:p-8">
              <div className="text-xs uppercase tracking-[0.25em] text-white/74">Follow the journey</div>
              <div className="mt-6 space-y-4 text-sm text-white/88">
                <div className="flex items-start gap-3"><MapPin className="mt-1 h-4 w-4" /> Paris, France</div>
                <div className="flex items-start gap-3"><Mail className="mt-1 h-4 w-4" /> <a href="mailto:engagez@punjabfc.fr" className="hover:underline">engagez@punjabfc.fr</a></div>
              </div>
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
