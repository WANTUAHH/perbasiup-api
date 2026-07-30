const http = require('http');
const https = require('https');

const DATA_SOURCE = 'http://adminperbasiup.infinityfree.io/_data';

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const url = new URL(req.url, 'http://localhost');
  const type = url.searchParams.get('type') || '';
  
  if (!type) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'missing type' }));
    return;
  }

  https.get(DATA_SOURCE + '/' + type + '.json', { timeout: 10000 }, (r) => {
    let data = '';
    r.on('data', chunk => data += chunk);
    r.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(data);
    });
  }).on('error', () => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end('[]');
  });
}).listen(process.env.PORT || 10000, () => {
  console.log('API running on port ' + (process.env.PORT || 10000));
});
