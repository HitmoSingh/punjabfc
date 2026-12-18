// Content of the home page. Edit here, not in the components.
// Sources: SportEasy (stats as of 12 December 2026), @punjabfc.paris, club brand sheets, club Drive.

/** Next fixture. Leave kickoff as null until the date is known: the card then shows "to be announced". */
export const NEXT_MATCH: { team: string; opponent: string | null; kickoff: string | null } = {
  team: "Fc Punjab",
  opponent: null, // e.g. "SS FC"
  kickoff: null, // ISO date with time zone, e.g. "2027-01-10T10:00:00+01:00"
}

/** Desi Football Tournament, next edition. null = "to be announced". */
export const DFT_NEXT: { year: number; date: string | null; venue: string | null } = {
  year: 2027,
  date: null,
  venue: null,
}

/** Home page sections, in page order: used by the side rail (home only, never the main nav). */
export const HOME_SECTIONS = [
  { id: "top", label: "Top" },
  { id: "film", label: "Film" },
  { id: "story", label: "Story" },
  { id: "crest", label: "The crest" },
  { id: "champions", label: "Champions" },
  { id: "trophies", label: "Trophies" },
  { id: "road", label: "On the road" },
  { id: "locker", label: "Locker room" },
  { id: "stats", label: "Season" },
  { id: "dft", label: "DFT" },
] as const

export const TICKER = [
  "Together we roar",
  "14 trophies",
  "Punjab to Paris",
  "315 goals in 2025/26",
  "Den Haag champions 2026",
  "Our roots. Our city. Our team.",
]

/** Official 2025/26 review (Instagram). */
export const SEASON_2526 = [
  { value: 38, unit: "", label: "Matches" },
  { value: 315, unit: "", label: "Goals" },
  { value: 153, unit: "", label: "Assists" },
  { value: 61, unit: "%", label: "Wins" },
]

export const STORY = [
  { year: "2015", title: "The first whistle", text: "Punjab Football Club is founded in Paris, in yellow and black." },
  { year: "2022", title: "First silverware", text: "Winners of the Martyrs Memorial tournament, presented by Punjab Sports Club France." },
  { year: "2023", title: "The breakthrough year", text: "Winners in Den Haag and Malakoff, first at Sher-e-Punjab, third at P.O.S.C. Amsterdam." },
  { year: "2025", title: "Champions abroad", text: "P.O.S.C. Amsterdam winners, Coubron champions, top of the Antwerp Sikh League." },
  { year: "25/26", title: "A record season", text: "38 matches, 315 goals, 153 assists and 61% wins." },
  { year: "2026", title: "Hosts and champions", text: "9th Mela Den Haag winners and hosts of the 4th Desi Football Tournament in Bobigny." },
]

/** Crest breakdown, from the club's "Logo breakdown" sheet. x / y = hotspot position on the crest, in %. */
export const CREST = [
  { title: "The lion", text: "A symbol of pride and strength, honouring our Punjabi heritage.", x: 34, y: 41 },
  { title: "The stars", text: "Guiding us towards our dreams and ambitions.", x: 81, y: 33 },
  { title: "The ball", text: "A symbol of movement and the passion that unites us.", x: 69, y: 47 },
  { title: "The Eiffel Tower", text: "A central symbol of our Parisian roots and identity.", x: 51, y: 27 },
  { title: "Punjab", text: "“Punjab” written in Gurmukhi inside the Eiffel Tower: our culture, our identity and our sense of belonging.", x: 51, y: 55 },
  {
    title: "Our iconic colours",
    text: "A tribute to our roots, traditions and energy.",
    x: 5,
    y: 52,
    swatches: [
      { name: "Punjab orange", hex: "#f27c27" },
      { name: "Punjab gold", hex: "#f9ba32" },
      { name: "Royal blue", hex: "#0000a7" },
      { name: "Pure white", hex: "#fffefe" },
    ],
  },
]

