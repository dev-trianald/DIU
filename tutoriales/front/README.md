# Tutoriales - Front (React)

Aplicación React (Create React App 3.4) que consume la API REST de tutoriales
(`/api/v1/tutorials` y `/api/v1/tutorials/title/{title}`).

## Requisitos

- Node.js 16.13.0 (también funciona con 12.22.9)
- npm 8.x

## Puesta en marcha

```bash
nvm use 16.13.0
npm ci
npm start
```

La aplicación se abre en <http://localhost:8081> (puerto definido en `.env`).

Por defecto la API se busca en `http://localhost:8080/api/v1`. Se puede cambiar
sin tocar el código con la variable `REACT_APP_API_URL`:

```bash
REACT_APP_API_URL=https://mi-backend.example.com/api/v1 npm start
```

## Compilación

```bash
npm run build
```

En GitHub Actions se compila con `PUBLIC_URL=/DIU/tutoriales` y
`REACT_APP_API_URL` tomado de la variable de repositorio `TUTORIALES_API_URL`.

## Despliegue

El despliegue lo realiza GitHub Actions (`.github/workflows/deploy.yml`) y
publica la compilación en GitHub Pages:

<https://dev-trianald.github.io/DIU/tutoriales/>

## Búsqueda por título

`src/services/tutorial.service.js` incluye:

```js
findByTitle(title) {
  return http.get(`/tutorials/title/${title}`);
}
```
