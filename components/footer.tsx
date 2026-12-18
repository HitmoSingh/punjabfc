import Link from "next/link"
import { CLUB_EMAIL, INSTAGRAM, NAV_LINKS, PARTNERS } from "@/lib/home-data"

// Site-wide footer (rendered once in app/layout.tsx). Styles: app/brand.css, section "Footer".
export default function Footer() {
  const pages = NAV_LINKS.filter((l) => ["/", "/achievements", "/team", "/stats", "/maillots"].includes(l.href))
  return (
    <footer className="pfc-foot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="brush" src="/home/brush-bl.png" alt="" aria-hidden />
      <div className="wrap fgrid">
        <div>
          <Link className="fbrand" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logopfc.png" alt="Punjab F.C. crest" />
            <span>PUNJAB F.C.</span>
          </Link>
          <h3>
            From Punjab <em>to Paris.</em>
          </h3>
          <p className="lead">
            Founded in 2015, Punjab F.C. brings the Punjabi community of Paris together around one shirt: two teams, the
            FSGT season and the biggest Desi tournaments in Europe.
          </p>
        </div>

        <div>
          <p className="h">Navigation</p>
          <ul>
            {pages.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="h">Club</p>
          <ul>
            <li><Link href="/story">Our Story</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><a href={INSTAGRAM.url} target="_blank" rel="noreferrer">Instagram · {INSTAGRAM.handle}</a></li>
          </ul>
        </div>

        <div>
          <p className="h">Headquarters</p>
          <ul>
            <li>Paris, France</li>
            <li><a href={`mailto:${CLUB_EMAIL}`}>{CLUB_EMAIL}</a></li>
            <li>Our roots · Our city · Our team</li>
          </ul>
        </div>
      </div>

      <p className="pfc-script fscript">
        #TogetherWe<b>Roar</b>
      </p>

      <div className="wrap fbot">
        <span>© {new Date().getFullYear()} Punjab F.C. · Paris</span>
        <div className="partners">
          <b>Partners</b>
          {PARTNERS.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}
