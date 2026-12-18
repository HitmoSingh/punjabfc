// Types et postes communs à tous les clubs. L'effectif de chacun est dans clubs/<club>/squad.ts.

export type Pos = 'POR' | 'DEF' | 'MED' | 'DEL';

export interface Player {
  id: string;
  dorsal: number;
  /** Numéro tel qu'il est floqué, s'il diffère du numéro (p. ex. « 02 ») */
  estampado?: string;
  /** Texte floqué dans le dos */
  shirt: string;
  nombre: string;
  apellido: string;
  pos: Pos;
  /** Poste détaillé (« Milieu relayeur »…) */
  rol: string;
  /** Champs facultatifs : une ligne vide n'est pas affichée dans la fiche */
  edad?: number;
  pais?: string;
  bandera?: string;
  procedencia?: string;
  contrato?: number;
  /** Pied fort */
  pie?: string;
  /** Taille en cm */
  altura?: number;
  /** Photo du joueur (chemin absolu sur le site). Par défaut : /jugadores/<dorsal>.webp */
  foto?: string;
  capitan?: boolean;
}

export const POSITIONS: { key: Pos; label: string; short: string }[] = [
  { key: 'POR', label: 'Goalkeepers', short: 'GK' },
  { key: 'DEF', label: 'Defenders', short: 'DEF' },
  { key: 'MED', label: 'Midfielders', short: 'MID' },
  { key: 'DEL', label: 'Forwards', short: 'FWD' },
];
