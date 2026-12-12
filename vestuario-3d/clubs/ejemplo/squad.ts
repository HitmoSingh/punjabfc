import type { Player } from '../../src/data/players';

// Plantilla del primer equipo. Jugadores inventados: cambia esta lista por la de tu club.
// `shirt` es lo que se serigrafía en la espalda (máximo `lettering.maxName` letras, ver club.json).
const raw: Omit<Player, 'id'>[] = [
  { dorsal: 1, shirt: 'ARCAS', nombre: 'Pablo', apellido: 'Arcas', pos: 'POR', rol: 'Portero', edad: 29, pais: 'España', bandera: '🇪🇸', procedencia: 'Cantera', contrato: 2028 },
  { dorsal: 13, shirt: 'VIDAL', nombre: 'Hugo', apellido: 'Vidal', pos: 'POR', rol: 'Portero', edad: 21, pais: 'España', bandera: '🇪🇸', procedencia: 'Filial', contrato: 2027 },

  { dorsal: 2, shirt: 'M. SERRANO', nombre: 'Marcos', apellido: 'Serrano', pos: 'DEF', rol: 'Lateral derecho', edad: 25, pais: 'España', bandera: '🇪🇸', procedencia: 'Filial', contrato: 2027 },
  { dorsal: 3, shirt: 'OLIVEIRA', nombre: 'Tiago', apellido: 'Oliveira', pos: 'DEF', rol: 'Lateral izquierdo', edad: 27, pais: 'Portugal', bandera: '🇵🇹', procedencia: 'Traspaso', contrato: 2028 },
  { dorsal: 4, shirt: 'BALLESTER', nombre: 'Iker', apellido: 'Ballester', pos: 'DEF', rol: 'Central', edad: 30, pais: 'España', bandera: '🇪🇸', procedencia: 'Libre', contrato: 2027 },
  { dorsal: 5, shirt: 'N. DIALLO', nombre: 'Noah', apellido: 'Diallo', pos: 'DEF', rol: 'Central', edad: 24, pais: 'Francia', bandera: '🇫🇷', procedencia: 'Cesión', contrato: 2027 },
  { dorsal: 15, shirt: 'GARCÉS', nombre: 'Adrián', apellido: 'Garcés', pos: 'DEF', rol: 'Central', edad: 22, pais: 'España', bandera: '🇪🇸', procedencia: 'Cantera', contrato: 2029 },
  { dorsal: 16, shirt: 'ROYO', nombre: 'Daniel', apellido: 'Royo', pos: 'DEF', rol: 'Lateral izquierdo', edad: 28, pais: 'España', bandera: '🇪🇸', procedencia: 'Traspaso', contrato: 2028 },
  { dorsal: 20, shirt: 'LUCAS P.', nombre: 'Lucas', apellido: 'Pardo', pos: 'DEF', rol: 'Central', edad: 19, pais: 'España', bandera: '🇪🇸', procedencia: 'Juvenil', contrato: 2029 },
  { dorsal: 24, shirt: 'MENDOZA', nombre: 'Santiago', apellido: 'Mendoza', pos: 'DEF', rol: 'Lateral derecho', edad: 31, pais: 'Uruguay', bandera: '🇺🇾', procedencia: 'Libre', contrato: 2027 },

  { dorsal: 6, shirt: 'ESCRICHE', nombre: 'Javier', apellido: 'Escriche', pos: 'MED', rol: 'Mediocentro', edad: 29, pais: 'España', bandera: '🇪🇸', procedencia: 'Traspaso', contrato: 2028 },
  { dorsal: 7, shirt: 'ÁLEX MUR', nombre: 'Álex', apellido: 'Mur', pos: 'MED', rol: 'Extremo izquierdo', edad: 24, pais: 'España', bandera: '🇪🇸', procedencia: 'Cantera', contrato: 2028 },
  { dorsal: 8, shirt: 'LAPUENTE', nombre: 'Rubén', apellido: 'Lapuente', pos: 'MED', rol: 'Interior', edad: 27, pais: 'España', bandera: '🇪🇸', procedencia: 'Libre', contrato: 2027 },
  { dorsal: 10, shirt: 'NICO', nombre: 'Nicolás', apellido: 'Abad', pos: 'MED', rol: 'Mediapunta', edad: 26, pais: 'España', bandera: '🇪🇸', procedencia: 'Traspaso', contrato: 2029, capitan: true },
  { dorsal: 14, shirt: 'K. MENSAH', nombre: 'Kwame', apellido: 'Mensah', pos: 'MED', rol: 'Mediocentro', edad: 23, pais: 'Ghana', bandera: '🇬🇭', procedencia: 'Cesión', contrato: 2027 },
  { dorsal: 17, shirt: 'BIELSA', nombre: 'Marco', apellido: 'Bielsa', pos: 'MED', rol: 'Extremo derecho', edad: 22, pais: 'Argentina', bandera: '🇦🇷', procedencia: 'Traspaso', contrato: 2028 },
  { dorsal: 21, shirt: 'SANTA', nombre: 'Jorge', apellido: 'Santamaría', pos: 'MED', rol: 'Interior', edad: 25, pais: 'España', bandera: '🇪🇸', procedencia: 'Filial', contrato: 2028 },
  { dorsal: 22, shirt: 'VILLACAMPA', nombre: 'Óscar', apellido: 'Villacampa', pos: 'MED', rol: 'Mediocentro', edad: 32, pais: 'España', bandera: '🇪🇸', procedencia: 'Libre', contrato: 2027 },
  { dorsal: 23, shirt: 'TOMÁS', nombre: 'Tomás', apellido: 'Ezquerra', pos: 'MED', rol: 'Mediapunta', edad: 20, pais: 'España', bandera: '🇪🇸', procedencia: 'Juvenil', contrato: 2029 },

  { dorsal: 9, shirt: 'BERDÚN', nombre: 'Carlos', apellido: 'Berdún', pos: 'DEL', rol: 'Delantero centro', edad: 30, pais: 'España', bandera: '🇪🇸', procedencia: 'Traspaso', contrato: 2028 },
  { dorsal: 11, shirt: 'Y. OKAFOR', nombre: 'Yusuf', apellido: 'Okafor', pos: 'DEL', rol: 'Extremo derecho', edad: 23, pais: 'Nigeria', bandera: '🇳🇬', procedencia: 'Cesión', contrato: 2027 },
  { dorsal: 18, shirt: 'ANSÓ', nombre: 'Mario', apellido: 'Ansó', pos: 'DEL', rol: 'Delantero centro', edad: 21, pais: 'España', bandera: '🇪🇸', procedencia: 'Cantera', contrato: 2029 },
  { dorsal: 19, shirt: 'FERREIRA', nombre: 'Bruno', apellido: 'Ferreira', pos: 'DEL', rol: 'Extremo izquierdo', edad: 26, pais: 'Brasil', bandera: '🇧🇷', procedencia: 'Traspaso', contrato: 2028 },
];

export const SQUAD: Player[] = raw.map((p) => ({ ...p, id: `p${p.dorsal}` }));
