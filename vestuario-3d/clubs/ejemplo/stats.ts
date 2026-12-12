// Estadísticas de liga, por dorsal. Datos inventados: actualízalas a mano tras cada jornada.

export interface Stats {
  /** Partidos convocado */
  conv: number;
  /** Partidos jugados */
  pj: number;
  /** Partidos como titular */
  tit: number;
  min: number;
  goles: number;
  asist: number;
  ta: number;
  /** Expulsiones: rojas directas y dobles amarillas */
  tr: number;
  /** Goles encajados (solo el portero que lo ha jugado todo) */
  encajados?: number;
}

export const STATS_INFO = { competicion: 'Liga de ejemplo', jornada: 9, puesto: 4, fecha: '1 nov 2026', fuente: 'Datos de ejemplo' };

/** Liga regular, por dorsal */
export const STATS: Record<number, Stats> = {
  1: { conv: 9, pj: 9, tit: 9, min: 810, goles: 0, asist: 0, ta: 0, tr: 0, encajados: 10 },
  13: { conv: 9, pj: 0, tit: 0, min: 0, goles: 0, asist: 0, ta: 0, tr: 0 },
  2: { conv: 9, pj: 3, tit: 1, min: 126, goles: 0, asist: 0, ta: 1, tr: 0 },
  3: { conv: 6, pj: 6, tit: 4, min: 350, goles: 0, asist: 1, ta: 2, tr: 0 },
  4: { conv: 9, pj: 4, tit: 4, min: 292, goles: 0, asist: 1, ta: 0, tr: 0 },
  5: { conv: 7, pj: 4, tit: 0, min: 48, goles: 0, asist: 1, ta: 3, tr: 0 },
  15: { conv: 9, pj: 7, tit: 7, min: 616, goles: 0, asist: 1, ta: 1, tr: 0 },
  16: { conv: 7, pj: 2, tit: 2, min: 158, goles: 0, asist: 2, ta: 3, tr: 0 },
  20: { conv: 8, pj: 6, tit: 0, min: 156, goles: 0, asist: 2, ta: 1, tr: 0 },
  24: { conv: 9, pj: 8, tit: 0, min: 216, goles: 0, asist: 2, ta: 2, tr: 0 },
  6: { conv: 8, pj: 6, tit: 3, min: 336, goles: 0, asist: 0, ta: 2, tr: 0 },
  7: { conv: 9, pj: 3, tit: 0, min: 90, goles: 2, asist: 3, ta: 2, tr: 0 },
  8: { conv: 9, pj: 7, tit: 0, min: 147, goles: 0, asist: 0, ta: 3, tr: 0 },
  10: { conv: 6, pj: 3, tit: 2, min: 165, goles: 1, asist: 3, ta: 3, tr: 0 },
  14: { conv: 6, pj: 3, tit: 3, min: 246, goles: 1, asist: 1, ta: 3, tr: 0 },
  17: { conv: 8, pj: 7, tit: 6, min: 508, goles: 0, asist: 1, ta: 0, tr: 0 },
  21: { conv: 7, pj: 3, tit: 1, min: 97, goles: 1, asist: 1, ta: 2, tr: 0 },
  22: { conv: 8, pj: 2, tit: 0, min: 54, goles: 1, asist: 2, ta: 1, tr: 0 },
  23: { conv: 6, pj: 5, tit: 5, min: 435, goles: 1, asist: 3, ta: 3, tr: 0 },
  9: { conv: 6, pj: 5, tit: 5, min: 410, goles: 1, asist: 0, ta: 1, tr: 0 },
  11: { conv: 9, pj: 4, tit: 0, min: 116, goles: 0, asist: 0, ta: 0, tr: 0 },
  18: { conv: 7, pj: 6, tit: 0, min: 174, goles: 0, asist: 0, ta: 1, tr: 0 },
  19: { conv: 9, pj: 4, tit: 2, min: 220, goles: 2, asist: 3, ta: 0, tr: 0 },
};
