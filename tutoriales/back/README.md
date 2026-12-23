# Tutoriales - Back (Spring Boot + MongoDB)

Microservicio REST de tutoriales (Spring Boot 3.2.1, Java 21, MongoDB).

## Requisitos

- Java 21
- MongoDB en `localhost:27017` (o Docker / `docker-compose.yml`)

## Ejecución local

```bash
./mvnw spring-boot:run
# o
./mvnw -DskipTests package
java -jar target/Tutorials-0.0.1-SNAPSHOT.jar
```

La API queda en <http://localhost:8080/api/v1>.

Variables de entorno:

| Variable | Valor por defecto |
| --- | --- |
| `SERVER_PORT` | `8080` |
| `SPRING_DATA_MONGODB_URI` | `mongodb://localhost:27017/tutorialsservice_db` |

## Endpoints

| Método | URL | Descripción |
| --- | --- | --- |
| GET | `/api/v1/tutorials` | Lista todos los tutoriales |
| GET | `/api/v1/tutorials/{id}` | Obtiene un tutorial por id |
| GET | `/api/v1/tutorials/title/{title}` | Busca por título (contiene) |
| GET | `/api/v1/tutorials/published` | Lista los publicados |
| POST | `/api/v1/tutorials` | Crea un tutorial |
| PUT | `/api/v1/tutorials/{id}` | Actualiza un tutorial |
| DELETE | `/api/v1/tutorials/{id}` | Borra un tutorial |
| DELETE | `/api/v1/tutorials` | Borra todos los tutoriales |

Ejemplo de alta:

```bash
curl -X POST http://localhost:8080/api/v1/tutorials \
  -H "Content-Type: application/json" \
  -d '{"id":"666682","title":"PRUEBA","description":"name de prueba 3 ********","published":true}'
```

## CORS

`CorsConfig` permite peticiones desde cualquier origen (`allowedOriginPatterns("*")`),
así que el front puede consumir la API sin lanzar Chrome con `--disable-web-security`.

## Docker

```bash
docker build -t tutoriales-back .
docker run --rm -p 8080:8080 \
  -e SPRING_DATA_MONGODB_URI=mongodb://host.docker.internal:27017/tutorialsservice_db \
  tutoriales-back
```

Con MongoDB, desde la carpeta `tutoriales/`:

```bash
docker compose up --build
```

## Despliegue en AWS Elastic Beanstalk

El workflow `.github/workflows/deploy-back.yml` (lanzamiento manual) empaqueta
el proyecto y lo despliega en Elastic Beanstalk (plataforma Docker) usando los
secretos/variables del repositorio:

- Secretos: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`
- Variables: `AWS_REGION`, `EB_APPLICATION_NAME`, `EB_ENVIRONMENT_NAME`, `EB_S3_BUCKET`

La URL pública del entorno (o el túnel HTTPS) se configura en la variable
`TUTORIALES_API_URL` del repositorio para que el front la use al compilarse.
