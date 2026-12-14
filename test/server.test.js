const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { crearServidor } = require('../server');

let servidor;
let url;

before(async () => {
  servidor = crearServidor();
  await new Promise((resolve) => servidor.listen(0, resolve)); // puerto libre al azar
  url = `http://localhost:${servidor.address().port}/`;
});

after(() => servidor.close());

test('responde con código 200', async () => {
  const res = await fetch(url);
  assert.strictEqual(res.status, 200);
});

test('devuelve HTML en UTF-8', async () => {
  const res = await fetch(url);
  assert.match(res.headers.get('content-type'), /text\/html; charset=utf-8/);
});

test('la página dice ¡Hola Mundo!', async () => {
  const cuerpo = await (await fetch(url)).text();
  assert.ok(cuerpo.includes('¡Hola Mundo!'));
});
