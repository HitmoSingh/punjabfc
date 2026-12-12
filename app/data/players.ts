
export type PlayerPosition =
  | "Gardien"
  | "Défenseur central"
  | "Latéral droit"
  | "Latéral gauche"
  | "Milieu défensif"
  | "Milieu relayeur"
  | "Milieu offensif"
  | "Ailier droit"
  | "Ailier gauche"
  | "Avant-centre"

export type PlayerStats = {
  season: string
  played: number
  wins: number
  draws: number
  losses: number
  goals: number
  assists: number
  motm: number
  avg: number
  min: number
  max: number
}

export type Player = {
  id: number
  slug: string
  name: string
  fullName: string
  number: number
  size: string
  position: PlayerPosition
  captain: boolean
  foot: "Droit" | "Gauche" | "Ambidextre" | null
  birth: string | null
  height: number | null
  bio: string
  status: "Actif" | "Blessé" | "En attente"
  image: string | null
  stats: PlayerStats | null
}

const SEASON = "2025/2026"

export const players: Player[] = [
  {
    id: 1,
    slug: "karnpreet-singh",
    name: "Karn",
    fullName: "Karnpreet Singh",
    number: 1,
    size: "M",
    position: "Gardien",
    captain: false,
    foot: "Droit",
    birth: null,
    height: 163,
    bio: "",
    status: "Actif",
    image: "/images/players/karn.png",
    stats: {
      season: SEASON,
      played: 30,
      wins: 20,
      draws: 4,
      losses: 6,
      goals: 0,
      assists: 0,
      motm: 6,
      avg: 6.9,
      min: 9.0,
      max: 5.2,
    },
  },
  {
    id: 2,
    slug: "sanjeet-singh",
    name: "Sunny",
    fullName: "Sanjeet Singh",
    number: 2,
    size: "L",
    position: "Défenseur central",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/sunny.png",
    stats: {
      season: SEASON,
      played: 24,
      wins: 16,
      draws: 4,
      losses: 5,
      goals: 7,
      assists: 2,
      motm: 1,
      avg: 6.5,
      min: 8.0,
      max: 4.8,
    },
  },
  {
    id: 3,
    slug: "muhammed-abdullah",
    name: "Muhammed",
    fullName: "Muhammed Abdullah",
    number: 3,
    size: "L",
    position: "Défenseur central",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/muhammad.png",
    stats: null,
  },
  {
    id: 4,
    slug: "harmandeep-shergill",
    name: "Harman",
    fullName: "Harmandeep Shergill",
    number: 4,
    size: "M",
    position: "Latéral gauche",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/harman.png",
    stats: {
      season: SEASON,
      played: 32,
      wins: 20,
      draws: 5,
      losses: 7,
      goals: 29,
      assists: 17,
      motm: 1,
      avg: 6.2,
      min: 9.0,
      max: 4.0,
    },
  },
  {
    id: 5,
    slug: "sohab-sheikh",
    name: "Sebi",
    fullName: "Sohab Sheikh",
    number: 5,
    size: "XL",
    position: "Latéral droit",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/sebi.png",
    stats: {
      season: SEASON,
      played: 38,
      wins: 24,
      draws: 5,
      losses: 9,
      goals: 16,
      assists: 3,
      motm: 2,
      avg: 5.9,
      min: 8.8,
      max: 3.6,
    },
  },
  {
    id: 6,
    slug: "kenny-virk",
    name: "Kenny",
    fullName: "Bhavkirat Virk",
    number: 6,
    size: "M",
    position: "Défenseur central",
    captain: false,
    foot: null,
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/kenny.png",
    stats: {
      season: SEASON,
      played: 21,
      wins: 13,
      draws: 3,
      losses: 5,
      goals: 10,
      assists: 3,
      motm: 4,
      avg: 6.5,
      min: 8.8,
      max: 4.3,
    },
  },
  {
    id: 7,
    slug: "mohit-singh",
    name: "Mohit",
    fullName: "Mohit Singh",
    number: 7,
    size: "L",
    position: "Milieu relayeur",
    captain: true,
    foot: "Droit",
    birth: null,
    height: 188,
    bio: "",
    status: "Actif",
    image: "/images/players/mohit.png",
    stats: {
      season: SEASON,
      played: 38,
      wins: 24,
      draws: 5,
      losses: 9,
      goals: 53,
      assists: 68,
      motm: 5,
      avg: 6.3,
      min: 8.0,
      max: 4.0,
    },
  },
  {
    id: 8,
    slug: "keertis",
    name: "Keertis",
    fullName: "Keertis",
    number: 8,
    size: "L",
    position: "Milieu relayeur",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/keertis.png",
    stats: null,
  },
  {
    id: 9,
    slug: "gurdit-sandhu",
    name: "Gurdit",
    fullName: "Gurdit Sandhu",
    number: 9,
    size: "M",
    position: "Avant-centre",
    captain: false,
    foot: "Gauche",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/gurdit.png",
    stats: {
      season: SEASON,
      played: 14,
      wins: 10,
      draws: 2,
      losses: 2,
      goals: 32,
      assists: 5,
      motm: 2,
      avg: 6.3,
      min: 9.7,
      max: 4.2,
    },
  },
  {
    id: 10,
    slug: "sukhdeep-shergill",
    name: "Sukh",
    fullName: "Sukhdeep Shergill",
    number: 10,
    size: "L",
    position: "Milieu relayeur",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/sukh.png",
    stats: {
      season: SEASON,
      played: 32,
      wins: 20,
      draws: 5,
      losses: 7,
      goals: 67,
      assists: 29,
      motm: 7,
      avg: 6.6,
      min: 9.2,
      max: 3.2,
    },
  },
  {
    id: 11,
    slug: "sahej-randhawa",
    name: "Sahej",
    fullName: "Sahejpreet Randhawa",
    number: 11,
    size: "M",
    position: "Milieu offensif",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/sehaj.png",
    stats: {
      season: SEASON,
      played: 12,
      wins: 6,
      draws: 1,
      losses: 5,
      goals: 25,
      assists: 2,
      motm: 4,
      avg: 6.2,
      min: 9.0,
      max: 4.6,
    },
  },
  {
    id: 12,
    slug: "rehan-mattu",
    name: "Rehan",
    fullName: "Rehan Mattu",
    number: 12,
    size: "M",
    position: "Ailier droit",
    captain: false,
    foot: "Gauche",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/rehan.png",
    stats: null,
  },
  {
    id: 13,
    slug: "luqman-muhammad",
    name: "Luqman",
    fullName: "Luqman Muhammad",
    number: 13,
    size: "L",
    position: "Latéral droit",
    captain: false,
    foot: null,
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/luqman.png",
    stats: null,
  },
  {
    id: 14,
    slug: "gurnavdeep-singh",
    name: "Gurnav",
    fullName: "Gurnavdeep Singh",
    number: 14,
    size: "L",
    position: "Milieu offensif",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/gurnav.png",
    stats: {
      season: SEASON,
      played: 7,
      wins: 5,
      draws: 0,
      losses: 2,
      goals: 4,
      assists: 6,
      motm: 0,
      avg: 5.1,
      min: 6.7,
      max: 4.0,
    },
  },
  {
    id: 16,
    slug: "bhupinder-shergill",
    name: "Bhinda",
    fullName: "Bhupinder Shergill",
    number: 16,
    size: "M",
    position: "Milieu défensif",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/bhupinder.png",
    stats: {
      season: SEASON,
      played: 17,
      wins: 8,
      draws: 3,
      losses: 6,
      goals: 5,
      assists: 3,
      motm: 1,
      avg: 6.3,
      min: 8.3,
      max: 3.5,
    },
  },
  {
    id: 17,
    slug: "gurpal-singh",
    name: "Gurpal",
    fullName: "Gurpal Singh",
    number: 17,
    size: "M",
    position: "Latéral gauche",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/gurpal.png",
    stats: null,
  },
  {
    id: 18,
    slug: "jaspreet-singh",
    name: "Jassa",
    fullName: "Jaspreet Singh",
    number: 18,
    size: "L",
    position: "Ailier gauche",
    captain: false,
    foot: "Droit",
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/jassa.png",
    stats: {
      season: SEASON,
      played: 3,
      wins: 1,
      draws: 0,
      losses: 2,
      goals: 2,
      assists: 2,
      motm: 0,
      avg: 5.2,
      min: 6.3,
      max: 3.6,
    },
  },
  {
    id: 84,
    slug: "manprit-singh",
    name: "Manprit",
    fullName: "Manprit Singh Garoya",
    number: 84,
    size: "XXL",
    position: "Avant-centre",
    captain: false,
    foot: null,
    birth: null,
    height: null,
    bio: "",
    status: "Actif",
    image: "/images/players/manprit.png",
    stats: {
      season: SEASON,
      played: 21,
      wins: 12,
      draws: 4,
      losses: 5,
      goals: 26,
      assists: 14,
      motm: 0,
      avg: 5.0,
      min: 7.8,
      max: 2.2,
    },
  },
]

// Maillots réservés : pas encore de joueurs associés.
export const reservedNumbers = [
  { number: 19, size: "M" },
  { number: 20, size: "XL" },
  { number: 21, size: "L" },
  { number: 22, size: "L" },
]

// Statistiques collectives officielles SportEasy.
export const teamStats = {
  season: SEASON,
  matches: 38,
  goals: 315,
  assists: 153,
  winPercentage: 61,
}

// Fonctions utilitaires pour les pages Next.js.
export function getPlayerBySlug(slug: string) {
  return players.find((player) => player.slug === slug)
}

export function getPlayerByNumber(number: number) {
  return players.find((player) => player.number === number)
}

export function getTopScorers(limit = 10) {
  return players
    .filter((player) => player.stats !== null)
    .sort((a, b) => b.stats!.goals - a.stats!.goals)
    .slice(0, limit)
}

export function getTopAssists(limit = 10) {
  return players
    .filter((player) => player.stats !== null)
    .sort((a, b) => b.stats!.assists - a.stats!.assists)
    .slice(0, limit)
}

export function getPlayersByPosition(position: PlayerPosition) {
  return players.filter((player) => player.position === position)
}
