module.exports = async (req, res) => {
    const https = require('https');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const type = req.query.type || req.query.action || '';
    if (!type) { res.status(400).json({error:'missing type'}); return; }
    https.get('https://adminperbasiup.infinityfree.io/_data/' + type + '.json', { timeout: 10000 }, (r) => {
      let d = '';
      r.on('data', c => d += c);
      r.on('end', () => res.status(200).send(d));
    }).on('error', () => res.status(200).json([]));
  };
