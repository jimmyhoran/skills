// Serve a local production build over HTTPS and HTTP/2, as most hosts and CDNs do, so Lighthouse's
// simulation charges the TLS handshake that plain local HTTP skips.
// Usage: node https-proxy.mjs <https port> <port of the local server>
// Then:  LH_CHROME_FLAGS=--ignore-certificate-errors bash lh.sh https://localhost:<https port>/
// Makes a throwaway self-signed certificate in .lh/tls with openssl. Never add it to a trust store.
import http2 from 'node:http2';
import http from 'node:http';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const [listen, target] = process.argv.slice(2).map(Number);
if (!listen || !target) {
  console.error('usage: node https-proxy.mjs <https port> <port of the local server>');
  process.exit(64);
}

const dir = '.lh/tls';
if (!fs.existsSync(`${dir}/cert.pem`)) {
  fs.mkdirSync(dir, { recursive: true });
  execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '30', '-subj', '/CN=localhost',
    '-addext', 'subjectAltName=DNS:localhost', '-keyout', `${dir}/key.pem`, '-out', `${dir}/cert.pem`], { stdio: 'ignore' });
}

// HTTP/2 forbids connection-level headers, and its pseudo-headers (:path, :authority) are not HTTP/1.1 headers.
const HOP = ['connection', 'keep-alive', 'proxy-connection', 'transfer-encoding', 'upgrade', 'te', 'http2-settings'];
const pass = (headers) => Object.fromEntries(Object.entries(headers).filter(([k]) => !k.startsWith(':') && !HOP.includes(k)));
const fail = (res, why) => {
  console.error(`proxy: ${why}`);
  if (!res.headersSent) {
    res.writeHead(502);
    res.end();
  } else {
    (res.stream ?? res).destroy();
  }
};

http2.createSecureServer({ key: fs.readFileSync(`${dir}/key.pem`), cert: fs.readFileSync(`${dir}/cert.pem`), allowHTTP1: true }, (req, res) => {
  const headers = { ...pass(req.headers), host: req.headers[':authority'] ?? req.headers.host, 'x-forwarded-proto': 'https' };
  const upstream = http.request({ host: 'localhost', port: target, path: req.url, method: req.method, headers }, (r) => {
    try {
      res.writeHead(r.statusCode, pass(r.headers));
    } catch (error) {
      r.resume();
      return fail(res, `bad response headers for ${req.url}: ${error.message}`);
    }
    r.on('error', (error) => fail(res, `upstream broke off ${req.url}: ${error.message}`));
    r.pipe(res);
  });
  upstream.on('error', (error) => fail(res, `upstream request ${req.url}: ${error.message}`));
  req.pipe(upstream);
}).listen(listen, '127.0.0.1', () => console.log(`https://localhost:${listen} -> http://localhost:${target}`));
