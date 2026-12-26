// Pruebas de datos, filtros, enlaces y recomendaciones. Uso: node herramientas/pruebas.js
const fs=require('fs'),path=require('path'),assert=require('assert');
const raiz=process.argv[2]||path.join(__dirname,'..');
const src=['gse.js','datos.js','peliculas.js','filtros.js'].map(f=>fs.readFileSync(path.join(raiz,f),'utf8')).join('\n');
const J=new Function(src+';return{P,PELI,TEMAS,FICHAS,SINOPSIS,FILTRO0,fichaDe,validaPersonaje,pasaPeli,pasaPersona,aEnlace,deEnlace,recomienda,slug,gseDe,G7,duracion}')();
const {P,FICHAS,FILTRO0:F0}=J,L=Object.values(FICHAS),gente=t=>P.filter(p=>p.p==t),nada=new Set();
const pelis=(F,g=nada)=>L.filter(f=>J.pasaPeli(f,{...F0,...F},gente,g)),personas=(F,g=nada)=>P.filter(p=>J.pasaPersona(p,FICHAS[p.p],{...F0,...F},g));
const T={
'cada película tiene ficha completa'(){const t=new Set(P.map(p=>p.p));assert.equal(L.length,t.size);assert.equal(new Set(L.map(f=>f.id)).size,L.length);for(const f of L){assert(f.anio&&f.min&&f.sinopsis&&f.generos.length&&f.tema!='Otras',f.titulo);assert(f.sinopsis.length<=125,f.titulo+' sinopsis larga')}},
'los enlaces de personajes no chocan'(){const s=P.map(p=>J.slug(p.n));assert.equal(new Set(s).size,s.length);assert(!s.some(z=>/^(peli|tema|epoca|catalogo)-/.test(z)||z=='elenco-completo'))},
'sin filtros aparece todo'(){assert.equal(pelis({}).length,L.length);assert.equal(personas({}).length,P.length)},
'buscar ignora tildes y mayúsculas'(){assert.deepEqual(pelis({q:'PARASITOS'}).map(f=>f.titulo),['Parásitos']);assert(pelis({q:'hagrid'}).some(f=>f.id.startsWith('harry')));assert.equal(pelis({q:'zzz'}).length,0)},
'los filtros se combinan'(){const r=pelis({oscar:'2',epoca:'1990'});assert(r.length>3&&r.every(f=>f.mejor&&f.anio>=1990&&f.anio<2000));assert(personas({grupo:'AB',genero:'Animación'}).every(p=>J.gseDe(p)=='AB'&&FICHAS[p.p].generos.includes('Animación')))},
'guardados separa películas y personajes'(){const g=new Set(['f:rocky','p:rocky-balboa']);assert.equal(pelis({guardado:'1'},g).length,1);assert.equal(personas({guardado:'1'},g).length,1);assert.equal(personas({guardado:'1'},nada).length,0)},
'el enlace guarda y recupera los filtros'(){const op={tema:J.TEMAS,genero:['Ciencia ficción'],epoca:['1990'],oscar:['1','2'],grupo:J.G7,guardado:['1']},F={...F0,q:'el gran',tema:'Amor y desamor',genero:'Ciencia ficción',epoca:'1990',oscar:'2',grupo:'C1b'};const h=J.aEnlace(F,'gente');assert(/^[a-z0-9-]+$/.test(h),h);assert.deepEqual(J.deEnlace(h,op),{F,quien:'gente'});assert.equal(J.deEnlace('peli-rocky',op),null);assert.deepEqual(J.deEnlace('catalogo--tema-inventado--x-1',op).F,F0)},
'cada recomendación trae motivo y no se repite'(){for(const f of L){const r=J.recomienda(f,L,gente);assert.equal(r.length,3,f.titulo);assert(r.every(z=>z.m.length&&z.f.id!=f.id));assert.equal(new Set(r.map(z=>z.f.id)).size,3)}},
'los datos malos no botan la página'(){assert.equal(J.validaPersonaje({n:'X'}),null);const p=J.validaPersonaje({n:'X',p:'Y',e:99,m:null,l:['no-existe']});assert.equal(p.e,4);assert.deepEqual(p.m,[5,5,5,5,5]);assert.deepEqual(p.l,[]);const f=J.fichaDe('Película nueva',p);assert.equal(f.sinopsis,null);assert.equal(J.duracion(null),null);assert.equal(J.duracion(60),'aprox. 1 h')}
};
let mal=0;for(const k in T){try{T[k]();console.log('bien  '+k)}catch(e){mal++;console.error('FALLA '+k+'\n      '+e.message)}}
console.log(mal?`\n${mal} pruebas fallaron`:`\n${Object.keys(T).length} pruebas pasaron`);process.exit(mal?1:0);
