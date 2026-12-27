from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image
import mimetypes,sys,os
pl=sync_playwright().start(); browser=pl.chromium.launch(args=['--enable-unsafe-swiftshader']);errors=[]
def openGame(size=(1400,860),touch=False,debug=False,standalone=False):
 page=browser.new_page(viewport={'width':size[0],'height':size[1]},has_touch=touch,is_mobile=touch);page.set_default_timeout(int(os.environ.get('CHECK_TIMEOUT','6800')))
 def report(e):errors.append(str(e));print('PAGE ERROR',e, getattr(e,'stack','')[:550],flush=True)
 page.on('pageerror',report)
 def route(r):
  path=r.request.url.split('city.test/')[-1].split('?')[0] or 'index.html';fp=Path('dist')/path
  if debug and path=='index.html':
   source=Path('palmera.html').read_text().replace('poster();initGL();','window.probe=(s)=>eval(s);poster();initGL();');r.fulfill(body=source,content_type='text/html; charset=utf-8');return
  if not fp.is_file(): print('missing',fp);r.abort();return
  r.fulfill(path=str(fp),content_type=(mimetypes.guess_type(str(fp))[0] or 'application/octet-stream'))
 page.route('https://city.test/**',route);page.goto(Path('dist/out-on-parole.html').resolve().as_uri() if standalone else 'https://city.test/');page.wait_for_timeout(750);return page

def snap(p,n,wait=260,small=False):
 p.wait_for_timeout(wait);name='edits/'+n+'.png';p.screenshot(path=name);im=Image.open(name)
 if small:im.thumbnail((950,735));im.save(name)

def click(p,l,exact=True):p.get_by_role('button',name=l,exact=exact).first.click()
def sim(p,s):return p.evaluate('(s)=>window.probe(s)',s)
def key(p,l):p.keyboard.press(l);p.wait_for_timeout(180)
if __name__=='__main__':
 p=openGame((1440,900));snap(p,'title');click(p,'New Game');snap(p,'creation');click(p,'Female');snap(p,'woman');click(p,'Appearance');snap(p,'looks');click(p,'Start game');snap(p,'world',700);p.close();
 p=openGame((390,844),True);snap(p,'mobile');click(p,'New Game');snap(p,'mobileC');p.close();
 browser.close();pl.stop()
