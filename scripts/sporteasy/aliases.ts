import { players } from "../../app/data/players"

// Correspondance « Prénom Nom » SportEasy → slug de app/data/players.ts.
// Clés en minuscules, sans accents. Ajouter ici tout nouveau joueur.
export const ALIASES: Record<string, string> = {
  "mohit singh": "mohit-singh",
  "karn singh": "karnpreet-singh",
  "sohab sheikh": "sohab-sheikh",
  "gurnav singh": "gurnavdeep-singh",
  "sukha shergill": "sukhdeep-shergill",
  "kenny virk": "kenny-virk",
  "gurdit sandhu": "gurdit-sandhu",
  "harman shergill": "harmandeep-shergill",
  "sahej singh": "sahej-randhawa",
  "sanjeet singh": "sanjeet-singh",
  "bhupinder shergill": "bhupinder-shergill",
  "muhammed abdullah": "muhammed-abdullah",
  "jassa singh": "jaspreet-singh",
  "gurpal singh": "gurpal-singh",
  "keerthis ganesalingam": "keertis",
  "rehan afridi": "rehan-mattu",
  // À confirmer : « Lokmaan Afridi » sur SportEasy = « Luqman Muhammad » sur le site ?
  "lokmaan afridi": "luqman-muhammad",
}

export function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
}

const byFullName = new Map(players.map((p) => [normalize(p.fullName), p.slug]))

export function findSlug(firstName: string, lastName: string): string | null {
  const key = normalize(`${firstName} ${lastName}`)
  return ALIASES[key] ?? byFullName.get(key) ?? null
}
