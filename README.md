# DIU

Índice publicado: <https://dev-trianald.github.io/DIU/>

## Proyectos

- [Calculadora](./calculadora/)
- [Contador de pulsaciones](./contadorpulsaciones/)
- [Tutoriales](./tutoriales/) - Front React (Node 16.13.0) + back Spring Boot + MongoDB.
  - App: <https://dev-trianald.github.io/DIU/tutoriales/>
  - Entregables: [`tutoriales/entregables/`](./tutoriales/entregables/)
    - `front-tutoriales.zip`: código fuente del front.
    - `back-tutoriales.zip`: código fuente del back.
  - [`docker-compose.yml`](./tutoriales/docker-compose.yml)

El despliegue del front se hace con GitHub Actions en GitHub Pages
(`.github/workflows/deploy.yml`). El back se despliega en AWS Elastic Beanstalk
con el workflow manual `.github/workflows/deploy-back.yml`.
