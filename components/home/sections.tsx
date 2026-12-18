import Link from "next/link"
import Countdown from "./Countdown"
import { DFT_NEXT, ROAD, SEASON_2526, STORY, TICKER, TROPHIES } from "@/lib/home-data"

// Static markup of the home sections. Every scroll animation lives in HomeMotion.tsx,
// which targets the ids and classes used here: keep them when you edit.
/* eslint-disable @next/next/no-img-element */

export function Hero() {
  return (
    <section id="top">
      <div className="layer bgimg" data-speed="0.45" role="img" aria-label="The Punjab F.C. squad on the pitch with their trophy" />
      <div className="shade" />
      <div className="glow2" />
      <div className="glow" id="glow" />
      <img className="brush" src="/home/brush-tl.png" alt="" aria-hidden style={{ left: 0, top: 0, width: "min(220px,22vw)", opacity: 0.85 }} />
      <p className="roots">Our roots<br />Our city<br />Our team</p>
      <div className="wrap hero">
        <div style={{ flex: "1 1 560px" }}>
          <p className="eyebrow pre">Est. 2015 · Paris</p>
          <h1 id="h1" aria-label="Punjab to Paris">
            <span id="l1" lang="pa">ਪੰਜਾਬ</span>
            <span id="l2"><span>To</span> <span className="bl">Paris</span></span>
          </h1>
          <p className="lede">Rooted in Punjab, representing in Paris. From our neighbourhoods to the biggest Desi tournaments in Europe.</p>
          <div className="ctas">
            <Link className="btn mag" href="/team">Meet the squad</Link>
            <Link className="btn ghost mag" href="/maillots">Enter the 3D locker room</Link>
          </div>
        </div>
        <Countdown />
      </div>
      <span className="scrollcue">Scroll</span>
    </section>
  )
}

export function Ticker() {
  const items = [...TICKER, ...TICKER, ...TICKER]
  return (
    <div className="ticker">
      <div className="track" id="tick">
        {items.map((t, i) => (
          <span key={i}>{t} <em>✦</em></span>
        ))}
      </div>
    </div>
  )
}

