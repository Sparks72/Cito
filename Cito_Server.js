// Cito – tiny local web server (no extra packages, only Node.js).
// Chrome is stricter with the microphone when a page is opened as a file. This serves the newest Cito_test_page*.html
// from this folder at http://localhost:3310 – on this computer only, nothing goes to the internet.
const http = require('http'), fs = require('fs'), path = require('path'), { exec } = require('child_process');
const PORT = 3310, DIR = __dirname, URL_ = 'http://localhost:' + PORT;

function newestPage() {
  const v = f => f.match(/\d+/g).map(Number), files = fs.readdirSync(DIR).filter(f => /^Cito_test_page_V\d+_\d+\.html$/i.test(f));
  files.sort((a, b) => { const x = v(a), y = v(b); return y[0] - x[0] || y[1] - x[1]; });
  return files[0] || (fs.existsSync(path.join(DIR, 'index.html')) ? 'index.html' : null);   // index.html: as downloaded from GitHub
}
const server = http.createServer((req, res) => {
  if (!/^(localhost|127\.0\.0\.1):3310$/.test(req.headers.host || '')) { res.writeHead(403); return res.end(); }
  if (req.url !== '/' && !req.url.startsWith('/?')) { res.writeHead(404); return res.end('Not found'); }
  const f = newestPage();
  if (!f) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('No Cito page in ' + DIR); }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  fs.createReadStream(path.join(DIR, f)).pipe(res);
});
const open = () => { if (process.platform === 'win32') exec('start "" "' + URL_ + '"'); };
server.on('error', e => {
  if (e.code === 'EADDRINUSE') { console.log('Cito is already running. Opening it in the browser.'); open(); setTimeout(() => process.exit(0), 1500); }
  else console.log('Server error: ' + e.message);
});
server.listen(PORT, '127.0.0.1', () => {
  console.log('Cito is running at ' + URL_); console.log('Page: ' + (newestPage() || '(no Cito page found in this folder)'));
  console.log('Keep this window open while you use Cito. Close it to stop.'); open();
});
