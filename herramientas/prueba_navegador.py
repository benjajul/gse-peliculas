"""Recorrido completo en escritorio y celular. Opcional.

Uso, dentro de un entorno virtual:
  pip install playwright && playwright install chromium
  python herramientas/prueba_navegador.py
También acepta una dirección: python herramientas/prueba_navegador.py https://benjajul.github.io/gse-peliculas/
En celular solo avisa si algo falla.
"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright as S
U=(sys.argv[1] if len(sys.argv)>1 else Path(__file__).resolve().parent.parent.as_uri()+'/')+'index.html'
R=['inicio','explorar','explorar--personajes','mapa','mapa--todos','mapa--epoca-1990--capa-densidad','mapa--peli-rocky--capa-grupos--cg-ab','peli-parasitos','rocky-balboa','cara','cara--peliculas','cara--comunas','cara--grupos','simulador','comunas','comuna-maipu','coleccion-casa-llena','elenco','explorar--series','sagas','saga-star-wars','mapa--saga-clasicos-de-disney','peli-breaking-bad','peli-la-sirenita','explorar--personajes--saga-star-wars--tipo-peliculas','elenco--tony-stark--forrest-gump--barbie--michael-corleone','guardados','metodologia','nada-de-nada']
mal=0
with S() as p:
    b=p.chromium.launch()
    for w in(1280,390):
        c=b.new_context(viewport={'width':w,'height':900},accept_downloads=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
        def ok(n,v):
            global mal
            if not v:mal+=1
            if not v or w==1280:print(('bien ' if v else 'FALLA'),w,n)
        def ir(h):g.evaluate("h=>{location.hash=h}",h);g.wait_for_timeout(90)
        g.goto(U);g.wait_for_timeout(700);ok('carga','favoritos' in g.inner_text('h1'))
        for h in R:
            ir(h);d=g.evaluate('document.documentElement.scrollWidth')
            if d>w:ok(f'desborde en {h}: {d}',0)
        g.fill('#q','parasi');g.keyboard.press('ArrowDown');g.keyboard.press('Enter');g.wait_for_timeout(100);ok('buscador global',g.inner_text('h1')=='Parásitos')
        g.fill('#q','cerrill');g.keyboard.press('Enter');g.wait_for_timeout(100);ok('busca comunas',g.inner_text('h1')=='Cerrillos')
        g.fill('#q','disney');g.keyboard.press('Enter');g.wait_for_timeout(100);ok('busca saga',g.inner_text('h1')=='Clásicos de Disney')
        g.locator('#sm .pin').first.click();g.wait_for_timeout(100);ok('burbuja de saga lleva a comuna','comuna-' in g.url)
        ir('explorar');g.click('[data-q=series]');g.wait_for_timeout(100);ok('series: '+g.inner_text('#cu')+' '+g.url.split('#')[1],g.inner_text('#cu')=='25 series')
        g.locator('#res .tj > a').first.click();g.wait_for_timeout(100);ok('ficha de serie: '+g.inner_text('.meta').replace('\n',' '),'Series' in g.inner_text('.migas'))
        ir('cara--peliculas--peli--x');g.select_option('#da','breaking-bad');ok('compara serie','km' in g.inner_text('#dr'))
        ir('explorar')
        if w<900:g.click('#filD summary')
        g.select_option('#f_oscar','2');g.select_option('#f_epoca','1990');n=g.inner_text('#cu');ok('filtros: '+n+' '+g.url.split('#')[1],'oscar-2' in g.url)
        g.locator('#res .tj > a').nth(2).click();g.wait_for_timeout(100);t=g.inner_text('h1');g.go_back();g.wait_for_timeout(200);ok('atrás conserva filtros: '+t,g.inner_text('#cu')==n)
        ir('catalogo--epoca-1990--oscar-2');ok('enlace antiguo',g.inner_text('#cu')==n)
        ir('explorar--personajes')
        if w<900:g.click('#filD summary')
        g.fill('#fq','zzz');ok('vacío','Nadie calza' in g.inner_text('#res'));g.locator('#res [data-quita="*"]').click()
        for i in(0,1):g.locator('#res [data-e]').nth(i).click()
        ok('bandeja',g.is_visible('#ban') and '2 elegidos' in g.inner_text('#ban'));g.locator('#ban a').first.click();g.wait_for_timeout(100);ok('cara a cara desde bandeja','km' in g.inner_text('#dr'))
        with g.expect_download() as d:g.click('#dcsv')
        ok('descarga tabla',d.value.suggested_filename.endswith('.csv'))
        g.click('#dimg');g.wait_for_function("document.getElementById('dlI').naturalWidth>0",timeout=15000);ok('imagen',g.evaluate("document.getElementById('dlI').naturalWidth")==1080)
        g.click('#dlC');ir('simulador--amelie-poulain');g.click('[data-pre=loto]');x=g.inner_text('#sr');ok('simulador: '+x[:150].replace('\n',' '),'ingreso' in x);g.click('#sg');u=g.url;g.goto('about:blank');g.goto(u);g.wait_for_timeout(500);ok('escenario en enlace','ingreso' in g.inner_text('#sr'))
        ir('guardados');ok('escenario guardado','Amélie' in g.inner_text('#v'))
        ir('mapa--tema-amor-y-desamor');g.click('#play');g.wait_for_timeout(200);a=g.inner_text('#pt');g.wait_for_timeout(2700);ok('recorrido '+a+' → '+g.inner_text('#pt'),g.inner_text('#pt').startswith('2 de'));g.click('#play')
        v0=g.get_attribute('#mG','viewBox');g.locator('#mm [data-zoom]').first.click();ok('zoom',g.get_attribute('#mG','viewBox')!=v0)
        ir('mapa--todos');g.select_option('#k_sector','Oriente');g.select_option('#k_grupo','AB');ok('mapa con filtros: '+g.inner_text('#mp')[:60].replace('\n',' '),'sector-oriente' in g.url);g.locator('#mm .pin').first.click();ok('elige en el mapa','ficha' in g.inner_text('#mp') or 'Conocer' in g.inner_text('#mp'))
        ir('rocky-balboa');g.click('[data-g="p:rocky-balboa"]');g.reload();g.wait_for_timeout(500);ok('guardado persiste',g.get_attribute('[data-g="p:rocky-balboa"]','aria-pressed')=='true');g.click('[data-capa=B]');g.locator('#hP [data-z="400"]').click(force=True);ok('zona: '+g.inner_text('#iP'),'hogares' in g.inner_text('#iP'))
        for h,t in[('tema-amor-y-desamor','Mapa'),('epoca-1980','Mapa'),('elenco-completo','Mapa'),('ciudad','ciudad'),('como','calcula')]:ir(h);ok('enlace viejo '+h,t in g.inner_text('h1'))
        ok('sin errores '+str(er),not er);c.close()
    b.close()
sys.exit(1 if mal else 0)
