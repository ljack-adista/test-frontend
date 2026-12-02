// Zero-dependency mock backend for local UI testing.
// Run with: node mock-server.mjs   (listens on http://localhost:8000)
import { createServer } from 'node:http';

const PORT = 8000;

/** @type {Map<string, {code: string, name: string, dateCreated: string}>} */
const sessions = new Map();
/** @type {Map<string, Array<object>>} */
const sites = new Map();

let nextSiteId = 1;
let nextSessionNumber = 1;

function seed() {
  const demo = [
    { code: 'AHDJ1', name: 'Paris rollout' },
    { code: 'JDUU2', name: 'Lyon pilot' },
    { code: 'KOSL3', name: 'Nantes survey' },
  ];

  for (const { code, name } of demo) {
    sessions.set(code, { code, name, dateCreated: new Date().toISOString() });
    sites.set(code, []);
    nextSessionNumber++;
  }

  sites.get('AHDJ1').push(
    {
      id: nextSiteId++,
      name: 'Head office',
      address: { street_number: '12', street_name: 'rue de Rivoli', post_code: '75001', city: 'Paris' },
      coordinates: { latitude: '48.8566', longitude: '2.3522' },
    },
    {
      id: nextSiteId++,
      name: 'Warehouse',
      address: { street_number: '3', street_name: 'avenue du Port', post_code: '75019', city: 'Paris' },
      coordinates: { latitude: '48.8899', longitude: '2.3781' },
    },
  );
}

seed();

function paginate(items) {
  return { itemCount: items.length, totalItemCount: items.length, items };
}

function send(res, status, body) {
  const payload = body === undefined ? '' : JSON.stringify(body);

  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(payload);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://localhost:${PORT}`);
  const parts = pathname.split('/').filter(Boolean);
  const method = req.method;

  console.log(`${method} ${pathname}`);

  if (method === 'OPTIONS') return send(res, 204);

  // /sessions
  if (parts.length === 1 && parts[0] === 'sessions') {
    if (method === 'GET') return send(res, 200, paginate([...sessions.values()]));

    if (method === 'POST') {
      const body = await readJson(req);
      const code = `SESS-${String(nextSessionNumber++).padStart(3, '0')}`;
      const session = { code, name: body.name ?? 'Unnamed', dateCreated: new Date().toISOString() };

      sessions.set(code, session);
      sites.set(code, []);

      return send(res, 201, session);
    }
  }

  // /sessions/:code
  if (parts.length === 2 && parts[0] === 'sessions') {
    const code = parts[1];
    if (!sessions.has(code)) return send(res, 404, { detail: 'Session not found' });

    if (method === 'GET') return send(res, 200, sessions.get(code));

    if (method === 'DELETE') {
      sessions.delete(code);
      sites.delete(code);

      return send(res, 204);
    }
  }

  // /sessions/:code/sites
  if (parts.length === 3 && parts[0] === 'sessions' && parts[2] === 'sites') {
    const code = parts[1];
    if (!sessions.has(code)) return send(res, 404, { detail: 'Session not found' });

    if (method === 'GET') return send(res, 200, paginate(sites.get(code)));

    if (method === 'POST') {
      const body = await readJson(req);
      const site = { id: nextSiteId++, name: body.name, address: body.address, coordinates: body.coordinates };

      sites.get(code).push(site);

      return send(res, 201, site);
    }
  }

  // /sessions/:code/sites/:id
  if (parts.length === 4 && parts[0] === 'sessions' && parts[2] === 'sites') {
    const code = parts[1];
    const id = Number(parts[3]);
    if (!sessions.has(code)) return send(res, 404, { detail: 'Session not found' });

    if (method === 'DELETE') {
      sites.set(code, sites.get(code).filter((site) => site.id !== id));

      return send(res, 204);
    }
  }

  send(res, 404, { detail: 'Not found' });
});

server.listen(PORT, () => console.log(`mock api listening on http://localhost:${PORT}`));
