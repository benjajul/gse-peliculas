// ---------- Dibujos propios: casas y afiches. Nada imita afiches ni personajes reales ----------
const DIBUJOS=(()=>{
// ---- Dibujos de casas (genéricos, propios) ----
const R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const vent=(x,y,nx,ny,dx,dy,w,h,l=[])=>{let o='';for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)o+=R(x+i*dx,y+j*dy,w,h,l.includes(j*nx+i)?'#ffd75e':'#35506b');return o};
const arbol=(x,y,r)=>R(x-3,y,6,34,'#6b4630')+`<circle cx="${x}" cy="${y-6}" r="${r}" fill="#3f7d4a"/><path d="M${x} ${y-6-r}a${r} ${r} 0 0 1 0 ${2*r}z" fill="#2f6239"/>`;
const CASAS={
torre:()=>R(60,70,70,110,'#c98d6b')+vent(68,80,4,7,15,14,9,8,[5,11,18])+R(140,18,92,162,'#efe3cf')+R(204,18,28,162,'#d6c4a8')+vent(148,28,5,10,17,15,11,9,[3,12,21,34,41])+R(172,164,20,16,'#3b2a22')+arbol(270,148,18),
clasico:()=>R(70,52,180,128,'#e8b37a')+R(214,52,36,128,'#cf955b')+[0,1,2].map(j=>[0,1,2,3].map(i=>R(82+i*42,62+j*36,24,20,(i+j)%3?'#35506b':'#ffd75e')+R(78+i*42,80+j*36,32,6,'#8a3b2a')).join('')).join('')+R(64,46,192,8,'#8a3b2a')+R(148,164,24,16,'#3b2a22')+arbol(40,146,20)+arbol(284,146,20),
cite:()=>['#d9634a','#efc05a','#6fa3a8','#e9dcc3'].map((c,i)=>R(20+i*70,92,70,88,c)+R(20+i*70,84,70,9,'#fff4df')+R(30+i*70,108,16,34,i%2?'#ffd75e':'#35506b')+R(56+i*70,108,22,72,'#4b2d22')+R(66+i*70,108,1.5,72,'#2c1912')).join('')+R(300,60,3,120,'#333'),
pareada:()=>[0,1].map(i=>{const x=60+i*100;return R(x,102,100,78,i?'#f0d9a8':'#f2e7d3')+`<path d="M${x-6} 104L${x+50} 62L${x+106} 104z" fill="${i?'#8f3524':'#b04a33'}"/>`+R(x+14,114,26,20,i?'#35506b':'#ffd75e')+R(x+60,130,20,50,'#5b3423')+R(x+14,146,30,14,'#35506b')}).join('')+[...Array(24)].map((_,i)=>R(36+i*11,160,3,22,'#2d2a28')).join('')+R(34,164,258,3,'#2d2a28')+arbol(296,142,15),
block:()=>R(36,74,248,106,'#dccdb4')+R(140,74,40,106,'#b9a68a')+vent(48,84,4,4,22,24,13,13,[2,9])+vent(190,84,4,4,22,24,13,13,[4,15])+[0,1,2].map(j=>`<path d="M146 ${174-j*30}L174 ${150-j*30}" stroke="#6f5d47" stroke-width="5"/>`).join('')+R(190,157,80,1,'#444')+R(196,158,10,12,'#d9634a')+R(210,158,10,12,'#6fa3a8')+R(224,158,14,10,'#fff'),
chalet:()=>R(70,96,180,84,'#f5ead6')+`<path d="M54 100L112 50L172 100z" fill="#7d3a2a"/><path d="M150 100L160 74L262 74L272 100z" fill="#96472f"/>`+R(98,78,26,22,'#ffd75e')+R(84,116,34,28,'#35506b')+R(136,120,24,60,'#5b3423')+R(178,116,56,28,'#ffd75e')+R(204,116,3,28,'#7d3a2a')+arbol(36,136,28)+arbol(286,134,26),
mansion:()=>`<path d="M0 180L0 150Q160 110 320 146L320 180z" fill="#54875a"/>`+R(60,96,200,46,'#f7f1e6')+R(50,88,220,9,'#3b342e')+R(72,104,84,30,'#ffd75e')+[1,2,3].map(i=>R(72+i*21,104,2,30,'#3b342e')).join('')+R(176,106,30,36,'#5b3423')+R(110,56,110,32,'#e5dac8')+R(104,50,122,8,'#3b342e')+R(120,64,70,18,'#35506b')+R(84,156,110,14,'#4fb0c6')+arbol(286,112,24)+arbol(30,122,20)};
function casa(t){return `<svg viewBox="0 0 320 196" aria-hidden="true"><rect width="320" height="196" fill="#ffd9a0"/><circle cx="258" cy="40" r="20" fill="#fff3cf"/><path d="M0 92L38 52L66 74L108 30L150 70L186 44L232 82L268 58L320 90V196H0z" fill="#c98f86"/><path d="M108 30L126 48L112 52L98 44zM38 52L50 62L36 64z" fill="#fff"/><path d="M0 128L70 100L160 122L250 98L320 124V196H0z" fill="#a86d68"/>${(CASAS[t]||CASAS.pareada)()}<rect y="180" width="320" height="16" fill="#5a4a44"/></svg>`}


// ---- Afiches tipográficos: color y motivo según la temática ----
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,H=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const AF={
'Familia y vida diaria':['#3f5a4c',()=>H('M20 300V215L70 170L120 215V300z','#f2e7d3')+H('M100 300V235L145 195L190 235V300z','#dba24e')+R(55,235,26,30,'#3f5a4c')+R(133,250,24,50,'#3f5a4c')],
'Amor y desamor':['#8c3f38',()=>C(80,225,52,'#eab9a4')+C(125,225,52,'#dba24e','fill-opacity=".85"')],
'Crimen y mafia':['#40352f',()=>H('M100 150L175 300H25z','#dba24e')+C(100,150,12,'#fff')+R(92,240,16,60,'#171a19')+C(100,230,13,'#171a19')],
'Acción y héroes':['#8a4428',()=>[0,1,2,3,4].map(k=>H(`M${10+k*42} 300L${70+k*42} 160L${84+k*42} 160L${34+k*42} 300z`,k%2?'#dba24e':'#efdcb8')).join('')],
'Plata y desigualdad':['#4d4326',()=>[0,1,2,3].map(k=>R(18+k*43,275-k*32,36,25+k*32,k==3?'#dba24e':'#e2d6bd')).join('')+C(164,155,14,'#dba24e')],
'Trabajo y ambición':['#33475a',()=>R(20,200,40,100,'#9fb4c2')+R(66,165,48,135,'#fff')+R(120,215,34,85,'#9fb4c2')+R(160,185,28,115,'#dba24e')+[0,1,2,3,4].map(k=>R(76,178+k*22,28,9,'#33475a')).join('')],
'Crecer y encontrarse':['#dba24e',()=>C(100,225,48,'#a14b38')+H('M0 300V250Q100 205 200 250V300z','#171a19')+H('M90 300L98 232H104L122 300z','#dba24e')],
'Música y escenario':['#473848',()=>C(100,230,62,'#171a19')+C(100,230,44,'none','stroke="#85758a" stroke-width="2"')+C(100,230,20,'#dba24e')+C(100,230,4,'#171a19')],
'Deporte y superación':['#39513f',()=>[0,1,2].map(k=>R(0,190+k*32,200,7,'#fff')).join('')+R(24,170,14,130,'#a14b38')+R(162,170,14,130,'#dba24e')],
'Futuro y espacio':['#1f2f3a',()=>C(100,225,42,'#d98567')+`<ellipse cx="100" cy="225" rx="78" ry="16" fill="none" stroke="#efdcb8" stroke-width="6" transform="rotate(-16 100 225)"/>`+C(35,170,3,'#fff')+C(168,165,4,'#fff')+C(180,275,3,'#fff')],
'Magia y aventura':['#3b3f5c',()=>H('M0 300L60 195L105 260L145 180L200 300z','#8d93b8')+H('M145 180L163 218L146 212L130 211z','#fff')+H('M55 165L59 176L70 180L59 184L55 195L51 184L40 180L51 176z','#dba24e')],
'Miedo y mente':['#3a2022',()=>C(140,195,34,'#f2e7d3')+H('M0 300V268H200V300z','#161011')+R(56,185,10,90,'#161011')+H('M61 215L30 185M61 200L92 172M61 230L88 212','none','stroke="#161011" stroke-width="7"')],
'Otras':['#5a4a44',()=>R(40,190,120,80,'#dba24e')+H('M85 210L125 230L85 250z','#5a4a44')]};
// El título va como texto real encima del dibujo; así se lee, se busca y no salta al cargar.
// Si hay portada de TMDB va encima; si no carga, queda el afiche propio.
const conPortada=t=>typeof PORTADAS!='undefined'&&Object.hasOwn(PORTADAS,t)&&/^\/[\w.-]+$/.test(PORTADAS[t][2])&&PORTADAS[t],foto=t=>{const p=conPortada(t);return p?`<img src="https://image.tmdb.org/t/p/w342${p[2]}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">`:''};
function afiche(f){const[c,m]=AF[f.tema]||AF.Otras,oscuro=c!='#dba24e',e=String(f.titulo).replace(/[&<>"']/g,z=>'&#'+z.charCodeAt(0)+';');
 return `<span class="afiche${e.length>26?' largo':''}" style="background:${c};color:${oscuro?'#fff':'#171a19'}"><svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"${f.id.length%2?' style="transform:scaleX(-1)"':''}>${m()}</svg><span>${e}</span>${foto(f.titulo)}</span>`}
return{casa,CASAS,afiche,conPortada};
})();
