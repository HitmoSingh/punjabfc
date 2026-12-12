import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';

const values = [
  ['Recreation', 'Sport as identity, rhythm and discipline.'],
  ['Community', 'A club that belongs to people as much as to players.'],
  ['Winning spirit', 'Ambition with structure, not noise.']
];

export default function StoryPage() {
  return (
    <div className="container-shell py-14 md:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Our Story"
          title="From Punjab to Paris."
          description="This page is shaped like your mockup: a large narrative hero, a philosophy grid, a geography section and a high-contrast call to action band."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <div className="panel rounded-3xl p-6 md:p-10">
            <div className="text-sm uppercase tracking-[0.25em] text-[#f2a321]">Club origin</div>
            <h2 className="mt-3 text-4xl font-semibold leading-none text-white md:text-6xl">
              FROM <span className="text-[#1238ff]">PUNJAB</span>
              <br />
              TO <span className="text-[#f2a321]">PARIS</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-8 text-white/64 md:text-base">
              A modern heritage born at the intersection of football culture, diaspora identity and European ambition.
              This section can later receive your actual story copy and media from Figma.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="panel rounded-3xl p-4 md:p-6">
            <div className="h-full min-h-[280px] rounded-2xl border border-white/8 bg-gradient-to-b from-white/8 to-transparent" />
          </div>
        </Reveal>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {values.map(([title, copy], index) => (
          <Reveal key={title} delay={index * 0.06}>
            <div className="panel rounded-2xl p-5">
              <div className="text-xs uppercase tracking-[0.24em] text-[#f2a321]">Core philosophy</div>
              <h3 className="mt-3 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/62">{copy}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-12 rounded-3xl bg-[#1238ff] px-6 py-10 text-center md:px-10">
          <div className="text-xs uppercase tracking-[0.26em] text-white/76">Call to action</div>
          <h3 className="mt-3 text-3xl font-semibold text-white md:text-5xl">Join the kinetic heritage.</h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/82 md:text-base">
            This CTA block reproduces the strong blue strip from the bottom of your story page mockup.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
