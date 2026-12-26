// Les matières : un dossier de bibliotheque/ du même nom (sans son numéro) reçoit une couleur, le mince ruban au pied de
// la tranche, et un emblème, stampé au-dessus (stamping.js) et montré à côté du nom en haut de l'écran (ui.js).
// Les emblèmes sont faits de pleins et de déliés, de boules et de losanges, comme les autres fers. Un dossier qui n'est
// pas ici garde l'ornement habituel, sans ruban.

const TAU = Math.PI * 2;
const dot = (x, a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); };
const courbe = (p, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 1 - t; return [0, 1].map((k) => s * s * s * p[0][k] + 3 * s * s * t * p[1][k] + 3 * s * t * t * p[2][k] + t * t * t * p[3][k]); });
function trait(x, pts, w) {
  const n = pts.length - 1, L = [], R = [];
  pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = w(i / n) / 2; L.push([p[0] - ((b[1] - a[1]) / l) * k, p[1] + ((b[0] - a[0]) / l) * k]); R.push([p[0] + ((b[1] - a[1]) / l) * k, p[1] - ((b[0] - a[0]) / l) * k]); });
  x.beginPath(); [...L, ...R.reverse()].forEach((p) => x.lineTo(...p)); x.closePath(); x.fill();
}
const plein = (min, max) => (t) => min + (max - min) * Math.pow(Math.sin(Math.PI * t), 1.4);
const losange = (x, a, b, r) => { x.beginPath(); for (const [u, v] of [[0, -r], [r, 0], [0, r], [-r, 0]]) x.lineTo(a + u, b + v); x.closePath(); x.fill(); };

