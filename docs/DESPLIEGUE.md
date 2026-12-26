# Subir y publicar

## 1. Primera subida

Crea en GitHub el repositorio `gse-peliculas` **vacío**: sin README, sin .gitignore y sin licencia. Para usar GitHub Pages gratis tiene que ser público.

Abre una terminal en esta carpeta y ejecuta:

```bash
git init -b main
git add .
git commit -m "Vecinos de película: primera versión"
git remote add origin https://github.com/benjajul/gse-peliculas.git
git push -u origin main
```

La primera vez, Git abre una ventana del navegador para iniciar sesión.

## 2. Activar GitHub Pages

En el repositorio: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, carpeta `/ (root)` → Save**.

En uno o dos minutos queda en <https://benjajul.github.io/gse-peliculas/>.

## 3. Actualizar

```bash
node herramientas/version.js
git add .
git commit -m "Qué cambió"
git push
```

No te saltes `version.js`: sin eso, quien ya visitó la página puede quedar con archivos viejos mezclados con nuevos y ver «Algo falló al armar la página».

Pages se actualiza solo. Si no ves el cambio, recarga con Ctrl+F5.
