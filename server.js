const http = require('http');

const PORT = process.env.PORT || 3000;

const html = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><title>Hola Mundo</title></head>
<body style="font-family:sans-serif;text-align:center;margin-top:20vh">
  <h1>¡Hola Mundo!</h1>
  <p>App Node.js corriendo dentro de un contenedor Docker.</p>
</body>
</html>`;

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}).listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`));
