const http = require('http');

const data = JSON.stringify({ name: 'Single Test', price: 3 });

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/foods',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

console.log('Sending single insert request');
const req = http.request(options, (res) => {
  console.log('Status:', res.statusCode);
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('Body:', body || '(empty)');
    process.exit(0);
  });
});

req.on('error', (err) => {
  console.error('Request error:', err.message);
  process.exit(1);
});

req.write(data);
req.end();