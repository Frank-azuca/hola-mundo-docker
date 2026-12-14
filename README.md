# Hola Mundo con Docker y GitHub Actions

App web "Hola Mundo" en Node.js, empaquetada con Docker.

- Imagen en Docker Hub: https://hub.docker.com/r/20240041/hola-mundo-docker
- Cada `push` a `main` ejecuta `.github/workflows/ci-cd.yml`:
  1. Instala las dependencias (`npm ci`) y corre las pruebas unitarias (`npm test`). Si fallan, se detiene.
  2. Crea la imagen, la prueba y la sube a Docker Hub (`latest` y el SHA del commit).
  3. Despliega esa imagen a producción en Render mediante su API.

## Pruebas unitarias
```
npm test
```
Usan el runner que trae Node (`node:test`), sin dependencias: levantan el servidor en un puerto libre y
comprueban el código 200, el tipo de contenido y que la página diga «¡Hola Mundo!».

## Secretos del repositorio
| Nombre | Qué es |
|---|---|
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub |
| `DOCKERHUB_TOKEN` | Token de acceso de Docker Hub (Read & Write) |
| `RENDER_API_KEY` | API key de Render |
| `RENDER_SERVICE_ID` | ID del servicio web en Render (`srv-...`) |

## Correr localmente
```
docker run -p 8080:3000 20240041/hola-mundo-docker
```
