import type { Player } from '../../src/data/players';

// Effectif Punjab F.C., repris de app/data/players.ts du site.
// `shirt` est le texte floqué dans le dos, au-dessus du numéro. Sur le vrai maillot c'est le nom du
// club pour tout le monde ; pour floquer le surnom de chaque joueur à la place, remplace FLOCAGE par
// son surnom ('MOHIT', 'KARN'…).
// `foto` pointe vers les photos du site Next.js (dossier public/images/players).
const FLOCAGE = 'PUNJAB F.C.';

const raw: Omit<Player, 'id'>[] = [
  { dorsal: 1, shirt: FLOCAGE, nombre: 'Karnpreet', apellido: 'Singh', pos: 'POR', rol: 'Gardien', pie: 'Droit', altura: 163, foto: '/images/players/karn.png' },

  { dorsal: 2, shirt: FLOCAGE, nombre: 'Sanjeet', apellido: 'Singh', pos: 'DEF', rol: 'Défenseur central', pie: 'Droit', foto: '/images/players/sunny.png' },
  { dorsal: 3, shirt: FLOCAGE, nombre: 'Muhammed', apellido: 'Abdullah', pos: 'DEF', rol: 'Défenseur central', pie: 'Droit', foto: '/images/players/muhammad.png' },
  { dorsal: 4, shirt: FLOCAGE, nombre: 'Harmandeep', apellido: 'Shergill', pos: 'DEF', rol: 'Latéral gauche', pie: 'Droit', foto: '/images/players/harman.png' },
  { dorsal: 5, shirt: FLOCAGE, nombre: 'Sohab', apellido: 'Sheikh', pos: 'DEF', rol: 'Latéral droit', pie: 'Droit', foto: '/images/players/sebi.png' },
  { dorsal: 6, shirt: FLOCAGE, nombre: 'Bhavkirat', apellido: 'Virk', pos: 'DEF', rol: 'Défenseur central', foto: '/images/players/kenny.png' },
  { dorsal: 13, shirt: FLOCAGE, nombre: 'Luqman', apellido: 'Muhammad', pos: 'DEF', rol: 'Latéral droit', foto: '/images/players/luqman.png' },
  { dorsal: 17, shirt: FLOCAGE, nombre: 'Gurpal', apellido: 'Singh', pos: 'DEF', rol: 'Latéral gauche', pie: 'Droit', foto: '/images/players/gurpal.png' },

  { dorsal: 7, shirt: FLOCAGE, nombre: 'Mohit', apellido: 'Singh', pos: 'MED', rol: 'Milieu relayeur', pie: 'Droit', altura: 188, foto: '/images/players/mohit.png', capitan: true },
  { dorsal: 8, shirt: FLOCAGE, nombre: '', apellido: 'Keertis', pos: 'MED', rol: 'Milieu relayeur', pie: 'Droit', foto: '/images/players/keertis.png' },
  { dorsal: 10, shirt: FLOCAGE, nombre: 'Sukhdeep', apellido: 'Shergill', pos: 'MED', rol: 'Milieu relayeur', pie: 'Droit', foto: '/images/players/sukh.png' },
  { dorsal: 11, shirt: FLOCAGE, nombre: 'Sahejpreet', apellido: 'Randhawa', pos: 'MED', rol: 'Milieu offensif', pie: 'Droit', foto: '/images/players/sehaj.png' },
  { dorsal: 14, shirt: FLOCAGE, nombre: 'Gurnavdeep', apellido: 'Singh', pos: 'MED', rol: 'Milieu offensif', pie: 'Droit', foto: '/images/players/gurnav.png' },
  { dorsal: 16, shirt: FLOCAGE, nombre: 'Bhupinder', apellido: 'Shergill', pos: 'MED', rol: 'Milieu défensif', pie: 'Droit', foto: '/images/players/bhupinder.png' },

  { dorsal: 9, shirt: FLOCAGE, nombre: 'Gurdit', apellido: 'Sandhu', pos: 'DEL', rol: 'Avant-centre', pie: 'Gauche', foto: '/images/players/gurdit.png' },
  { dorsal: 12, shirt: FLOCAGE, nombre: 'Rehan', apellido: 'Mattu', pos: 'DEL', rol: 'Ailier droit', pie: 'Gauche', foto: '/images/players/rehan.png' },
  { dorsal: 18, shirt: FLOCAGE, nombre: 'Jaspreet', apellido: 'Singh', pos: 'DEL', rol: 'Ailier gauche', pie: 'Droit', foto: '/images/players/jassa.png' },
  { dorsal: 84, shirt: FLOCAGE, nombre: 'Manprit Singh', apellido: 'Garoya', pos: 'DEL', rol: 'Avant-centre', foto: '/images/players/manprit.png' },
];

export const SQUAD: Player[] = raw.map((p) => ({ ...p, id: `p${p.dorsal}` }));
