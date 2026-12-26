"""Genera geo.js (mapa simplificado de 34 comunas). Solo hace falta si cambian los límites.

Antes, descargar 13.geojson en esta carpeta desde:
https://raw.githubusercontent.com/caracena/chile-geojson/master/13.geojson
Uso: python herramientas/generar_geo.py   (no necesita librerías extra)
"""
import json,math
from pathlib import Path
AQUI=Path(__file__).parent
d=json.load(open(AQUI/'13.geojson',encoding='utf-8'))
L0,L1,T0,T1=-70.87,-70.435,-33.295,-33.67
k=math.cos(math.radians(33.48)); S=640/((L1-L0)*k); H=round((T0-T1)*S)
P=lambda c:((c[0]-L0)*k*S,(T0-c[1])*S)
ov={'Lo Barnechea':(-70.52,-33.345),'Maipú':(-70.765,-33.515),'Pudahuel':(-70.775,-33.44),'San Bernardo':(-70.70,-33.60),'Las Condes':(-70.545,-33.41),'Peñalolén':(-70.54,-33.487),'Puente Alto':(-70.58,-33.61),'La Florida':(-70.58,-33.54)}
core="Vitacura|Las Condes|Lo Barnechea|La Reina|Providencia|Ñuñoa|San Miguel|Macul|La Florida|Peñalolén|Huechuraba|Santiago|La Cisterna|Maipú|Independencia|Estación Central|Quilicura|Cerrillos|Puente Alto|San Bernardo|San Joaquín|Quinta Normal|Recoleta|Pudahuel|El Bosque|Conchalí|Pedro Aguirre Cerda|Lo Prado|La Granja|San Ramón|Renca|Lo Espejo|Cerro Navia|La Pintana".split('|')
G={};bg=[]
for f in d['features']:
    n=f['properties']['Comuna'];g=f['geometry'];ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    path='';big=max(ps,key=lambda p:len(p[0]))
    for p in ps:
        r=[P(c) for c in p[0]];o=[]
        for x,y in r:
            x=min(max(x,-60),700);y=min(max(y,-60),H+60)
            q=(round(x,1),round(y,1))
            if not o or abs(q[0]-o[-1][0])+abs(q[1]-o[-1][1])>1.3:o.append(q)
        if len(o)>3: path+='M'+'L'.join(f'{x:g} {y:g}' for x,y in o)+'Z'
    if n in core:
        r=big[0];A=cx=cy=0
        for a,b in zip(r,r[1:]+r[:1]):
            z=a[0]*b[1]-b[0]*a[1];A+=z;cx+=(a[0]+b[0])*z;cy+=(a[1]+b[1])*z
        c=ov.get(n) or (cx/3/A,cy/3/A)
        x,y=P(c);G[n]={'d':path,'x':round(x),'y':round(y)}
    elif path: bg.append(path)
km=1/(S/111.32)
assert len(G)==34,set(core)-set(G)
open(AQUI.parent/'geo.js','w',encoding='utf-8',newline='\n').write('// Límites comunales simplificados (EPSG:4326 proyectado a píxeles). km = kilómetros por píxel\nconst GEO='+json.dumps({'w':640,'h':H,'km':round(km,5),'fondo':bg,'comunas':G},ensure_ascii=False).replace('}, "','},\n"')+';\n')
print(H,km)
