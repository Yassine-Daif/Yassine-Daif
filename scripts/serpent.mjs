// Pose le serpent généré par Platane/snk dans le cadre du carnet de bord.
// Usage : node scripts/serpent.mjs <cadre.svg> <serpent-brut.svg> <sortie.svg>
import { readFileSync, writeFileSync } from 'node:fs';

const [cadrePath, brutPath, sortiePath] = process.argv.slice(2);
const cadre = readFileSync(cadrePath, 'utf8');
const brut = readFileSync(brutPath, 'utf8');

// Emplacement réservé dans la maquette (en px du cadre 1280 x 470).
const SLOT = { x: 80, y: 176, width: 1120, height: 200 };

const ouverture = brut.match(/<svg\b[^>]*>/);
if (!ouverture) throw new Error('serpent : balise <svg> introuvable');
const vb = ouverture[0].match(/viewBox="([^"]+)"/)?.[1]?.split(/[\s,]+/).map(Number);
if (!vb || vb.length !== 4) throw new Error('serpent : viewBox introuvable');
// On retire la barre de progression du bas (classe .u) et on resserre le cadrage.
const viewBox = [vb[0], vb[1] + 8, vb[2], vb[3] - 40].join(' ');

const interieur = brut
  .slice(ouverture.index + ouverture[0].length)
  .replace(/<\/svg>\s*$/, '');

// Cases arrondies, comme des galets.
const style = '<style>.c{rx:3px;ry:3px}.u{display:none}</style>';

const serpent =
  `<svg x="${SLOT.x}" y="${SLOT.y}" width="${SLOT.width}" height="${SLOT.height}" ` +
  `viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet">${style}${interieur}</svg>`;

const fin = cadre.lastIndexOf('</svg>');
writeFileSync(sortiePath, cadre.slice(0, fin) + serpent + cadre.slice(fin));
console.log('serpent posé dans', sortiePath);
