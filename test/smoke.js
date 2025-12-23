const http = require('http');

const docs = [
  { name: 'Test Rice', price: 10 },
  { name: 'Test Beans', price: 5 }
];

const data = JSON.stringify(docs);

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/foods/bulk',
  method: 'POST',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

console.log('Sending request to', options);

const req = http.request(options, (res) => {
  console.log('Connected. Status code:', res.statusCode);
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('Response end. Raw body:', body || '(empty)');
    try { console.log('Parsed body:', JSON.parse(body)); } catch (e) { console.log('Parsed body: (not JSON)'); }
    process.exit(0);
  });
});

req.on('timeout', () => {
  console.error('Request timed out');
  req.abort();
});

req.on('error', (err) => {
  console.error('Request error:', err && err.message ? err.message : err);
  process.exit(1);
});

req.write(data);
req.end();
