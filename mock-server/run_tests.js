const http = require('http');
const fs = require('fs');
const path = require('path');
const outDir = path.join(__dirname, '..', 'test', 'api-results');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

function post(reqPath, body, outFile, statusFile, cb) {
  const data = JSON.stringify(body);
  const options = {
    hostname: 'localhost',
    port: 4000,
    path: reqPath,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data)
    }
  };
  const req = http.request(options, (res) => {
    let chunks = [];
    res.on('data', (c) => chunks.push(c));
    res.on('end', () => {
      const body = Buffer.concat(chunks).toString();
      fs.writeFileSync(path.join(__dirname, outFile), body);
      fs.writeFileSync(path.join(__dirname, statusFile), String(res.statusCode));
      cb(null, res.statusCode, body);
    });
  });
  req.on('error', (e) => cb(e));
  req.write(data);
  req.end();
}

function put(reqPath, body, outFile, statusFile, cb) {
  const data = JSON.stringify(body);
  const options = {
    hostname: 'localhost',
    port: 4000,
    path: reqPath,
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data)
    }
  };
  const req = http.request(options, (res) => {
    let chunks = [];
    res.on('data', (c) => chunks.push(c));
    res.on('end', () => {
      const body = Buffer.concat(chunks).toString();
      fs.writeFileSync(path.join(__dirname, outFile), body);
      fs.writeFileSync(path.join(__dirname, statusFile), String(res.statusCode));
      cb(null, res.statusCode, body);
    });
  });
  req.on('error', (e) => cb(e));
  req.write(data);
  req.end();
}

post('/posts', { body: 'No title', userId: 1 }, '../test/api-results/mock_post_missing_title_response.json', '../test/api-results/mock_post_missing_title_status.txt', (err, code) => {
  if (err) return console.error('post error', err);
  console.log('post status', code);
  put('/posts/9999', { id: 9999, title: 'Update', body: 'Update body', userId: 1 }, '../test/api-results/mock_put_9999_response.json', '../test/api-results/mock_put_9999_status.txt', (err2, code2) => {
    if (err2) return console.error('put error', err2);
    console.log('put status', code2);
    process.exit(0);
  });
});
