// Read-only, loopback-only preview for the bundled portfolio. No files are served directly.
import {createServer} from 'node:http';
import {readFileSync,readdirSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import worker from './source/dist/server/index.js';

const db = new DatabaseSync(':memory:');
const migrations = new URL('./source/drizzle/', import.meta.url);
for (const name of readdirSync(migrations).filter(name => name.endsWith('.sql')).sort()) {
  db.exec(readFileSync(new URL(name, migrations), 'utf8'));
}
const DB = {
  prepare(sql) {
    const s = db.prepare(sql);
    function bind(...args) {
      return {bind, first: () => s.get(...args), all: () => ({results:s.all(...args)})};
    }
    return bind();
  }
};
const port = Number(process.argv[2] || 4173);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw Error('Choose a port from 1024 to 65535.');
const origin = 'http://127.0.0.1:' + port;
const server = createServer(async (req,res) => {
  const reply = (status, message) => {
    res.writeHead(status, {'Content-Type':'application/json','Cache-Control':'no-store'});
    res.end(JSON.stringify({message}));
  };
  try {
    if (req.headers.host !== '127.0.0.1:'+port || !req.url.startsWith('/') || req.url.startsWith('//')) return reply(400,'Open '+origin);
    if (!['GET','HEAD'].includes(req.method)) return reply(405,'This preview is read-only. Use the live portfolio to send a message.');
    const url = new URL(origin + req.url);
    if (/^\/sign(in|out)-with-chatgpt/.test(url.pathname)) return reply(403,'Owner sign-in is available only on the hosted portfolio.');
    const response = await worker.fetch(new Request(url, {method:req.method}), {DB}, {});
    const bytes = Buffer.from(await response.arrayBuffer());
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch (error) {
    console.error(error.message);
    reply(500,'Preview could not load this page.');
  }
});
server.once('error',err => {
  console.error(err.code === 'EADDRINUSE' ? 'Port in use. Try node preview.mjs 4174' : err.message);
  process.exitCode=1;
});
server.listen(port,'127.0.0.1',()=>console.log('Open '+origin+'/ in a browser. Press Ctrl+C to stop.'));
