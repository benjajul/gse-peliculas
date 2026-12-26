// Revisa datos.js: que no falten campos y que aparezcan todas las comunas.
// Uso: node herramientas/revisar.js
const fs=require('fs'),path=require('path');
const src=['gse.js','datos.js'].map(f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8')).join('\n');
const {P,COM,LUG,M,PELI,gseDe,orden}=new Function(src+';return{P,COM,LUG,M,PELI,gseDe,orden}')();
const err=[],vistos=new Set(),n={};
for(const p of P){
  const e=t=>err.push(`${p.n}: ${t}`);
  if(vistos.has(p.n))e('nombre repetido');vistos.add(p.n);
  if(!M[''+p.e+p.o]||!(p.t>=0&&p.t<=6))e('estudios, ocupación o ingreso fuera de rango');
  if(p.m.length!==5||p.m.some(v=>v<0||v>10))e('las mañas deben ser 5 números de 0 a 10');
  if(p.w.length!==3||p.f.length!==3)e('faltan pistas o panoramas (van 3 y 3)');
  if(!PELI[p.p])e(`la película «${p.p}» no está en PELI`);
  for(const l of p.l){if(!LUG[l])e(`lugar desconocido: ${l}`);else if(p.k&&LUG[l][2]==='bar')e(`hay menores y ${l} es un bar`)}
  const c=orden(p)[0].n;n[c]=(n[c]||0)+1;
}
console.log(`${P.length} personajes, ${new Set(P.map(p=>p.p)).size} películas, ${Object.keys(n).length} de ${Object.keys(COM).length} comunas`);
console.log(Object.entries(n).sort((a,b)=>b[1]-a[1]).map(([c,k])=>`${c} ${k}`).join(' · '));
if(err.length){console.error('\nErrores:\n- '+err.join('\n- '));process.exit(1)}
console.log('Todo en orden.');
