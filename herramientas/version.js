// Pone en index.html la versión de cada archivo (app.js?v=ab12cd34), para que ningún navegador mezcle archivos viejos con nuevos.
// Uso: node herramientas/version.js   (siempre antes de subir cambios)
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),I=path.join(R,'index.html');
const huella=f=>require('crypto').createHash('sha256').update(fs.readFileSync(path.join(R,f),'utf8').replace(/\r\n/g,'\n')).digest('hex').slice(0,8);
const conVersion=h=>h.replace(/(src|href)="([a-z]+\.(?:js|css))(?:\?v=\w+)?"/g,(_,a,f)=>`${a}="${f}?v=${huella(f)}"`);
if(require.main===module){fs.writeFileSync(I,conVersion(fs.readFileSync(I,'utf8')));console.log('Versiones al día en index.html.')}
module.exports={alDia:()=>{const h=fs.readFileSync(I,'utf8');return h==conVersion(h)}};
