# Vecinos de película

Si los personajes del cine vivieran en Santiago, ¿en qué comuna caerían?

Página interactiva que toma personajes de 100 películas, infiere su grupo socioeconómico (GSE) a partir de la trama y los ubica en las 34 comunas del Gran Santiago, con su casa, sus panoramas y sus picadas. La idea es acercar las ciencias sociodemográficas y territoriales a la gente, con humor y sin tecnicismos.

## Verla

Abre `index.html` con doble clic. No hay que instalar nada. Las tipografías se cargan de Google Fonts; sin internet usa las del computador.

Cómo publicarla: [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md).

## Cómo calcula

1. **GSE.** Matriz del modelo AIM 2023: educación y ocupación del principal sostenedor, más ingreso del hogar según cuántos viven en él.
2. **Comuna.** GSE estimado para 2024 por comuna y zona censal. El calce es 35% según cuánto pesa ese grupo en la comuna y 65% según cinco «mañas»: vida de barrio, carrete y cultura, verde y cerro, todo a la mano, casa con patio.
3. **Casi empates.** Si hay comunas a 5 puntos o menos de la mejor, el personaje va a la que tiene menos vecinos de película. Así aparecen las 34.
4. **Sector.** Dentro de la comuna, el pin cae en una zona censal donde su grupo pesa harto. Nunca en una manzana ni en una casa.

## Archivos

| Archivo | Qué tiene |
|---|---|
| `index.html` | Estructura, textos y estilos |
| `datos.js` | Personajes, comunas, lugares, temáticas, premios, matriz GSE y motor de cálculo |
| `peliculas.js` | Duración, géneros y sinopsis; esquema de película y revisión de datos |
| `filtros.js` | Filtros, enlaces y recomendaciones, sin nada de pantalla |
| `dibujos.js` | Casas y afiches, todos propios |
| `app.js` | Mapas, fichas, catálogo, guardados y buscador |
| `gse.js` | GSE por comuna y por 1.640 zonas censales, 2024 (CC BY-SA 4.0) |
| `geo.js` | Límites comunales simplificados |
| `herramientas/revisar.js` | Revisa que los datos estén completos |
| `herramientas/pruebas.js` | Prueba filtros, enlaces, recomendaciones y datos malos |
| `herramientas/prueba_navegador.py` | Opcional: recorre la página en escritorio y celular |
| `docs/PRUEBA_CON_USUARIOS.md` | Pauta para probarla con 5 personas |
| `herramientas/generar_geo.py` | Vuelve a generar `geo.js` |
| `herramientas/generar_gse.py` | Vuelve a generar `gse.js` desde el proyecto de origen |

## Agregar un personaje

En `datos.js`, suma una línea a la lista `P`:

```js
{n:'Nombre',p:'Película',a:1999,g:'Drama',e:2,o:1,t:3,h:4,k:0,m:[8,3,4,5,7],c:'pareada',
 w:['Pista 1','Pista 2','Pista 3'],casa:'Cómo sería su casa.',f:['Panorama 1','Panorama 2','Panorama 3'],l:['parron','jaime']},
```

| Campo | Significado |
|---|---|
| `e` | Estudios, 0 a 4 (lista `EDU`) |
| `o` | Ocupación, 0 a 5 (lista `OCU`) |
| `t` | Ingreso, 0 a 6 (lista `TRAMO`) |
| `h` | Personas en el hogar |
| `k` | 1 si hay menores: solo lugares para comer, sin bares |
| `m` | Mañas de 0 a 10: barrio, carrete, verde, cercanía, patio |
| `c` | Casa: `torre`, `clasico`, `cite`, `pareada`, `block`, `chalet` o `mansion` |
| `l` | Lugares (claves de `LUG`) |

Si la película es nueva, agrégala también a `PELI` (en `datos.js`) con su temática, sus premios Oscar y un 1 si ganó mejor película, y a `SINOPSIS` (en `peliculas.js`) con duración, géneros y una sinopsis propia sin spoilers. Si falta algo, la página lo dice en vez de romperse.

Después corre:

```bash
node herramientas/revisar.js
node herramientas/pruebas.js
```

## Enlaces

Cada vista se puede compartir: `#peli-rocky`, `#rocky-balboa`, `#tema-amor-y-desamor`, `#epoca-1990` o un catálogo filtrado como `#catalogo--epoca-1990--oscar-2`.

## Privacidad

Sin cookies, cuentas ni medición de visitas. Los guardados viven en el navegador de cada persona y se borran desde el catálogo.

## Límites

- Los porcentajes de GSE son **estimaciones, no mediciones**: el Censo no pregunta ingresos. En las 27 comunas donde el autor pudo comprobar, el error medio en ABC1 es de 3,5 puntos. En una zona censal puede ser mayor.
- No sirven para asignar beneficios ni para excluir a nadie.
- Los datos de cada personaje se infieren de la trama. Las mañas, los pesos y la temática de cada película son criterio propio.
- Una comuna no define a nadie. En todas vive gente de todos los grupos.
- La duración de las películas es aproximada, redondeada a 5 minutos.
- Los lugares salen de guías y prensa: confirma que sigan abiertos.
- Buscar personajes fuera del elenco con Claude solo funciona en la versión alojada en claude.ai. Acá se pueden armar a mano.

## Fuentes

- [Matriz GSE AIM 2023, ANDA](https://anda.cl/wp-content/uploads/2024/09/Conociendo-y-Usando-GSE-AIM-2023_ANDA_2024.pdf)
- [Mapa socioeconómico abierto, de Neyem Cares](https://github.com/NeyemC/mapa-socioeconomico-abierto): GSE por comuna y zona censal, con Censo 2024 (INE), Casen 2024 (Ministerio de Desarrollo Social) y matriz GSE AIM 2023. Estas instituciones no respaldan los resultados.
- [Ingresos por grupo, Casen 2022](https://kobai.cl/empresas/glosario/nivel-socioeconomico/)
- [Límites comunales, caracena/chile-geojson](https://github.com/caracena/chile-geojson)
- [Películas ganadoras del Oscar, Wikipedia](https://en.wikipedia.org/wiki/List_of_Academy_Award%E2%80%93winning_films) (solo premios en competencia)

Proyecto sin relación con las películas ni con sus estudios. No usa fotos ni dibujos de los personajes.

## Licencias

`gse.js` es un derivado del Mapa socioeconómico abierto y se comparte con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios: solo 34 comunas y geometría simplificada. El resto del repositorio no tiene licencia de reutilización por ahora.
