'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const LOG_DIR = path.join(ROOT, 'logs');
const LOG_FILE = path.join(LOG_DIR, 'playback-diagnostics.jsonl');
const PORT = Number(process.env.PORT || 8000);
const HOST = '127.0.0.1';
const apiHandler = require('./api/index.js');

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8', '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2'
};

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
}

function isLocalRequest(req) {
  const host = String(req.headers.host || '').split(':')[0].replace(/^\[|\]$/g, '').toLowerCase();
  const address = req.socket.remoteAddress || '';
  return ['localhost', '127.0.0.1', '::1'].includes(host) &&
    (address === '127.0.0.1' || address === '::1' || address === '::ffff:127.0.0.1');
}

function readEvents() {
  try {
    return fs.readFileSync(LOG_FILE, 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line));
  } catch (_) {
    return [];
  }
}

function diagnosticsSnapshot() {
  const events = readEvents();
  const sessions = new Map();
  for (const event of events) {
    const sessionId = event.sessionId || 'unknown-session';
    if (!sessions.has(sessionId)) sessions.set(sessionId, { sessionId, startedAt: event.timestamp, servers: new Map(), events: [] });
    const session = sessions.get(sessionId);
    session.events.push(event);
    const serverKey = String(event.serverId || event.serverName || 'unknown-server');
    if (!session.servers.has(serverKey)) {
      session.servers.set(serverKey, { serverId: event.serverId, serverName: event.serverName, providerUrl: event.providerUrl, events: [] });
    }
    const server = session.servers.get(serverKey);
    server.events.push(event);
    server.lastEvent = event;
    if (event.errorMessage) server.lastError = event.errorMessage;
  }
  return {
    generatedAt: new Date().toISOString(),
    totalEvents: events.length,
    sessions: Array.from(sessions.values()).reverse().map(session => ({
      ...session,
      servers: Array.from(session.servers.values()).map(server => ({
        ...server,
        stage: server.lastEvent?.eventType || 'No events',
        responseStatus: [...server.events].reverse().find(event => event.httpStatus != null)?.httpStatus ?? null,
        responseSize: [...server.events].reverse().find(event => event.responseSize != null)?.responseSize ?? null,
        manifestMediaUrls: server.events.flatMap(event => {
          const values = [];
          const collect = value => {
            if (typeof value === 'string') values.push(value);
            else if (Array.isArray(value)) value.forEach(collect);
            else if (value && typeof value === 'object') Object.values(value).forEach(collect);
          };
          collect(event.details || {});
          if (event.providerUrl) values.push(event.providerUrl);
          if (event.generatedProxyUrl) values.push(event.generatedProxyUrl);
          return values.filter(value => /^https?:\/\//i.test(value) && /(?:\.m3u8|\.mpd|\.mp4)(?:[?#]|$)/i.test(value));
        }).filter((url, index, all) => all.indexOf(url) === index)
      }))
    }))
  };
}

async function handleDiagnostics(req, res, pathname) {
  if (!isLocalRequest(req)) return sendJson(res, 403, { error: 'Local diagnostics are available only from localhost.' });

  if (pathname === '/api/diagnostics' && req.method === 'POST') {
    let raw = '';
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 256 * 1024) return sendJson(res, 413, { error: 'Diagnostic event is too large.' });
    }
    let event;
    try { event = JSON.parse(raw); } catch (_) { return sendJson(res, 400, { error: 'Invalid JSON event.' }); }
    if (!event || typeof event !== 'object' || !event.eventType) return sendJson(res, 400, { error: 'A structured eventType is required.' });
    const normalized = {
      timestamp: event.timestamp || new Date().toISOString(),
      sessionId: String(event.sessionId || 'unknown-session').slice(0, 120),
      serverId: String(event.serverId || 'unknown-server').slice(0, 120),
      serverName: String(event.serverName || 'Unknown server').slice(0, 120),
      providerUrl: typeof event.providerUrl === 'string' ? event.providerUrl.slice(0, 4096) : null,
      generatedProxyUrl: typeof event.generatedProxyUrl === 'string' ? event.generatedProxyUrl.slice(0, 4096) : null,
      eventType: String(event.eventType).slice(0, 120),
      httpStatus: Number.isFinite(event.httpStatus) ? event.httpStatus : null,
      responseSize: Number.isFinite(event.responseSize) ? event.responseSize : null,
      errorMessage: typeof event.errorMessage === 'string' ? event.errorMessage.slice(0, 2000) : null,
      timings: event.timings && typeof event.timings === 'object' ? event.timings : {},
      details: event.details && typeof event.details === 'object' ? event.details : {}
    };
    fs.mkdirSync(LOG_DIR, { recursive: true });
    fs.appendFileSync(LOG_FILE, `${JSON.stringify(normalized)}\n`, 'utf8');
    return sendJson(res, 201, { ok: true });
  }

  if (pathname === '/api/diagnostics/reset' && req.method === 'POST') {
    fs.mkdirSync(LOG_DIR, { recursive: true });
    fs.writeFileSync(LOG_FILE, '', 'utf8');
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === '/api/diagnostics/export' && req.method === 'GET') {
    const snapshot = diagnosticsSnapshot();
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': 'attachment; filename="movieshub-playback-diagnostics.json"',
      'Cache-Control': 'no-store'
    });
    return res.end(JSON.stringify(snapshot, null, 2));
  }

  if (pathname === '/api/diagnostics' && req.method === 'GET') return sendJson(res, 200, diagnosticsSnapshot());
  sendJson(res, 405, { error: 'Method not allowed.' });
}

function serveStatic(req, res, pathname) {
  const requested = pathname === '/' ? '/index.html' : pathname;
  let decoded;
  try { decoded = decodeURIComponent(requested); } catch (_) { res.writeHead(400); return res.end('Bad request'); }
  const filePath = path.resolve(ROOT, `.${decoded}`);
  if (filePath !== ROOT && !filePath.startsWith(`${ROOT}${path.sep}`)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/diagnostics') return serveStatic(req, res, '/diagnostics.html');
  if (url.pathname.startsWith('/api/diagnostics')) return handleDiagnostics(req, res, url.pathname);
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/stream/') || url.pathname.startsWith('/server/movieshub_api/')) {
    try { return await apiHandler(req, res); }
    catch (error) {
      console.error('[Local API error]', error);
      if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ error: 'Local API request failed.' }));
    }
  }
  serveStatic(req, res, url.pathname);
});

server.listen(PORT, HOST, () => {
  console.log(`MoviesHub local server: http://localhost:${PORT}`);
  console.log(`Playback diagnostics: http://localhost:${PORT}/diagnostics`);
  console.log(`Diagnostic log: ${LOG_FILE}`);
});
