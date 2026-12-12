// Statistiques de la saison, par numéro (source : SportEasy). À mettre à jour à la main,
// en même temps que app/data/players.ts du site.

export interface Stats {
  /** Matchs joués */
  pj: number;
  /** Victoires, nuls, défaites */
  v: number;
  n: number;
  d: number;
  goles: number;
  /** Passes décisives */
  asist: number;
  /** Homme du match */
  hdm: number;
  /** Note moyenne */
  note: number;
}

export const STATS_INFO = { competicion: 'Championnat', temporada: '2025/2026', fuente: 'SportEasy' };

export const STATS: Record<number, Stats> = {
  1: { pj: 30, v: 20, n: 4, d: 6, goles: 0, asist: 0, hdm: 6, note: 6.9 },
  2: { pj: 24, v: 16, n: 4, d: 5, goles: 7, asist: 2, hdm: 1, note: 6.5 },
  4: { pj: 32, v: 20, n: 5, d: 7, goles: 29, asist: 17, hdm: 1, note: 6.2 },
  5: { pj: 38, v: 24, n: 5, d: 9, goles: 16, asist: 3, hdm: 2, note: 5.9 },
  6: { pj: 21, v: 13, n: 3, d: 5, goles: 10, asist: 3, hdm: 4, note: 6.5 },
  7: { pj: 38, v: 24, n: 5, d: 9, goles: 53, asist: 68, hdm: 5, note: 6.3 },
  9: { pj: 14, v: 10, n: 2, d: 2, goles: 32, asist: 5, hdm: 2, note: 6.3 },
  10: { pj: 32, v: 20, n: 5, d: 7, goles: 67, asist: 29, hdm: 7, note: 6.6 },
  11: { pj: 12, v: 6, n: 1, d: 5, goles: 25, asist: 2, hdm: 4, note: 6.2 },
  14: { pj: 7, v: 5, n: 0, d: 2, goles: 4, asist: 6, hdm: 0, note: 5.1 },
  16: { pj: 17, v: 8, n: 3, d: 6, goles: 5, asist: 3, hdm: 1, note: 6.3 },
  18: { pj: 3, v: 1, n: 0, d: 2, goles: 2, asist: 2, hdm: 0, note: 5.2 },
  84: { pj: 21, v: 12, n: 4, d: 5, goles: 26, asist: 14, hdm: 0, note: 5.0 },
};
