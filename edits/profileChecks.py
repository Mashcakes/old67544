"""Run against the assembled game. Profile permissions and Satchel round trips."""
from filmChecks import city, pl, browser, errors
import json,zipfile,io

def cloud_item(page):
 panel=page.locator('#panel');panel.locator('.sendBox277').wait_for()
 assert not panel.get_by_role('button',name='Download .bag',exact=True).count()
 if panel.get_by_text('Allow cellular data',exact=True).count():panel.get_by_text('Allow cellular data',exact=True).click()
 panel.locator('.sendBox277 .primary').click()
 download=panel.get_by_role('button',name='Download .bag',exact=True)
 download.wait_for(timeout=7900)
 assert page.evaluate('window.probe("current().arg.shelf261!==\'local\'&&!!current().arg.focus261&&!current().arg.outbox277")')
 with page.expect_download(timeout=6000) as item:download.click()
 panel.get_by_role('button',name='Back',exact=True).first.click()
 return item.value

def extract(item):
 assert item.suggested_filename.endswith('.bag'),item.suggested_filename
 raw=item.path().read_bytes()
 with zipfile.ZipFile(io.BytesIO(raw)) as z:
  assert z.testzip() is None and all(a.endswith('.identity') for a in z.namelist())
  return raw,{a:json.loads(z.read(a)) for a in z.namelist()}

def run():
 a,q=city((1090,702));panel=a.locator('#panel');tap=lambda k:panel.get_by_role('button',name=k,exact=True).first.click(timeout=3800)
 try:
  q("opt.bindings={w:'a',a:'w','@driveFocus':'home'};rebuildBindings();show('settings',{tab:'voices'})")
  panel.get_by_label('Voice volume',exact=True).press('Home');tap('Enable all')
  assert q('opt.quality=.75;[Object.values(opt.voices132).every(Boolean),opt.voiceLevel132]')==[True,0]
  tap('Reset section');tap('Reset section');r=q('[opt.quality,Object.values(opt.voices132).some(Boolean),opt.voiceLevel132,G.flags.approaches,opt.bindings.w]')
  assert r==[.75,False,.86,False,'a'],r
  tap('Save profile');panel.get_by_label('Profile name').fill('WASD test');tap('Save profile');tap('Profiles')
  tap('Export Satchel')
  raw,pieces=extract(cloud_item(a));assert pieces['settings/Preferences.identity']['bindings']['w']=='a'
  tap('Reset all settings');tap('Reset all');assert q('[opt.bindings,profiles180().length,opt.quality,G.flags.approaches]')==[{},1,1,True]
  tap('Apply');tap('Apply');assert q('[opt.bindings.w,profiles180().length,opt.quality,G.flags.approaches]')==['a',1,.75,False]
  print('PASS · reset one section vs all settings, keys, named profile and compressed export')
  tap('Done');q("G.cash=2000;saveGame(AUTO,true);for(let i=0;i<4;i++){G.cash+=20;saveGame(slots181[i+1][0],true)}G.cash=3017;show('transfer')")
  tap('Back up full profile')
  allData,pieces=extract(cloud_item(a));assert pieces['saves/Current.identity']['cash']==3017 and len(pieces)==10
  print('Profile bytes',len(allData),'expanded',sum(len(json.dumps(v,separators=(',',':')).encode()) for v in pieces.values()))
  q("closeAll();goTitle();store.del(profilesKey180);for(let [k] of slots181)store.del(k);opt.quality=.8;putSettings();titleMenu()")
  a.set_viewport_size({'width':390,'height':844});a.locator('#backups181').click(timeout=3100);tap('Import')
  def upload(s):
   panel.locator('#savefile').set_input_files({'name':'profile.bag','mimeType':'application/zip','buffer':s})
   panel.get_by_text('Ready for review',exact=False).wait_for(timeout=3700);tap('Review import')
  upload(allData);tap('Restore profile');tap('Restore profile')
  r=q("[current().id,archive181().map(x=>x.data.cash),opt.quality,profiles180()[0]?.name,playing]");assert r==['saves',[2000,2020,2040,2060,2080],.75,'WASD test',False],r
  tap('Back up Slot 3 to cloud')
  solo,pieces=extract(cloud_item(a));assert pieces['saves/Slot-3.identity']['cash']==2060
  tap('Import Satchel');upload(solo);panel.locator('select').select_option(label='Slot 1 · replace');tap('Import');tap('Import');assert q('archive181().map(s=>s.data.cash)')==[2000,2060,2040,2060,2080]
  print('PASS · five saves, current session, settings, full restore and individual slot import')
  tap('Import Satchel');upload(allData);panel.get_by_text('Resume this game after restoring',exact=False).click();tap('Restore profile');tap('Play now')
  assert q('[playing,G.cash,frame54()]')==[True,3017,0]
  assert q('''let fail=[];for(const s of ['{}','true','{','{"format":"palmera-profile","version":1,"kind":"all","settings":{}}'])try{parse181(s);fail.push(s)}catch{}fail''')==[]
  assert q('''let key=slots181[1][0],old=store.get(key),data=new Map([[key,'1234'],[slots181[4][0],'x'.repeat(9*1024*1024)]]);[write181(data),store.get(key)===old]''')==[False,True]
  print('PASS · resume in progress, reject invalid data, write rollback on quota error')
 finally:a.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
