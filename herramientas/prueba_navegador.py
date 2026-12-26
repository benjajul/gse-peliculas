"""Recorrido completo en escritorio y celular. Opcional.

Uso, dentro de un entorno virtual:
  pip install playwright && playwright install chromium
  python herramientas/prueba_navegador.py
También acepta una dirección: python herramientas/prueba_navegador.py https://benjajul.github.io/gse-peliculas/
"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright as S
U=(sys.argv[1] if len(sys.argv)>1 else Path(__file__).resolve().parent.parent.as_uri()+'/')+'index.html'
with S() as p:
    b=p.chromium.launch()
    for w,t in[(1200,'light'),(390,'light'),(1200,'dark')]:
        c=b.new_context(viewport={'width':w,'height':900},color_scheme=t);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
        g.goto(U);g.wait_for_timeout(700)
        def ok(n,v):print(('bien ' if v else 'FALLA'),w,t,n) if not v or w==1200 and t=='light' else None
        ok('carga',g.locator('#cargando').count()==0 and g.locator('.pin').count()==5)
        g.fill('#q','parasi');g.keyboard.press('ArrowDown');g.keyboard.press('ArrowDown');g.keyboard.press('ArrowUp');g.keyboard.press('Enter');g.wait_for_timeout(100)
        ok('buscar con teclado',g.inner_text('#tE')=='Parásitos')
        g.click('#fD summary');g.select_option('#fo','2');g.select_option('#fd','1990');n=g.inner_text('#cuenta')
        ok('filtros combinados y enlace: '+n+' '+g.url.split('#')[1],'oscar-2' in g.url and 'epoca-1990' in g.url)
        ok('la cinta sigue los filtros',g.locator('#cinta button').count()==int(n.split()[0]))
        tit=g.locator('#cast .ab').nth(2).get_attribute('data-f');g.locator('#cast .ab').nth(2).click();g.wait_for_timeout(100)
        ok('abre ficha '+tit,g.inner_text('#tE')==tit and g.locator('#recL button').count()==3 and len(g.inner_text('#fSin'))>20)
        g.go_back();g.wait_for_timeout(300);ok('atrás conserva filtros y foco',g.inner_text('#cuenta')==n and g.evaluate("document.activeElement.dataset.f")==tit)
        g.locator('#cast .est').nth(0).click();g.locator('#cast .ab').nth(1).click();g.click('#vuelve');g.wait_for_timeout(200);ok('botón volver',g.inner_text('#cuenta')==n and not g.is_visible('#vuelve'))
        g.reload();g.wait_for_timeout(700);ok('recargar conserva filtros y guardados',g.inner_text('#cuenta')==n and g.locator('#cast .est[aria-pressed=true]').count()==1)
        g.locator('.chip.t').click();ok('quitar filtros',g.inner_text('#cuenta')=='100 películas')
        g.click('#fu') if g.is_visible('#fu') else (g.click('#fD summary'),g.click('#fu'));ok('solo guardados',g.inner_text('#cuenta')=='1 de 100 películas')
        g.click('#gB');g.click('#gB');ok('borrar guardados y vacío','Todavía no guardas' in g.inner_text('#cast'))
        g.locator('#cast [data-k]').click();g.fill('#fq','zzz');ok('sin resultados','Nadie calza' in g.inner_text('#cast'));g.fill('#fq','')
        g.click('#quien [data-w=gente]');g.select_option('#fs','AB');ok('personajes por grupo: '+g.inner_text('#cuenta'),'personajes' in g.inner_text('#cuenta'));g.locator('#cast .ab').first.click();g.wait_for_timeout(100);ok('ficha personaje con foco',g.is_visible('#ficha') and g.evaluate('document.activeElement.id')=='nom')
        g.click('[data-v=epoca]');g.click('[data-v=tema]');g.click('[data-v=todos]')
        ok('sin desborde horizontal',g.evaluate('document.documentElement.scrollWidth')<=w)
        ok('sin errores '+str(er),not er);c.close()
    b.close()