/** Trophy shelf (images already in public/images/trophies from the Achievements page). */
export const TROPHIES = [
  { file: "mela-den-haag-2026", name: "9th Mela Den Haag", result: "Winners · 2026" },
  { file: "posc-amsterdam-2025", name: "P.O.S.C. Amsterdam", result: "Winners · 2025" },
  { file: "tournoi-coubron-2025", name: "Tournoi de Coubron", result: "Champions · 2025" },
  { file: "antwerp-sikh-league-2025", name: "Antwerp Sikh League", result: "1st place · 2024/25" },
  { file: "den-haag-5th-tournament", name: "5th Den Haag Tournament", result: "Winners · 2023" },
  { file: "indo-french-malakoff-2023", name: "Indo French Malakoff", result: "Winners · 2023" },
  { file: "sher-e-punjab", name: "Sher-e-Punjab Cup", result: "1st place · 2023" },
  { file: "martyrs-memorial-2022", name: "Martyrs Memorial", result: "Winners · 2022" },
]

/** "Champions on the road" collage. depth = parallax drift in px. Captions come from the Drive folder names. */
export const ROAD = [
  { cls: "p1", depth: -40, src: "/home/cup-posc-2025.jpg", alt: "The captain receives the P.O.S.C. Amsterdam cup, 2025", caption: "Amsterdam · June 2025" },
  { cls: "p2", depth: 60, src: "/home/flag-posc-2025.jpg", alt: "Players under the Punjab F.C. flag", caption: "Flag up" },
  { cls: "p3", depth: 30, src: "/home/player-posc-2025.jpg", alt: "A Punjab F.C. player with the P.O.S.C. trophy and medal", caption: "1st prize · 15-6-2025" },
  { cls: "p4", depth: -20, video: "/home/celebration.mp4", alt: "Players celebrating on stage", caption: "Rotterdam · July 2026" },
  { cls: "p5", depth: 80, src: "/home/squad-posc-2025.jpg", alt: "The squad arm in arm after the final", caption: "One squad" },
]

/** Season 2026/27 from SportEasy (12 December 2026). Replace with the SportEasy robot's export when it is wired. */
export type Result = "W" | "D" | "L"
export const TEAMS: {
  name: string
  played: number
  won: number
  drawn: number
  lost: number
  scored: number
  conceded: number
  formTitle: string
  form: Result[]
  formNote: string
  scorers: [string, number][]
}[] = [
  {
    name: "Fc Punjab",
    played: 16, won: 11, drawn: 2, lost: 3, scored: 140, conceded: 95,
    formTitle: "Latest result",
    form: ["W"],
    formNote: "Fc Punjab 14–3 SS FC · 6 December 2026. The full run of form arrives with the SportEasy match list.",
    scorers: [["Mohit Singh", 23], ["Sukha Shergill", 19], ["Gurdit Sandhu", 16], ["Guptfauj Singh", 14]],
  },
  {
    name: "MondayAssos",
    played: 10, won: 7, drawn: 0, lost: 3, scored: 70, conceded: 40,
    formTitle: "Last 10 matches",
    form: ["W", "W", "W", "L", "L", "W", "W", "W", "W", "L"],
    formNote: "Best run: 4 wins in a row, 9 to 30 November 2026.",
    scorers: [["Rayan Mohamdi", 13], ["Mickael Lis", 10], ["Mohit Singh", 9], ["Guptfauj Singh", 7]],
  },
]

export const PARTNERS = ["ARCELEC", "Airisflow.com", "IamDesiMag"]
export const CLUB_EMAIL = "engagez@punjabfc.fr"
export const INSTAGRAM = { handle: "@punjabfc.paris", url: "https://www.instagram.com/punjabfc.paris/" }

/** Main navigation, shared by the navbar and the footer. */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Achievements", href: "/achievements" },
  { label: "The Team", href: "/team" },
  { label: "Stats", href: "/stats" },
  { label: "Vestiaire 3D", href: "/maillots" },
  { label: "Our Story", href: "/story" },
  { label: "Contact", href: "/contact" },
]
