from check import *

def waitForScreen(p,id):
 p.locator('#panel[data-screen="'+id+'"]').wait_for(state='visible')

def launch(standalone=False):
 p=openGame((390,844) if standalone else (1440,900),standalone,False,standalone)
 print('Open',standalone,p.title(),p.locator('#menu').inner_text()[:170],flush=True)
 assert 'out on parole' in p.title().lower() and p.locator('#cover').is_visible()
 if not standalone:
  click(p,'Settings');waitForScreen(p,'settings');assert p.locator('a[download]').count()==1;key(p,'Escape')
 click(p,'New Game');waitForScreen(p,'create');click(p,'Female');
 for k in range(4):
  click(p,'Randomize');assert 'Woman' in p.locator('.creation-look').text_content() and p.get_by_role('button',name='Female',exact=True).first.get_attribute('aria-pressed')=='true'
 click(p,'Life & family');assert p.locator('#panel').get_by_text('Background',exact=True).count();assert p.locator('#panel').get_by_text('When people approach',exact=True).count()
 click(p,'Start game');p.locator('#hud').wait_for(state='visible');p.locator('#incoming .reply').wait_for(timeout=26500);print('Approach:',p.locator('#incoming').inner_text(),flush=True)
 p.locator('#incoming .reply').click();waitForScreen(p,'hello');p.locator('#panel button[aria-label="Close"]').click()
 key(p,'p');waitForScreen(p,'phone');assert not any(x in p.locator('#panel').inner_text().splitlines() for x in ['Campus','Black market','My crew','Gang zones']);click(p,'Fines & reports',False);click(p,'BOLOs');assert 'A BOLO is' in p.locator('#panel').inner_text();click(p,'Neighborhoods');click(p,'Activity map',False);waitForScreen(p,'map');assert 'Local activity' in p.locator('#panel').inner_text();p.locator('.map-tabs .outer').click();assert 'Cypress Ridge' in p.locator('.atlas-directory').inner_text();assert 'Keller Library' not in p.locator('#panel').inner_text() and 'Campus' not in p.locator('.map-tabs').inner_text();p.locator('.map-tabs .fuel').click();assert 'Sunline' in p.locator('#places').inner_text();p.locator('#panel button[aria-label="Close"]').click()
 key(p,'p');click(p,'Plans');waitForScreen(p,'plans');p.locator('#panel button[aria-label="Close"]').click()
 key(p,'p');click(p,'University');waitForScreen(p,'uni');click(p,'Enroll · $150',False);waitForScreen(p,'uni');p.locator('#panel button[aria-label="Close"]').click();
 key(p,'m');p.locator('.map-tabs button').filter(has_text='Campus').click();assert 'Keller Library' in p.locator('#places').inner_text();p.locator('#panel button[aria-label="Close"]').click()
 key(p,'p');click(p,'Campus');click(p,'Shared dorm',False);click(p,'Book 3 days',False);assert 'Extend 3 days' in p.locator('#panel').inner_text();click(p,'Sports');waitForScreen(p,'sports');click(p,'Join Basketball',False);assert 'Teamwork' in p.locator('#panel').inner_text();p.locator('#panel button[aria-label="Close"]').click();
 key(p,'m');click(p,'University',True);click(p,'Express rideshare',False);p.locator('#hud').wait_for(state='visible');p.wait_for_timeout(330);key(p,'o');print('After ride',p.locator('#status').inner_text()[:135],flush=True);
 key(p,'Control+s');p.wait_for_timeout(330);saved=p.evaluate("JSON.parse(localStorage.getItem('oop_save_v7'))");assert saved and saved['ver']==11 and 'civic' in saved and saved['uni']['room']=='juniper' and saved['uni']['team']=='court' and saved['people']['me']['f']['gender']=='woman'
 p.reload();click(p,'Continue',False);p.locator('#hud').wait_for(state='visible');key(p,'p');click(p,'Campus');click(p,'Shared dorm',False);print('Loaded',p.locator('#panel').inner_text()[-210:]);assert 'Extend 3 days' in p.locator('#panel').inner_text();p.close()

try:
 launch(False);launch(True);print('Browser issues',errors);assert not errors
finally:browser.close();pl.stop()
