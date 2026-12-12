# Page « Our Story » · brief pour Claude Code

Mission : remplacer **intégralement** `app/story/page.tsx` par le code ci-dessous, puis vérifier avec `npm run dev` sur http://localhost:3000/story.

## Contexte
- Site en **anglais**. Nom du club : « Punjab F.C. ». Couleurs : fond `#05070b`, or `#f2a321`.
- Composant utilisé : `Reveal` (`components/reveal.tsx`). Classe CSS utilisée : `container-shell` (`app/globals.css`).
- Images requises (déjà dans `public/images/`) : `logopfc.png` (écusson) et `vestiaire-3d.jpg` (capture du Vestiaire 3D, ajoutée avec la nouvelle home).
- Si une image manque, ne pas inventer de chemin : signaler le fichier manquant.

## Structure de la page
1. **Hero** : « From Punjab to Paris », Est. 2015, écusson.
2. **Chiffres** : 2015 · 14 trophées · 2 équipes · 4 éditions du DFT.
3. **Les origines** : 3 paragraphes (naissance du club, sens de l'écusson, l'effectif aujourd'hui).
4. **Frise chronologique** : 2015, 2022, Den Haag, 2025/26, août 2026, 2026/27.
5. **Desi Football Tournament** : texte et 4 chiffres clés.
6. **Valeurs** : Community, Commitment, Winning spirit.
7. **Le maillot** : capture du Vestiaire 3D et 4 détails (couleurs, ਪੰਜਾਬ, carte, drapeau).
8. **Le club aujourd'hui** : bilan 2026/27 des 2 équipes (source SportEasy).
9. **Appel à rejoindre le club** sur fond or.

## Sources des faits
- **SportEasy** (tableau de bord du club, statistiques 2026/27 au 12/12/2026) :
  - fondation en 2015 ;
  - Fc Punjab : 16 matchs, 11 V, 2 N, 3 D, 140 buts marqués et 95 encaissés ;
  - MondayAssos : 10 matchs, 7 V, 0 N, 3 D, 70 buts marqués et 40 encaissés.
- **Instagram @punjabfc.paris** :
  - bilan officiel 2025/26 : 38 matchs, 315 buts, 153 passes décisives, 61 % de victoires ;
  - 14 trophées, dont 2 en 2025/26 (post « trophy theatre » du 14/09/2026) ;
  - trophée « Annual Tournament 2022 » remis par Punjab Sports Club France ;
  - trophée du « 5th Tournament, Indian Cultural & Sports Club Den Haag » ;
  - DFT 2026 : 4e édition, 8 août 2026, Stade Henri Wallon à Bobigny, 1 000 € au vainqueur, concours de penalty, équipes Akaal FC Paris, Punjab SC France, Soorma FC, PS Amsterdam ;
  - tournoi à Amsterdam en août 2026 ;
  - présaison FSGT terminée sur 14-3 contre Real Dugny ;
  - joueurs ingénieurs, étudiants, entrepreneurs ; valeurs d'assiduité, de disponibilité et de respect.

## À faire valider par le club avant la mise en ligne
Ces passages sont **rédigés par interprétation** et ne viennent pas d'une source :
- les origines : « des amis des mêmes familles, des mêmes gurdwaras et des mêmes rues, qui jouaient chaque semaine » ;
- la lecture de l'écusson : « un lion pour le Punjab, un ballon pour le jeu, et entre les deux la silhouette de la tour Eiffel » ;
- l'effectif décrit comme « première et deuxième génération » ;
- l'année du trophée de Den Haag, inconnue (affichée comme « Abroad » dans la frise) ;
- « More than ten years later » et « A decade of football » : cohérent avec 2015. Attention, un post Instagram parle d'« une décennie et demie ».

Les chiffres 2026/27 sont figés au 12/12/2026. Quand le robot SportEasy sera branché, remplacer le tableau `season` par ses données.

## Code complet de `app/story/page.tsx`

```tsx
import Image from "next/image"
import Link from "next/link"
import { Reveal } from "@/components/reveal"

// Sources: SportEasy (club dashboard and 2026/27 stats) and @punjabfc.paris posts, December 2026.

const milestones = [
  {
    year: "2015",
    title: "The first whistle",
    text: "A group of friends from the Punjabi community in Paris decides to turn weekend games into a real club. Punjab Football Club is born, in yellow and black.",
  },
  {
    year: "2022",
    title: "First cups in the cabinet",
    text: "The club starts collecting silverware in community tournaments, including the annual tournament held in memory of the martyrs, presented by Punjab Sports Club France.",
  },
  {
    year: "Abroad",
    title: "Den Haag and beyond",
    text: "Punjab F.C. carries its badge across borders, lifting the trophy of the 5th tournament of the Indian Cultural & Sports Club in Den Haag, in the Netherlands.",
  },
  {
    year: "2025/26",
    title: "A record season",
    text: "38 matches, 315 goals, 153 assists and 61% wins. Two more trophies join the cabinet, which now holds 14.",
  },
  {
    year: "Aug 2026",
    title: "Hosts and travellers",
    text: "Punjab F.C. organises the 4th Desi Football Tournament in Bobigny, then takes its squad to Amsterdam for another tournament on Dutch soil.",
  },
  {
    year: "2026/27",
    title: "Two teams, one club",
    text: "The club now runs two squads, Fc Punjab and MondayAssos, and enters the FSGT season after a preseason closed with a 14–3 win over Real Dugny.",
  },
]

const numbers = [
  { value: "2015", label: "Founded in Paris" },
  { value: "14", label: "Trophies won" },
  { value: "2", label: "Teams in 2026/27" },
  { value: "4", label: "Editions of the DFT" },
]

const values = [
  {
    title: "Community",
    text: "Engineers, students, entrepreneurs: our players come from every walk of life. On the pitch, they are one family.",
  },
  {
    title: "Commitment",
    text: "Attendance, availability and respect for the team’s organisation are not optional. Every player matters, on and off the pitch.",
  },
  {
    title: "Winning spirit",
    text: "We play every match to win, from Sunday friendlies to cup finals abroad, and we wear the badge with pride.",
  },
]

const kitDetails = [
  { title: "Yellow & black", text: "The colours of the club since day one, worn by every outfield player." },
  { title: "ਪੰਜਾਬ", text: "“Punjab” in Gurmukhi, printed inside the collar, closest to the heart." },
  { title: "The map", text: "The outline of Punjab stitched on the right sleeve." },
  { title: "Le tricolore", text: "The French flag on the cuff, for the city that made us." },
]

const season = [
  { team: "Fc Punjab", played: 16, won: 11, drawn: 2, lost: 3, scored: 140, conceded: 95 },
  { team: "MondayAssos", played: 10, won: 7, drawn: 0, lost: 3, scored: 70, conceded: 40 },
]

export default function StoryPage() {
  return (
    <main className="w-full bg-[#05070b] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(242,163,33,0.14),transparent_40%),radial-gradient(circle_at_85%_80%,rgba(242,163,33,0.06),transparent_35%)]" />
        <div className="container-shell relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-10 bg-[#f2a321]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#f1bf43]">Our Story · Est. 2015</span>
            </div>
            <h1 className="mt-6 text-[52px] font-black uppercase leading-[0.92] tracking-[-0.05em] md:text-[96px]">
              From <span className="text-[#f2a321]">Punjab</span>
              <br />
              to Paris
            </h1>
            <p className="mt-8 max-w-[620px] text-[17px] leading-8 text-white/62">
              Punjab Football Club started with a simple idea: give the Punjabi community of Paris
              a club of its own. More than ten years later, it is a team with 14 trophies, two
              squads, its own tournament and a badge that travels from Bobigny to Amsterdam.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mx-auto aspect-square w-full max-w-[380px]">
              <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(242,163,33,0.28),transparent_70%)] blur-2xl" />
              <Image src="/images/logopfc.png" alt="Punjab F.C. crest" fill className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Numbers */}
      <section className="border-b border-white/8 bg-[#0b0d12]">
        <div className="container-shell grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {numbers.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <div className="border-l border-[#f2a321]/60 pl-5">
                <div className="text-[44px] font-black leading-none tracking-[-0.04em] md:text-[56px]">{item.value}</div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-white/45">{item.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Origin */}
      <section className="container-shell grid gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">Where it began</div>
          <h2 className="mt-4 text-[40px] font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-[54px]">
            From our neighbourhoods to competition pitches
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="space-y-6 text-[16px] leading-8 text-white/62">
            <p>
              Before it was a club, it was a habit: friends from the same families, the same
              gurdwaras and the same streets, meeting every week to play. In 2015, they gave that
              habit a name, a badge and a set of colours. Punjab Football Club was born in Paris.
            </p>
            <p>
              The crest tells the story better than any speech. A lion for Punjab, a football for
              the game, and between them the silhouette of the Eiffel Tower, the city that became
              home. Yellow, black and a ring of fire: pride, identity and heritage, in one circle.
            </p>
            <p>
              Today the squad is a mix of engineers, students and entrepreneurs, first and second
              generation, who share one thing on match day: the will to represent where they come
              from, and where they live, with the same intensity.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Timeline */}
      <section className="border-y border-white/8 bg-[#0d0f14]">
        <div className="container-shell py-20">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">Our journey</div>
            <h2 className="mt-4 text-[40px] font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-[54px]">A decade of football</h2>
          </Reveal>

          <ol className="relative mt-12 border-l border-white/10">
            {milestones.map((m, i) => (
              <li key={m.year + m.title} className="relative pb-10 pl-8 last:pb-0 md:pl-12">
                <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-[#05070b] bg-[#f2a321]" />
                <Reveal delay={i * 0.04}>
                  <div className="grid gap-2 md:grid-cols-[140px_1fr] md:gap-8">
                    <div className="text-[13px] font-black uppercase tracking-[0.2em] text-[#f1bf43]">{m.year}</div>
                    <div>
                      <h3 className="text-[24px] font-black uppercase leading-tight">{m.title}</h3>
                      <p className="mt-2 max-w-[680px] text-[15px] leading-7 text-white/58">{m.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DFT */}
      <section className="container-shell grid gap-10 py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">Desi Football Tournament</div>
          <h2 className="mt-4 text-[40px] font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-[54px]">
            More than football. <span className="text-[#f2a321]">Culture.</span>
          </h2>
          <p className="mt-6 max-w-[620px] text-[16px] leading-8 text-white/62">
            Every summer, Punjab F.C. hosts the DFT: one day where Desi teams from France and
            across Europe meet on the same pitch. The 4th edition took place on 8 August 2026 at
            the Stade Henri Wallon in Bobigny, with a penalty contest open to everyone and clubs
            such as Akaal FC Paris, Punjab SC France, Soorma FC and PS Amsterdam.
          </p>
          <p className="mt-4 max-w-[620px] text-[16px] leading-8 text-white/62">
            Different teams, one family, and memories that last beyond the final whistle.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="grid h-full grid-cols-2 gap-4">
            {[
              ["4th", "Edition in 2026"],
              ["8 Aug", "Matchday, from 9:00"],
              ["€1,000", "Winner’s prize"],
              ["Bobigny", "Stade Henri Wallon"],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-col justify-end rounded-[8px] border border-white/8 bg-white/[0.03] p-6">
                <div className="text-[30px] font-black leading-none tracking-[-0.03em] text-[#f2a321]">{v}</div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-white/45">{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="border-y border-white/8 bg-[#0b0d12]">
        <div className="container-shell py-20">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">What we stand for</div>
            <h2 className="mt-4 text-[40px] font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-[54px]">Every player matters</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-[8px] border border-white/8 bg-white/[0.03] p-7">
                  <div className="text-[20px] font-black uppercase">{v.title}</div>
                  <p className="mt-4 text-[15px] leading-7 text-white/58">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kit */}
      <section className="container-shell py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <Link href="/maillots" className="group block overflow-hidden rounded-[8px] border border-white/8">
              <Image
                src="/images/vestiaire-3d.jpg"
                alt="The Punjab F.C. kits in the 3D locker room"
                width={2000}
                height={753}
                className="h-auto w-full transition duration-500 group-hover:scale-[1.02]"
              />
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">The threads of pride</div>
            <h2 className="mt-4 text-[36px] font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-[46px]">
              Rooted in Punjab. Representing in Paris.
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {kitDetails.map((d) => (
                <div key={d.title}>
                  <div className="text-[16px] font-black uppercase text-white">{d.title}</div>
                  <p className="mt-1 text-[14px] leading-6 text-white/55">{d.text}</p>
                </div>
              ))}
            </div>
            <Link
              href="/maillots"
              className="mt-8 inline-block rounded-md border border-white/12 bg-white/5 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] transition hover:bg-white/10"
            >
              Enter the 3D locker room
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Today */}
      <section className="border-t border-white/8 bg-[#0d0f14]">
        <div className="container-shell py-20">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">The club today</div>
            <h2 className="mt-4 text-[40px] font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-[54px]">Season 2026/27 so far</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {season.map((t, i) => (
              <Reveal key={t.team} delay={i * 0.06}>
                <div className="rounded-[8px] border border-white/8 bg-white/[0.03] p-7">
                  <div className="text-[22px] font-black uppercase">{t.team}</div>
                  <div className="mt-6 grid grid-cols-4 gap-3 text-center">
                    {[
                      [t.played, "Played"],
                      [t.won, "Won"],
                      [t.drawn, "Drawn"],
                      [t.lost, "Lost"],
                    ].map(([v, l]) => (
                      <div key={l as string}>
                        <div className="text-[34px] font-black leading-none">{v}</div>
                        <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/45">{l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 border-t border-white/8 pt-4 text-[13px] uppercase tracking-[0.15em] text-white/55">
                    Goals <span className="font-black text-[#f2a321]">{t.scored}</span> scored ·{" "}
                    <span className="font-black text-white">{t.conceded}</span> conceded
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-white/30">Source: SportEasy, December 2026</p>
        </div>
      </section>

      {/* CTA */}
      <section className="container-shell py-16">
        <Reveal>
          <div className="rounded-[8px] bg-[#f2a321] px-8 py-14 text-black md:px-12">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/60">Together We Roar</div>
            <h2 className="mt-4 max-w-[760px] text-[38px] font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-[50px]">
              The next chapter is written with you.
            </h2>
            <p className="mt-4 max-w-[620px] text-[15px] leading-7 text-black/70">
              Player, partner or supporter: there is a place for you at Punjab F.C.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-md bg-black px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition hover:bg-black/85">
                Contact the club
              </Link>
              <Link href="/team" className="rounded-md border border-black/20 bg-black/5 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] transition hover:bg-black/10">
                Meet the squad
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
```
