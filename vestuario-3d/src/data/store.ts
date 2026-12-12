// Commande du maillot personnalisé. Le Punjab F.C. n'a pas de boutique en ligne : le bouton ouvre
// la page Contact du site avec le flocage et la taille déjà indiqués (?sujet=…&taille=…).
// Réglages dans clubs/<club>/club.json → store.
import { CLUB } from '../club';

export const STORE = CLUB.store;

/** Lien vers la page de commande avec ce flocage et cette taille */
export function cartUrl(size: string, name: string, number: string) {
  const q = new URLSearchParams();
  for (const [key, value] of Object.entries(STORE.properties as Record<string, string>)) {
    q.set(key, value.replace('{name}', name).replace('{number}', number));
  }
  q.set('taille', size);
  return `${STORE.cart}?${q}`;
}
