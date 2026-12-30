// ---------- Filtros, enlaces y recomendaciones. Sin nada de pantalla: se prueba con herramientas/pruebas.js ----------
const FILTRO0={q:'',tema:'',genero:'',epoca:'',oscar:'',grupo:'',pais:'',reparto:'',comuna:'',sector:'',ocupacion:'',hogar:'',saga:'',tipo:'',guardado:''};
const activos=F=>Object.keys(FILTRO0).filter(k=>F[k]);

// fichas: películas; gente: título -> personajes; guardados: Set de 'f:id' (película) y 'p:id' (personaje)
function pasaPeli(f,F,gente,guardados){
 const l=gente(f.titulo),q=sinTildes(F.q).trim();
 return(!q||sinTildes(f.titulo).includes(q)||l.some(p=>sinTildes(p.n).includes(q)))
 &&(!F.tema||f.tema==F.tema)&&(!F.genero||f.generos.includes(F.genero))&&(!F.epoca||decada(f.anio)==+F.epoca)&&(!F.pais||f.pais==F.pais)
 &&(!F.oscar||(F.oscar=='1'?f.oscars>0:f.mejor))&&(!F.grupo||predominan(l).includes(F.grupo))
 &&(!F.saga||f.saga==F.saga)&&(!F.tipo||(F.tipo=='Series')==!!f.serie)&&(!F.reparto||(F.reparto=='5'?l.length>=5:l.length==+F.reparto))&&(!F.guardado||guardados.has('f:'+f.id));
}
const HOGARES=['Vive solo o sola','De a dos','Tres o cuatro','Cinco o más'],hogarDe=h=>HOGARES[h<=1?0:h==2?1:h<=4?2:3];
function pasaPersona(p,f,F,guardados){
 const q=sinTildes(F.q).trim(),c=orden(p)[0].n;
 return(!q||sinTildes(p.n+' '+p.p).includes(q))&&pasaPeli(f,{...F,q:'',grupo:'',guardado:'',reparto:''},()=>[],guardados)
 &&(!F.grupo||gseDe(p)==F.grupo)&&(!F.comuna||c==F.comuna)&&(!F.sector||sectorDe(c)==F.sector)&&(!F.ocupacion||OCU[p.o]==F.ocupacion)
 &&(!F.hogar||hogarDe(p.h)==F.hogar)&&(!F.guardado||guardados.has('p:'+slug(p.n)));
}

// El estado viaja en el enlace: #explorar--personajes--tema-amor-y-desamor--oscar-1
function aEnlace(F,quien){return['explorar',quien=='gente'?'personajes':quien=='series'?'series':'',...activos(F).map(k=>k+'-'+slug(F[k]))].filter(Boolean).join('--')}
function deEnlace(h,opciones){
 const[a,...r]=h.split('--');if(a!='explorar'&&a!='catalogo')return null;const F={...FILTRO0};let quien='pelis';
 for(const t of r){if(t=='personajes'){quien='gente';continue}if(t=='series'){quien='series';continue}const i=t.indexOf('-'),k=t.slice(0,i),v=t.slice(i+1);
  if(!(k in FILTRO0)||!v)continue;if(k=='q')F.q=v.replace(/-/g,' ');else{const o=(opciones[k]||[]).find(z=>slug(z)==v);if(o)F[k]=o}}
 return{F,quien};
}

// Recomendaciones con motivo a la vista: nada de «porque sí»
function recomienda(f,fichas,gente,n=3){
 const com=t=>new Set(gente(t).map(p=>orden(p)[0].n)),mia=com(f.titulo);
 return fichas.filter(o=>o.id!=f.id).map(o=>{const m=[];let s=0;
  if(f.saga&&o.saga==f.saga){s+=4;m.push(f.saga=='Clásicos de Disney'?'también es un clásico de Disney':'es de la misma saga')}if(!!o.serie==!!f.serie)s+=1;
  if(o.tema==f.tema&&f.tema!='Otras'){s+=3;m.push(`también va de ${o.tema.toLowerCase()}`)}
  const g=o.generos.filter(z=>f.generos.includes(z));if(g.length){s+=1.5*g.length;m.push(`comparte ${g.join(' y ').toLowerCase()}`)}
  const c=[...com(o.titulo)].filter(z=>mia.has(z));if(c.length){s+=1+.5*Math.min(2,c.length);m.push(`tiene vecinos en ${c.slice(0,2).join(' y ')}`)}
  if(o.mejor&&f.mejor){s+=1;m.push('también ganó mejor película')}
  if(o.anio&&f.anio&&decada(o.anio)==decada(f.anio)){s+=.5;if(m.length<2)m.push('es de la misma década')}
  return{f:o,s,m:m.slice(0,2)}}).filter(r=>r.m.length).sort((a,b)=>b.s-a.s||a.f.titulo.localeCompare(b.f.titulo,'es')).slice(0,n);
}
