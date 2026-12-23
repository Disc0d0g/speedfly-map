/* Boîte de réception de Speedfly map
   POST   /p        un pilote envoie une proposition (sans compte)
   GET    /p        la personne qui gère la carte lit les propositions en attente (clé demandée)
   DELETE /p/<id>   la proposition est traitée, elle est effacée d'ici (clé demandée)
   GET    /         état du service */
const TAILLE_MAX = 64000;      // une proposition, tracés compris
const EN_ATTENTE_MAX = 500;    // au-delà, la boîte est pleine
const PAR_HEURE = 10;          // envois par connexion
const PAR_JOUR = 30;
const TOTAL_JOUR = 300;        // tous pilotes confondus
const HEURE = 3600e3, JOUR = 24 * HEURE;

let prete = false;
async function preparer(db) {
  if (prete) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS prop (id TEXT PRIMARY KEY, code TEXT NOT NULL, t INTEGER NOT NULL)'),
    db.prepare('CREATE TABLE IF NOT EXISTS traite (id TEXT PRIMARY KEY, t INTEGER NOT NULL)'),
    db.prepare('CREATE TABLE IF NOT EXISTS envoi (h TEXT NOT NULL, t INTEGER NOT NULL)'),
    db.prepare('CREATE INDEX IF NOT EXISTS envoi_t ON envoi (t)'),
  ]);
  prete = true;
}
const enc = new TextEncoder();
const sha = async t => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(t)));
const cleOk = env => typeof env.CLE_RECEPTION === 'string' && env.CLE_RECEPTION.length >= 24;
async function autorise(req, env) {
  const m = (req.headers.get('authorization') || '').match(/^Bearer (.+)$/);
  if (!m) return false;
  const [a, b] = await Promise.all([sha(m[1].trim()), sha(env.CLE_RECEPTION.trim())]);
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}
// l'adresse IP n'est jamais gardée : seulement une empreinte qui change chaque jour, effacée au bout de 24 h
async function empreinte(req, env, now) {
  const h = await sha([req.headers.get('cf-connecting-ip') || '?', env.CLE_RECEPTION, Math.floor(now / JOUR)].join('|'));
  return [...h.slice(0, 12)].map(x => x.toString(16).padStart(2, '0')).join('');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), origine = req.headers.get('origin') || '';
    const permises = String(env.ORIGINES || 'https://speedflymap.fr').split(',').map(x => x.trim());
    const cors = permises.includes(origine) ? { 'access-control-allow-origin': origine, 'vary': 'origin' } : { 'vary': 'origin' };
    const rep = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...cors } });
    try {
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'access-control-allow-methods': 'GET, POST, DELETE', 'access-control-allow-headers': 'authorization, content-type', 'access-control-max-age': '86400' } });
      if (url.pathname === '/' && req.method === 'GET') {
        await preparer(env.DB);
        return rep({ ok: true, service: 'Boîte de réception Speedfly map', cle: cleOk(env) });
      }
      if (!cleOk(env)) return rep({ ok: false, err: 'cle-absente' }, 503);
      const db = env.DB; await preparer(db);

      if (url.pathname === '/p' && req.method === 'POST') {
        if (!permises.includes(origine)) return rep({ ok: false, err: 'origine' }, 403);
        if (+(req.headers.get('content-length') || 0) > TAILLE_MAX + 400) return rep({ ok: false, err: 'taille' }, 413);
        const txt = await req.text();
        if (txt.length > TAILLE_MAX + 400) return rep({ ok: false, err: 'taille' }, 413);
        let o; try { o = JSON.parse(txt); } catch (e) { return rep({ ok: false, err: 'format' }, 400); }
        if (!o || typeof o.id !== 'string' || typeof o.code !== 'string' || !/^[\w-]{6,40}$/.test(o.id) || !/^[zj]\.[\w-]{10,}$/.test(o.code)) return rep({ ok: false, err: 'format' }, 400);
        if (o.code.length > TAILLE_MAX) return rep({ ok: false, err: 'taille' }, 413);
        const now = Date.now(), h = await empreinte(req, env, now);
        const [deja, moiH, moiJ, tous, attente] = (await db.batch([
          db.prepare('SELECT (SELECT COUNT(*) FROM prop WHERE id = ?1) + (SELECT COUNT(*) FROM traite WHERE id = ?1) AS n').bind(o.id),
          db.prepare('SELECT COUNT(*) AS n FROM envoi WHERE h = ? AND t > ?').bind(h, now - HEURE),
          db.prepare('SELECT COUNT(*) AS n FROM envoi WHERE h = ? AND t > ?').bind(h, now - JOUR),
          db.prepare('SELECT COUNT(*) AS n FROM envoi WHERE t > ?').bind(now - JOUR),
          db.prepare('SELECT COUNT(*) AS n FROM prop'),
        ])).map(r => r.results[0].n);
        if (deja) return rep({ ok: true, deja: true });          // renvoi après une coupure : rien en double
        if (moiH >= PAR_HEURE || moiJ >= PAR_JOUR || tous >= TOTAL_JOUR) return rep({ ok: false, err: 'trop' }, 429);
        if (attente >= EN_ATTENTE_MAX) return rep({ ok: false, err: 'pleine' }, 503);
        await db.batch([
          db.prepare('INSERT OR IGNORE INTO prop (id, code, t) VALUES (?, ?, ?)').bind(o.id, o.code, now),
          db.prepare('INSERT INTO envoi (h, t) VALUES (?, ?)').bind(h, now),
          db.prepare('DELETE FROM envoi WHERE t < ?').bind(now - JOUR),
          db.prepare('DELETE FROM traite WHERE t < ?').bind(now - 90 * JOUR),
        ]);
        return rep({ ok: true });
      }

      const lire = url.pathname === '/p' && req.method === 'GET', eff = url.pathname.match(/^\/p\/([\w-]{6,40})$/);
      if (lire || (eff && req.method === 'DELETE')) {
        if (!await autorise(req, env)) return rep({ ok: false, err: 'cle' }, 401);
        if (lire) {
          const [l, n] = await db.batch([db.prepare('SELECT id, code, t FROM prop ORDER BY t LIMIT 100'), db.prepare('SELECT COUNT(*) AS n FROM prop')]);
          return rep({ ok: true, total: n.results[0].n, props: l.results });
        }
        await db.batch([db.prepare('INSERT OR REPLACE INTO traite (id, t) VALUES (?, ?)').bind(eff[1], Date.now()), db.prepare('DELETE FROM prop WHERE id = ?').bind(eff[1])]);
        return rep({ ok: true });
      }
      return rep({ ok: false, err: 'inconnu' }, 404);
    } catch (e) {
      console.error(e && e.message);
      return rep({ ok: false, err: 'panne' }, 500);
    }
  },
};