export function SeasonNumbers() {
  return (
    <section className="wrap" style={{ paddingBlock: "110px 40px" }}>
      <p className="eyebrow">Season 2025/26 · Official review</p>
      <div className="nums" id="nums">
        {SEASON_2526.map((n) => (
          <div key={n.label}>
            <b data-to={n.value} data-u={n.unit}>{n.value}{n.unit}</b>
            <span>{n.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Film() {
  return (
    <section id="film">
      <span className="fword" id="fl">Together</span>
      <div className="fw" id="fw">
        <video id="fvid" src="/home/film.mp4" muted playsInline preload="auto" poster="/home/film-poster.jpg" />
      </div>
      <span className="fword" id="fr">we roar</span>
      <p className="ftag">
        <span className="script" style={{ fontSize: 34, color: "var(--ink)" }}>#TogetherWe<b>Roar</b></span>
        <br />
        <span className="note">Club film · scroll to play</span>
      </p>
    </section>
  )
}

export function Story() {
  return (
    <section id="story">
      <div className="wrap storyhead">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 style={{ marginTop: 14 }}>From Punjab<br /><span style={{ color: "var(--gold)" }}>to Paris</span></h2>
        </div>
        <div>
          <p>Founded in 2015, Punjab F.C. brings the Punjabi community of Paris together around one shirt. Today: two teams, the FSGT season and the biggest Desi tournaments in Europe.</p>
          <Link href="/story" style={{ display: "inline-block", marginTop: 14, fontSize: 13, fontWeight: 600, letterSpacing: ".2em", textTransform: "uppercase" }}>Read our story →</Link>
        </div>
      </div>
      <div className="rail">
        <div className="slides" id="slides">
          {STORY.map((s) => (
            <article className="slide" key={s.year}>
              <span className="yr">{s.year}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="prog"><i id="sprog" /></div>
    </section>
  )
}

export function Champions() {
  return (
    <section id="champions" aria-label="Champions">
      <div className="beam a" id="beamA" />
      <div className="beam b" id="beamB" />
      <div className="ctop">
        <p className="eyebrow">14 trophies since 2015</p>
        <p>Den Haag 2026 · Amsterdam 2025 · Coubron 2025</p>
      </div>
      <p className="cword" id="cword">Champions</p>
      <div className="floor" id="floor" />
      <div className="cups">
        <img id="cupL" src="/home/hd-posc.png" alt="P.O.S.C. Amsterdam trophy, 2025" />
        <img id="cupM" src="/home/hd-mela.png" alt="9th Mela Den Haag trophy, 2026" />
        <img id="cupR" src="/home/hd-coubron.png" alt="Tournoi de Coubron trophy, 2025" />
      </div>
    </section>
  )
}

export function TrophyShelf() {
  return (
    <section id="trophies">
      <div className="wrap">
        <div className="thead">
          <h2>The trophy<br /><span style={{ color: "var(--gold)" }}>cabinet</span></h2>
          <Link href="/achievements" style={{ fontSize: 13, fontWeight: 600, letterSpacing: ".2em", textTransform: "uppercase" }}>All 14 trophies →</Link>
        </div>
        <div className="shelf" id="shelf">
          {TROPHIES.map((t) => (
            <Link href="/achievements" className="tro" key={t.file}>
              <div className="tw"><img src={`/images/trophies/${t.file}.png`} alt={`${t.name} trophy`} loading="lazy" /></div>
              <hr />
              <small>{t.result}</small>
              <span>{t.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function OnTheRoad() {
  return (
    <section id="road">
      <div className="wrap">
        <div className="rhead">
          <div>
            <p className="eyebrow">P.O.S.C. Amsterdam · winners 2025</p>
            <h2 style={{ marginTop: 14 }}>Champions<br /><span style={{ color: "var(--gold)" }}>on the road</span></h2>
          </div>
          <p>Amsterdam, Den Haag, Antwerp, Rotterdam: every summer the squad packs the yellow and black and brings silverware back to Paris.</p>
        </div>
        <div className="collage">
          {ROAD.map((r) => (
            <figure className={`ph ${r.cls}`} data-d={r.depth} key={r.cls}>
              {r.video ? (
                <video src={r.video} muted playsInline loop autoPlay preload="metadata" aria-label={r.alt} />
              ) : (
                <img src={r.src} alt={r.alt} loading="lazy" />
              )}
              <figcaption>{r.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Locker() {
  return (
    <section id="locker">
      <video id="vid" src="/home/locker.mp4" muted playsInline preload="auto" poster="/home/vestiaire.jpg" />
      <div className="dim" />
      <div className="caps">
        <div className="cap" style={{ opacity: 1 }}>
          <p className="eyebrow">The 3D locker room</p>
          <h2 style={{ marginTop: 14 }}>Every<br /><span style={{ color: "var(--gold)" }}>shirt</span></h2>
        </div>
        <div className="cap">
          <h2>Every<br /><span style={{ color: "var(--gold)" }}>number</span></h2>
          <p>Goalkeepers, defenders, midfielders, forwards: one shirt per player on the rail.</p>
        </div>
        <div className="cap">
          <h2>Your name.<br /><span style={{ color: "var(--gold)" }}>Our colours.</span></h2>
          <p>Walk through in 3D, then put your own name and number on the 2026/27 kit.</p>
          <Link className="btn mag" href="/maillots" style={{ marginTop: 26 }}>Customise your shirt</Link>
        </div>
      </div>
      <p className="note lnote">Sequence filmed in the 3D locker room</p>
    </section>
  )
}

export function Dft() {
  const when = [DFT_NEXT.date, DFT_NEXT.venue].filter(Boolean).join(" · ") || "Date and venue to be announced"
  return (
    <section id="dft">
      <img className="ghost" id="ghost" src="/home/crest.png" alt="" aria-hidden />
      <img className="brush" src="/home/brush-tl.png" alt="" aria-hidden style={{ right: 0, top: 0, width: "min(300px,30vw)", transform: "scaleX(-1)" }} />
      <img className="brush" src="/home/brush-bl.png" alt="" aria-hidden style={{ left: 0, bottom: 0, width: "min(460px,45vw)" }} />
      <p style={{ position: "relative", margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--ink)" }}>
        Desi Football Tournament · hosted by Punjab F.C.
      </p>
      <p className="dftt"><span id="d1">DFT</span><span id="d2" className="outline">{DFT_NEXT.year}</span></p>
      <p style={{ position: "relative", margin: "24px auto 0", maxWidth: 620, fontSize: 18, color: "#cfc9bd" }}>
        Four editions in. One community. {when}. Register your team.
      </p>
      <Link className="b2 mag" href="/contact">Register a team</Link>
    </section>
  )
}

export function JoinCta() {
  return (
    <section id="join">
      <h2>Player, partner or supporter?</h2>
      <Link className="btn mag" href="/contact" style={{ background: "#0b0b0b", color: "var(--ink)" }}>Contact the club</Link>
    </section>
  )
}