// chaque emblème tient dans un cercle de rayon 1
const MATIERES = {
  // une puce et ses broches
  'Machine et nombres': { couleur: '#dd5f93', dessin(x) {
    x.lineJoin = 'miter'; x.lineWidth = 0.14; x.strokeRect(-0.56, -0.56, 1.12, 1.12); losange(x, 0, 0, 0.3);
    x.lineWidth = 0.11; for (const k of [-0.32, 0, 0.32]) for (const m of [-1, 1]) { x.beginPath(); x.moveTo(m * 0.6, k); x.lineTo(m * 0.95, k); x.moveTo(k, m * 0.6); x.lineTo(k, m * 0.95); x.stroke(); }
  } },
  // l'invite de Python : >_
  'Bases de Python': { couleur: '#2f86d6', dessin(x) {
    x.lineJoin = 'miter'; x.lineWidth = 0.2; x.beginPath(); x.moveTo(-0.78, -0.62); x.lineTo(-0.1, 0); x.lineTo(-0.78, 0.62); x.stroke();
    x.lineWidth = 0.17; x.beginPath(); x.moveTo(0.05, 0.6); x.lineTo(0.85, 0.6); x.stroke();
    dot(x, -0.78, -0.62, 0.15); dot(x, -0.78, 0.62, 0.15);
  } },
  // un organigramme : une question, deux branches
  'Programmation': { couleur: '#2fa866', dessin(x) {
    losange(x, 0, -0.42, 0.52);
    x.lineJoin = 'miter'; x.lineWidth = 0.12; for (const m of [-1, 1]) { x.beginPath(); x.moveTo(m * 0.4, -0.42); x.lineTo(m * 0.74, -0.42); x.lineTo(m * 0.74, 0.5); x.stroke(); dot(x, m * 0.74, 0.62, 0.22); }
  } },
  // un graphe : quatre sommets, cinq arêtes
  'Graphes': { couleur: '#f0a21c', dessin(x) {
    const s = [[0, -0.8], [0.8, 0], [0, 0.8], [-0.8, 0]];
    x.lineWidth = 0.1; for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 0], [3, 1]]) { x.beginPath(); x.moveTo(...s[a]); x.lineTo(...s[b]); x.stroke(); }
    for (const [a, b] of s) dot(x, a, b, 0.21);
  } },
  // le cylindre d'une base de données
  'Bases de données': { couleur: '#c62f35', dessin(x) {
    x.lineWidth = 0.12; x.beginPath(); x.ellipse(0, -0.6, 0.68, 0.25, 0, 0, TAU); x.stroke();
    for (const y of [-0.2, 0.2, 0.6]) { x.beginPath(); x.ellipse(0, y, 0.68, 0.25, 0, 0, Math.PI); x.stroke(); }
    for (const m of [-1, 1]) { x.beginPath(); x.moveTo(m * 0.68, -0.6); x.lineTo(m * 0.68, 0.6); x.stroke(); }
  } },
  // un arbre de jeu : une position, ses coups, leurs réponses
  'IA et jeux': { couleur: '#9a55cf', dessin(x) {
    x.lineWidth = 0.09;
    for (const m of [-1, 1]) { x.beginPath(); x.moveTo(0, -0.75); x.lineTo(m * 0.48, 0); x.stroke(); for (const k of [-1, 1]) { x.beginPath(); x.moveTo(m * 0.48, 0); x.lineTo(m * 0.48 + k * 0.27, 0.7); x.stroke(); dot(x, m * 0.48 + k * 0.27, 0.72, 0.15); } dot(x, m * 0.48, 0, 0.18); }
    losange(x, 0, -0.72, 0.3);
  } },
  // la méthode des rectangles sous une courbe
  'Calcul numérique': { couleur: '#1fa3a3', dessin(x) {
    x.lineJoin = 'miter'; x.lineWidth = 0.09; [0.42, 0.74, 1.06].forEach((h, i) => x.strokeRect(-0.75 + i * 0.5, 0.75 - h, 0.5, h));
    x.lineWidth = 0.13; x.beginPath(); x.moveTo(-0.9, 0.42); x.bezierCurveTo(-0.3, 0.2, 0.1, -0.35, 0.85, -0.8); x.stroke();
    dot(x, -0.9, 0.42, 0.13); dot(x, 0.85, -0.8, 0.13);
  } },
  // une feuille et ses lignes
  'Données et fichiers': { couleur: '#7fb2e5', dessin(x) {
    x.lineJoin = 'miter'; x.lineWidth = 0.13; x.beginPath(); for (const [a, b] of [[-0.62, -0.9], [0.22, -0.9], [0.62, -0.5], [0.62, 0.9], [-0.62, 0.9]]) x.lineTo(a, b); x.closePath(); x.stroke();
    x.lineWidth = 0.12; for (const y of [-0.3, 0.1, 0.5]) { x.beginPath(); x.moveTo(-0.32, y); x.lineTo(0.32, y); x.stroke(); }
  } },
  // vérifié : une coche dans un cercle
  'Preuve et complexité': { couleur: '#e8743b', dessin(x) {
    x.lineWidth = 0.12; x.beginPath(); x.arc(0, 0, 0.88, 0, TAU); x.stroke();
    x.lineJoin = 'miter'; x.lineWidth = 0.2; x.beginPath(); x.moveTo(-0.42, 0.02); x.lineTo(-0.1, 0.36); x.lineTo(0.46, -0.36); x.stroke();
  } },
  // des barres triées
  'Recherche et tris': { couleur: '#8dbb2f', dessin(x) {
    [0.45, 0.85, 1.25, 1.65].forEach((h, i) => x.fillRect(-0.86 + i * 0.46, 0.82 - h, 0.32, h));
  } },
  // le même motif, de plus en plus petit
  'Récursivité et stratégies': { couleur: '#c94fb0', dessin(x) {
    x.lineJoin = 'miter'; x.lineWidth = 0.12; for (const [r, k] of [[0.95, 0], [0.62, 0], [0.32, 1]]) { if (k) losange(x, 0, 0, r); else { x.beginPath(); for (const [u, v] of [[0, -r], [r, 0], [0, r], [-r, 0]]) x.lineTo(u, v); x.closePath(); x.stroke(); } }
  } },
  // une clé
  'Algorithmes divers': { couleur: '#b98a5a', dessin(x) {
    x.lineWidth = 0.16; x.beginPath(); x.arc(-0.5, 0, 0.36, 0, TAU); x.stroke();
    x.lineJoin = 'miter'; x.beginPath(); x.moveTo(-0.14, 0); x.lineTo(0.92, 0); x.moveTo(0.84, 0); x.lineTo(0.84, 0.4); x.moveTo(0.5, 0); x.lineTo(0.5, 0.32); x.stroke();
  } },
  // une étoile : ce qui vient d'arriver
  'Nouveaux cours': { couleur: '#e8e0cc', dessin(x) {
    x.beginPath(); x.moveTo(0, -1.05);
    for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4, p = (u, v) => [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)]; x.bezierCurveTo(...p(0.1, -0.32), ...p(0.32, -0.1), ...p(1.05, 0)); }
    x.fill();
    for (const u of [-1, 1]) for (const v of [-1, 1]) dot(x, u * 0.56, v * 0.56, 0.1);
  } },
};

const cle = (nom) => String(nom || '').normalize('NFC').trim().toLowerCase();
const PAR_NOM = new Map(Object.entries(MATIERES).map(([nom, m]) => [cle(nom), m]));

/** La matière qui porte ce nom d'étagère : { couleur, dessin(x) }, ou null. */
export const matiereDe = (nom) => PAR_NOM.get(cle(nom)) || null;

/** Son emblème, dans sa couleur, en adresse d'image. */
export function emblemeUrl(m, px = 96) {
  if (m.url) return m.url;
  const c = document.createElement('canvas');
  c.width = c.height = px;
  const x = c.getContext('2d');
  x.translate(px / 2, px / 2);
  x.scale(px / 2.3, px / 2.3);
  x.fillStyle = x.strokeStyle = m.couleur;
  m.dessin(x);
  return (m.url = c.toDataURL());
}
