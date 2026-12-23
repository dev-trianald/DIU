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

### Back desplegado (AWS Elastic Beanstalk)

- Aplicación: `Tutoriales` · Entorno: `Tutoriales-env-1` (us-east-1)
- Endpoint HTTP de EB: <http://Tutoriales-env-1.eba-bhsxjmkj.us-east-1.elasticbeanstalk.com>
- Endpoint HTTPS para el front: <https://54.156.63.19.sslip.io>
- API: <https://54.156.63.19.sslip.io/api/v1/tutorials>
- Búsqueda por título: <https://54.156.63.19.sslip.io/api/v1/tutorials/title/{title}>

El front se compila con `REACT_APP_API_URL` apuntando a la API HTTPS. Se puede
sobrescribir sin tocar el código creando la variable de repositorio
`TUTORIALES_API_URL` en GitHub (`Settings → Secrets and variables → Actions →
Variables`).

El entorno de AWS Academy no permite asociar un certificado propio al entorno,
por lo que el HTTPS se resuelve en la instancia EC2 con nginx + Let's Encrypt
sobre el dominio `54.156.63.19.sslip.io` (que resuelve a la IP pública de la
instancia) y proxy inverso al back en el puerto 80. El grupo de seguridad tiene
abierto el puerto 443. Si la instancia cambia de IP pública, hay que emitir un
certificado nuevo para la nueva IP y actualizar `TUTORIALES_API_URL` y el valor
por defecto de `.github/workflows/deploy.yml`.
