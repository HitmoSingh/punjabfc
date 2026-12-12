// Format des fichiers écrits dans app/data/sporteasy/. Le site lit ces types.

export type TeamId = "fc-punjab" | "mondayassos"

export type SportEasyPlayer = {
  /** Slug de app/data/players.ts, ou null si le joueur n'est pas sur le site. */
  slug: string | null
  firstName: string
  lastName: string
  /** Nom propre à afficher (casse corrigée, « . » retiré). */
  displayName: string
  played: number
  wins: number
  draws: number
  losses: number
  goals: number
  assists: number
  motm: number
  /** null quand le joueur n'a jamais été noté (afficher « – »). */
  rating: { avg: number; max: number; min: number } | null
  cards: { yellow: number; red: number; white: number; blue: number }
}

export type SportEasyMatch = {
  id: string
  /** Date ISO (UTC). */
  date: string
  /** Intitulé brut de l'événement SportEasy (« Fc Punjab - TEAM Yannick »). */
  title: string
  /** Libellé SportEasy (« Match amical », « Championnat »…) et type technique (friendly_match…). */
  competition: string | null
  competitionType: string | null
  opponent: string
  /** null : SportEasy ne précise pas domicile / extérieur. */
  home: boolean | null
  location: string | null
  /** true si le match est passé et que le score est saisi. */
  played: boolean
  scoreFor: number | null
  scoreAgainst: number | null
  result: "W" | "D" | "L" | null
}

export type SportEasyTeamData = {
  team: TeamId
  name: string
  url: string
  season: string
  updatedAt: string
  players: SportEasyPlayer[]
  /** null quand le calendrier n'a pas pu être lu (les stats joueurs restent valables). */
  matches: SportEasyMatch[] | null
}

export type SportEasyMeta = {
  lastRun: string
  ok: boolean
  teams: Record<
    TeamId,
    {
      lastSuccess: string | null
      error: string | null
      warnings: string[]
      /** Joueurs SportEasy sans correspondance dans players.ts. */
      unmatched: string[]
    }
  >
}
