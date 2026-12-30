# Portadas de TMDB

La página muestra afiches propios. Si quieres las portadas reales, se piden a TMDB (The Movie Database).

**Antes de empezar:** TMDB permite usar gratis sus imágenes en proyectos no comerciales si se cita la fuente. Eso no entrega los derechos de los estudios. Si alguno pide bajar una, sácala el mismo día con `--quitar`.

## Pasos

1. Crea una cuenta en https://www.themoviedb.org y pide una clave en Ajustes, API. Lee sus condiciones y declara el proyecto como no comercial.
2. Descarga un logo SVG desde https://www.themoviedb.org/about/logos-attribution y guárdalo como `tmdb.svg`, junto a `index.html`.
3. En la carpeta del proyecto corre `node herramientas/portadas.js` y pega la clave cuando la pida. No se verá en pantalla ni quedará guardada.
4. Abre `index.html` y revisa que cada portada sea la correcta.
5. Sube los cambios con git.

## Después

| Quiero | Comando |
|---|---|
| Buscar solo las que faltan | `node herramientas/portadas.js` |
| Buscar todas de nuevo | `node herramientas/portadas.js --todas` |
| Quitar una | `node herramientas/portadas.js --quitar "Rocky"` |
| Volver a los afiches propios | `node herramientas/portadas.js --quitar` |

Si una sale equivocada o falta, busca el título en TMDB y agrega su tipo y número a `MANUAL`, al comienzo de `herramientas/portadas.js`.

La clave nunca va en el código ni en el repositorio, que es público. Si algún día cobras o pones publicidad, TMDB pide otra licencia.
