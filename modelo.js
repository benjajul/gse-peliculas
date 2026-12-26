// ---------- Modelo: todo lo que se calcula a partir de los datos. Sin nada de pantalla ----------
const SECTORES={Centro:['Santiago'],Oriente:['Vitacura','Las Condes','Lo Barnechea','La Reina','Providencia','Ñuñoa'],Suroriente:['Macul','Peñalolén','La Florida','Puente Alto','San Joaquín','La Granja'],Sur:['San Miguel','La Cisterna','El Bosque','San Ramón','Lo Espejo','Pedro Aguirre Cerda','San Bernardo','La Pintana'],Poniente:['Maipú','Cerrillos','Estación Central','Quinta Normal','Lo Prado','Cerro Navia','Pudahuel'],Norte:['Renca','Quilicura','Huechuraba','Conchalí','Independencia','Recoleta']};
const sectorDe=c=>Object.keys(SECTORES).find(s=>SECTORES[s].includes(c));
const abc1=c=>c[0]+c[1]+c[2];
const comunaDe=p=>orden(p)[0].n;
const kmEntre=(a,b)=>Math.round(Math.hypot(GEO.comunas[a].x-GEO.comunas[b].x,GEO.comunas[a].y-GEO.comunas[b].y)*GEO.km);
const mezcla=l=>{const c=G7.map(()=>0);l.forEach(p=>c[G7.indexOf(gseDe(p))]++);return c};
const predominan=l=>{const c=mezcla(l),m=Math.max(...c);return m?G7.filter((g,i)=>c[i]==m):[]};

// ¿Qué tan firme es el resultado? Movemos un escalón cada dato que interpretamos y vemos si el grupo aguanta.
function solidez(p){
 const g=gseDe(p),v=[['e',4],['o',5],['t',6]].flatMap(([k,m])=>[-1,1].map(d=>({k,v:p[k]+d})).filter(z=>z.v>=0&&z.v<=m)),igual=v.filter(z=>gseDe({...p,[z.k]:z.v})==g).length,f=igual/v.length;
 return{igual,total:v.length,nivel:f>=.6?'Firme':f>=.35?'Media':'Delicada'};
}

// Simulador: qué cambió, qué mueve cada cosa y qué fue lo que provocó el resultado
const VARS=[['t','Ingreso del hogar','grupo'],['o','Ocupación','grupo'],['e','Estudios','grupo'],['h','Personas en el hogar','grupo'],...MANAS.map((m,i)=>['m'+i,m[0],'comuna'])];
const lee=(p,k)=>k[0]=='m'?p.m[+k[1]]:p[k],pone=(p,k,v)=>k[0]=='m'?{...p,m:p.m.map((z,i)=>i==+k[1]?v:z)}:{...p,[k]:v};
const comunaSim=(b,x)=>VARS.every(([k])=>lee(b,k)==lee(x,k))?comunaDe(b):ranking(x)[0].n;
// Con más o menos personas, la misma plata alcanza distinto: el tramo se recalcula con el ingreso total del hogar.
function tramoCon(p,h){const L=TOPE1.map(v=>v*Math.pow(p.h,.7)),i=p.t,total=i==0?L[0]*.7:i==6?L[5]*1.3:Math.sqrt(L[i-1]*L[i]),N=TOPE1.map(v=>v*Math.pow(h,.7));const k=N.findIndex(v=>total<v);return k<0?6:k}
function cambios(b,x){
 const l=VARS.filter(([k])=>lee(b,k)!=lee(x,k)),g0=gseDe(b),g1=gseDe(x),c0=comunaDe(b),c1=comunaSim(b,x);
 // Se devuelve una variable a la vez: si el resultado se deshace, esa era la responsable.
 const culpa=(f,r)=>l.filter(([k])=>f(pone(x,k,lee(b,k)))!=r).map(v=>v[1]);
 return{l,g0,g1,c0,c1,porGrupo:g0!=g1?culpa(gseDe,g1):[],porComuna:c0!=c1?culpa(z=>comunaSim(b,z),c1):[]};
}
const aEscenario=x=>[x.e,x.o,x.t,x.h,...x.m].join('-');
function deEscenario(t,b){const v=String(t).split('-').map(Number),m=[4,5,6,8,10,10,10,10,10];if(v.length!=9||v.some((z,i)=>!Number.isInteger(z)||z<(i==3?1:0)||z>m[i]))return null;return{...b,e:v[0],o:v[1],t:v[2],h:v[3],m:v.slice(4)}}

