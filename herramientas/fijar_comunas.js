// Fija la comuna de los personajes nuevos para que nadie se mude cuando se agregue más gente.
// Uso: node herramientas/fijar_comunas.js          (solo los nuevos)
//      node herramientas/fijar_comunas.js --todos  (recalcula a todos: úsalo si cambias el modelo)
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),A=path.join(R,'datos.js'),lee=f=>fs.readFileSync(path.join(R,f),'utf8');
let s=lee('datos.js');const trozo=/\/\*FIJAS\*\/[\s\S]*?\/\*FIN\*\//;
if(process.argv.includes('--todos'))s=s.replace(trozo,'/*FIJAS*/const FIJAS={};/*FIN*/');
const{P,SEDE}=new Function(lee('gse.js')+s+';return{P,SEDE}')(),r={};P.forEach(p=>(r[SEDE.get(p)]??=[]).push(p.n));
s=s.replace(trozo,()=>'/*FIJAS*/const FIJAS='+JSON.stringify(r).replace(/\],"/g,'],\n"')+';/*FIN*/');fs.writeFileSync(A,s);
console.log(`${P.length} personajes con comuna fija en ${Object.keys(r).length} comunas.`);
