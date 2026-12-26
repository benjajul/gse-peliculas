"""Genera gse.js: GSE por comuna y zona censal (Censo y Casen 2024).

Fuente: https://github.com/NeyemC/mapa-socioeconomico-abierto (datos CC BY-SA 4.0).
Uso, dentro de un entorno virtual:
  pip install pmtiles mapbox-vector-tile shapely
  git clone --depth 1 https://github.com/NeyemC/mapa-socioeconomico-abierto
  python herramientas/generar_gse.py mapa-socioeconomico-abierto
"""
import gzip, json, math, sys
from pathlib import Path
from collections import defaultdict
import mapbox_vector_tile as mvt
import shapely
from pmtiles.reader import MmapSource, Reader
from shapely.geometry import shape, box
from shapely.ops import unary_union

D = Path(sys.argv[1]) / "sitio" / "datos" / "r13"
SALIDA = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(__file__).resolve().parent.parent / "gse.js"
COMUNAS = "Vitacura|Las Condes|Lo Barnechea|La Reina|Providencia|Ñuñoa|San Miguel|Macul|La Florida|Peñalolén|Huechuraba|Santiago|La Cisterna|Maipú|Independencia|Estación Central|Quilicura|Cerrillos|Puente Alto|San Bernardo|San Joaquín|Quinta Normal|Recoleta|Pudahuel|El Bosque|Conchalí|Pedro Aguirre Cerda|Lo Prado|La Granja|San Ramón|Renca|Lo Espejo|Cerro Navia|La Pintana".split("|")
G = ["AB", "C1a", "C1b", "C2", "C3", "D", "E"]
# misma proyección que geo.js
L0, L1, T0, T1 = -70.87, -70.435, -33.295, -33.67
K = math.cos(math.radians(33.48)); S = 640 / ((L1 - L0) * K); H = round((T0 - T1) * S)

com = {}
for f in json.loads((D / "comunas.geojson").read_text(encoding="utf-8"))["features"]:
    p = f["properties"]
    if p["comuna"] in COMUNAS:
        com[p["cut"]] = (p["comuna"], [p["gse_" + g] for g in G], int(p["hog"]))
assert len(com) == 34

Z, N = 11, 2 ** 11
tx = lambda lon: (lon + 180) / 360 * N
ty = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * N
piezas, datos = defaultdict(list), {}
with open(D / "zonas.pmtiles", "rb") as fh:
    r = Reader(MmapSource(fh))
    for x in range(int(tx(-70.95)), int(tx(-70.3)) + 1):
        for y in range(int(ty(-33.2)), int(ty(-33.75)) + 1):
            b = r.get(Z, x, y)
            if not b:
                continue
            capa = mvt.decode(gzip.decompress(b), default_options={"y_coord_down": True})["zonas"]
            E = capa["extent"]
            def proy(c, x=x, y=y):
                lon = (x + c[:, 0] / E) / N * 360 - 180
                lat = [math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + v / E) / N)))) for v in c[:, 1]]
                return [((a - L0) * K * S, (T0 - b) * S) for a, b in zip(lon, lat)]
            for f in capa["features"]:
                p = f["properties"]
                if p["cut"] not in com or p.get("t") != "zona":
                    continue
                g = shapely.make_valid(shape(f["geometry"])).intersection(box(0, 0, E, E))
                if g.is_empty:
                    continue
                piezas[p["id"]].append(shapely.transform(g, proy))
                datos[p["id"]] = p
ids = sorted(piezas)
geo = [shapely.make_valid(shapely.set_precision(unary_union(piezas[i]).buffer(.02), .05)) for i in ids]
geo = [g.simplify(.45) for g in geo]
zonas, cuts, sin = [], sorted(com), 0
for i, g in zip(ids, geo):
    p = datos[i]
    v = p.get("g")
    if not v:
        sin += 1
        continue
    pm = [int(a) for a in v.split(",")[:7]][::-1]  # AB..E, por mil
    if g.disjoint(box(0, 0, 640, H)):
        continue
    d = ""
    for q in shapely.get_parts(g):
        if q.geom_type == "Polygon" and q.area > .3:
            pts = [(round(a, 1), round(b, 1)) for a, b in q.exterior.coords[:-1]]
            d += "M" + "L".join(f"{a:g} {b:g}" for a, b in pts) + "Z"
    c = g.representative_point()
    if d:
        zonas.append([COMUNAS.index(com[p["cut"]][0]), int(p["hog"]), pm, round(c.x), round(c.y), d])
t = "// GSE por comuna y zona censal del Gran Santiago. Estimaciones, no mediciones.\n// Fuente: NeyemC/mapa-socioeconomico-abierto, con Censo 2024 (INE), Casen 2024 (MDSF) y matriz GSE AIM 2023.\n// Licencia de estos datos: CC BY-SA 4.0. Cambios: solo 34 comunas, geometría simplificada. Generado por herramientas/generar_gse.py\n"
t += "const G7=" + json.dumps(G) + ";\n// % de hogares por grupo, en el orden de G7\nconst GSE24={\n" + ",\n".join(f"{json.dumps(com[c][0], ensure_ascii=False)}:{json.dumps(com[c][1])}" for c in cuts) + "};\n"
t += "const ZC=" + json.dumps(COMUNAS, ensure_ascii=False) + ";\n// [comuna (índice en ZC), hogares, por mil de cada grupo, x, y, contorno]\nconst ZONAS=[\n" + ",\n".join(json.dumps(z, separators=(",", ":")) for z in zonas) + "];\n"
SALIDA.write_text(t, encoding="utf-8", newline="\n")
print(len(zonas), "zonas;", sin, "sin estimación;", len(t) // 1024, "KB")