// Cara a cara: índice lúdico, con sus tres partes a la vista
function indice(km,manas,saltos){const c=Math.max(0,1-km/30),m=Math.max(0,1-manas/7),g=1-saltos/6;return{total:Math.round(100*(.4*c+.35*m+.25*g)),partes:[['Cercanía',c,40],['Mañas parecidas',m,35],['Grupo parecido',g,25]]}}
const lejos=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0)/a.length);
function duelo(a,b){const A=comunaDe(a),B=comunaDe(b),km=kmEntre(A,B),ga=gseDe(a),gb=gseDe(b);
 return{A,B,km,ga,gb,saltos:Math.abs(G7.indexOf(ga)-G7.indexOf(gb)),comunes:orden(a).slice(0,3).map(z=>z.n).filter(z=>orden(b).slice(0,3).some(q=>q.n==z)),lugares:a.l.filter(z=>b.l.includes(z)),ind:indice(km,lejos(a.m,b.m),Math.abs(G7.indexOf(ga)-G7.indexOf(gb)))}}
const comunasParecidas=c=>Object.keys(COM).filter(z=>z!=c).map(z=>({n:z,d:lejos(COM[c][0],COM[z][0])+lejos(COM[c][1],COM[z][1])*2})).sort((a,b)=>a.d-b.d).slice(0,3).map(z=>z.n);

// Un elenco cualquiera: una película, una comuna o el que arme la persona
function analiza(l){const c={};l.forEach(p=>(c[comunaDe(p)]??=[]).push(p));const com=Object.entries(c).sort((a,b)=>b[1].length-a[1].length),k=com.map(z=>z[0]);let far=[0];
 k.forEach((a,i)=>k.slice(i+1).forEach(b=>{const d=kmEntre(a,b);if(d>far[0])far=[d,a,b]}));const m=mezcla(l),n=l.length;
 return{n,mez:m,com,lejos:far,abc:n?Math.round(100*abc1(m)/n):0,grupos:m.filter(Boolean).length,distintos:n>1?Math.round(100*(1-m.reduce((s,v)=>s+v*(v-1),0)/(n*(n-1)))):0}}

// Colecciones: reglas, no listas a mano. Si entra gente nueva, se actualizan solas.
const COLECCIONES=[
{id:'arriba-del-todo',t:'Los de arriba',d:'Grupo AB: título, cargo y plata, las tres cosas a la vez.',f:p=>gseDe(p)=='AB'},
{id:'con-la-plata-no-basta',t:'Con la plata no basta',d:'Tienen el ingreso más alto y aun así no son AB: les falta un título o un cargo.',f:p=>p.t==6&&gseDe(p)!='AB'},
{id:'clase-media',t:'La clase media',d:'C2 y C3: los que llegan a fin de mes, con más o menos aire.',f:p=>['C2','C3'].includes(gseDe(p))},
{id:'titulo-sin-plata',t:'Con título y apretados',d:'Pasaron por la universidad y el bolsillo no se enteró.',f:p=>p.e==4&&p.t<=2},
{id:'lejos-del-centro',t:'Lejos del centro',d:'Viven a más de 12 km de la comuna de Santiago, hacia cualquier lado.',f:p=>kmEntre('Santiago',comunaDe(p))>12},
{id:'casa-llena',t:'Casa llena',d:'Hogares de cinco o más, donde la fila para el baño es parte de la trama.',f:p=>p.h>=5},
{id:'puro-barrio',t:'Puro barrio',d:'Saludan al del almacén por el nombre y saben a qué hora pasa la feria.',f:p=>p.m[0]>=9},
{id:'noctambulos',t:'Noctámbulos',d:'Para ellos la ciudad empieza cuando el resto se acuesta.',f:p=>p.m[1]>=9}
];
