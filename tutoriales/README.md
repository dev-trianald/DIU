# Tutoriales (React + Spring Boot + MongoDB)

Proyecto de tutoriales con:

- `front/`: React 16 (Create React App 3.4), compilado con Node.js 16.13.0.
- `back/`: Spring Boot 3.2.1 (Java 21) + MongoDB.
- `docker-compose.yml`: MongoDB (`bitnami/mongodb:latest`) + back.
- `entregables/`: zips con el código fuente del front y del back.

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
  Para apuntar al back público, define la variable de repositorio
  `TUTORIALES_API_URL` con la URL de la API terminada en `/api/v1`
  (por ejemplo `https://<túnel-o-eb>/api/v1`) y vuelve a ejecutar el workflow.
- **Back (AWS Elastic Beanstalk)**: `.github/workflows/deploy-back.yml`
  (lanzamiento manual). Requiere los secretos `AWS_ACCESS_KEY_ID` y
  `AWS_SECRET_ACCESS_KEY`, y las variables `AWS_REGION`,
  `EB_APPLICATION_NAME`, `EB_ENVIRONMENT_NAME` y `EB_S3_BUCKET`.
  El entorno de Elastic Beanstalk debe existir con la plataforma Docker.

La URL de AWS y el enlace final se pueden consultar en la consola de AWS
(EC2 > Instances o Elastic Beanstalk) y, si se usa el túnel `cloudflared`,
hay que crear la variable `TUTORIALES_API_URL` con esa URL HTTPS.
