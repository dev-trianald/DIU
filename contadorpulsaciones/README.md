# Contador de pulsaciones

Aplicación React con dos contadores independientes para comparar el estado en un componente funcional con `useState` y en un componente de clase con `this.state` y `this.setState`. Ambos permiten incrementar, decrementar sin bajar de cero y reiniciar.

## Desarrollo local

Requisitos: Node.js y npm.

Abre PowerShell en la raíz del repositorio (`DIU`) y entra en la carpeta de la aplicación:

```powershell
Set-Location .\contadorpulsaciones
```

Instala las dependencias y arranca la aplicación:

```bash
npm.cmd ci
npm.cmd start
```

La aplicación estará disponible en <http://localhost:3000>. Para validar los tests y generar la versión de producción:

```bash
npm.cmd test -- --watchAll=false
npm.cmd run build
```

## Publicar en GitHub Pages

El workflow [deploy.yml](../.github/workflows/deploy.yml) ejecuta las pruebas, construye la aplicación y publica `contadorpulsaciones/build` en GitHub Pages cada vez que se actualiza la rama `main`.

1. Sube el proyecto a GitHub, incluyendo la carpeta `.github/workflows` y el archivo `contadorpulsaciones/package.json`.

   Desde la raíz del repositorio:

   ```powershell
   git add .
   git commit -m "Add counter app and GitHub Pages deployment"
   git push origin main
   ```

2. En GitHub, abre **Settings → Pages** y elige **GitHub Actions** como *Build and deployment source*.

3. En **Actions**, espera a que termine el workflow **Deploy to GitHub Pages**. Después, la página estará en <https://dev-trianald.github.io/DIU/>.

Los siguientes `push` a `main` volverán a desplegar la aplicación automáticamente. Para probarlo en tu ordenador antes de subir cambios, ejecuta `npm.cmd ci`, `npm.cmd test -- --watchAll=false` y `npm.cmd run build` desde `contadorpulsaciones`.
