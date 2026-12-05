const http = require('http');
const { version } = require('../package.json');
const datos = require('./datos');

const PORT = process.env.PORT || 3000;

function enviarJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    return enviarJSON(res, 200, { mensaje: 'API AYD1 HT1', version, endpoint: '/api/info' });
  }
  if (req.method === 'GET' && req.url === '/api/info') {
    return enviarJSON(res, 200, { version, ...datos });
  }
  return enviarJSON(res, 404, { error: 'Ruta no encontrada' });
});

server.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
