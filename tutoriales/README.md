# Tutoriales (React + Spring Boot + MongoDB)

Proyecto de tutoriales con:

- `front/`: React 16 (Create React App 3.4), compilado con Node.js 16.13.0.
- `back/`: Spring Boot 3.2.1 (Java 21) + MongoDB.
- `docker-compose.yml`: MongoDB (`bitnami/mongodb:latest`) + back.
- `entregables/`: zips con el código fuente del front y del back.

El front incluye listado, búsqueda por título, alta de tutoriales (`/add`),
edición (título, descripción y estado publicado) y borrado (`/tutorials/:id`).
Usa `BrowserRouter` con `basename=/DIU/tutoriales` y el `404.html` de la raíz
redirige las rutas profundas a `index.html` para que funcionen al recargar en
GitHub Pages.

## Arranque local

1. MongoDB + back (Docker):

```bash
docker compose up --build -d
```

Esto deja la API en <http://localhost:8080/api/v1/tutorials> y MongoDB en el
puerto `27017`. La base de datos usada es `tutorialsservice_db`.

Si no hay Docker, arranca MongoDB (`bitnami/mongodb:latest`, puerto 27017) y
lanza el back con `./mvnw spring-boot:run` desde `back/`.

2. Front:

```bash
cd front
nvm use 16.13.0
npm ci
npm start
```

El front queda en <http://localhost:8081> y por defecto consume
`http://localhost:8080/api/v1`.

## Endpoints de prueba

```bash
# Listar todos
curl http://localhost:8080/api/v1/tutorials

# Buscar por título
curl http://localhost:8080/api/v1/tutorials/title/PRUEBA

# Crear
curl -X POST http://localhost:8080/api/v1/tutorials \
  -H "Content-Type: application/json" \
  -d '{"id":"666682","title":"PRUEBA","description":"name de prueba 3 ********","published":true}'
```

## Despliegue

- **Front (GitHub Pages, vía GitHub Actions)**: `.github/workflows/deploy.yml`
  compila `tutoriales/front` con Node 16.13.0 y publica en
  <https://dev-trianald.github.io/DIU/tutoriales/>.
  La API pública por defecto es <https://54.156.63.19.sslip.io/api/v1>; se
  puede sobrescribir definiendo la variable de repositorio
  `TUTORIALES_API_URL` con otra URL de la API terminada en `/api/v1` y
  volviendo a ejecutar el workflow.
- **Back (AWS Elastic Beanstalk)**: `.github/workflows/deploy-back.yml`
  (lanzamiento manual). Requiere los secretos `AWS_ACCESS_KEY_ID` y
  `AWS_SECRET_ACCESS_KEY`, y las variables `AWS_REGION`,
  `EB_APPLICATION_NAME`, `EB_ENVIRONMENT_NAME` y `EB_S3_BUCKET`.
  El entorno de Elastic Beanstalk debe existir con la plataforma Docker.

Despliegue actual del back:

- Aplicación EB `Tutoriales`, entorno `Tutoriales-env-1` (us-east-1), versión
  `back-261223-132242` con el `docker-compose.yml` (MongoDB `mongo:7.0` + back
  Spring Boot empaquetado con su `Dockerfile`).
- URL HTTP de EB: <http://Tutoriales-env-1.eba-bhsxjmkj.us-east-1.elasticbeanstalk.com>
- URL HTTPS para el front: <https://54.156.63.19.sslip.io>
- La API responde en <https://54.156.63.19.sslip.io/api/v1/tutorials> y
  <https://54.156.63.19.sslip.io/api/v1/tutorials/title/{title}>.
- HTTPS: certificado de Let's Encrypt emitido con `certbot` para
  `54.156.63.19.sslip.io` (resuelve a la IP pública de la instancia EC2) y
  servido por nginx en el puerto 443, que hace proxy al back en el puerto 80.
  El grupo de seguridad de la instancia tiene abierto el puerto 443.
- El entorno aparece con salud `Yellow`/`Warning` porque el rol `LabRole` de
  AWS Academy no tiene permiso para consultar Auto Scaling; la aplicación sí
  está levantada y responde correctamente.
- Si la instancia cambia de IP pública, hay que emitir un certificado nuevo
  para la nueva IP (`<ip>.sslip.io`) y actualizar la variable
  `TUTORIALES_API_URL` (o el valor por defecto de `deploy.yml`).
