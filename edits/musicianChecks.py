from filmChecks import *
import wave
from array import array
from pathlib import Path

def roomtone(size=(390,820),touch=True):
 a,q=city(size,touch)
 try:
  a.set_default_timeout(4000);panel=a.locator('#panel')
  def tap(el):el.first.tap() if touch else el.first.click()
  def hit(n):tap(panel.get_by_role('button',name=n,exact=True))
  def snap(n):
   assert q('''const p=$('panel'),s=$('roll98');[p.scrollWidth-p.clientWidth,s?s.scrollWidth-s.clientWidth:0,gl.getError()]''')==[0,0,0],n
   if '--shots' in sys.argv:a.wait_for_timeout(173);a.screenshot(path='.tmp/'+n+('T' if touch else '')+'.jpg',quality=85)
  initial=q('''Object.assign(p,L.home.entry);enterLot('home');let u=handUnit(true);if(!u.data.apps.includes('soundcut'))u.data.apps.push('soundcut');show('artist49');window.m99=()=>{let i=0;while(p.q.length&&i++<630){worldTime+=.07;queueTick(.07);if(liveQuestion())replyInScene(0)}return [i,G.cash,current()?.id,frame54()]};[p.lot,artist49().biz99.gear[0],studioRate99(),typeof score99]''');assert initial==['home',False,25,'function'],initial
  snap('artist99');hit('Studio');snap('gear99');tap(panel.get_by_text('Lark USB interface',exact=True));hit('Buy · $145');assert q('''[G.cash,artist49().biz99.costs,studioRate99()]''')==[8355,145,0];tap(panel.get_by_text('Tour shirts · 12',exact=True));hit('Buy · $84');hit('Roomtone');hit('Compose');hit('Generate song');a.get_by_label('Working title').fill('Tidal flats');snap('mix99');hit('Duplicate');hit('Undo');hit('Redo');hit('Undo');hit('Piano roll');tap(panel.locator('.row98 [data-step98="3"][aria-pressed=false]'));snap('keys99');hit('Beats');hit('New groove');hit('Mixer');snap('mute99');hit('Solo Bass');hit('Solo Bass');hit('Play mix');a.wait_for_function('window.probe("!!current().arg.live98")');hit('Pause mix');hit('Files');hit('Save a copy');snap('saved99');
  with a.expect_download(timeout=12000) as dl:hit('Export WAV')
  fp=dl.value;assert fp.suggested_filename=='Tidal flats.wav',fp.suggested_filename
  with wave.open(str(fp.path()),'rb') as w:
   assert w.getnchannels()==2 and w.getframerate()==32000 and w.getnframes()>200000
   data=array('h',w.readframes(w.getnframes()));assert max(data)>1000 and data[::2]!=data[1::2]
  hit('Record');r=q('''let done=m99();[done,artist49().cuts.length,artist49().cuts[0]?.quality,artist49().cuts[0]?.song.studio98.seq.length]''');print('WAV + master',r,flush=True);assert r[0][1:]==[8271,'musicCut49',0] and r[1]==1 and r[3]>=8,r
  snap('master99');tap(panel.get_by_text('Release independently',exact=True));hit('Artist desk');hit('Briefs');assert q('''[G.cash,artist49().cuts[0].released]''')==[8262,1];snap('brief99');hit('Gigs');tap(panel.locator('summary').filter(has_text='Rehearse'));hit('Practice · Tidal flats');assert q('''m99();const a=artist49();[ready99(a,a.cuts[0]),G.cash]''')==[True,8262]
  data=q('''let a=artist49(),t=a.cuts[0];a.fans=33;t.quality=81;offer99(a,2,t);let s=G.cash;let err=reload54();a=artist49();t=a.cuts[0];G.day++;artistDay49();let cash=G.cash;artistDay49();let r=[s,cash,G.cash,a.biz99.wins,t.placement99,t.plays,t.royalty];r.push(err,reload54(),artist49().biz99.wins,score99(program43('b0_4_0')).credit99,G.cash,artist49().sessions98.length,gl.getError());r''');print('Placement, royalties, reload',data,flush=True);assert data[0]+315+data[6]==data[1]==data[2]==data[11] and data[3:5]==[1,3] and data[7:10]==[0,0,1] and data[10].startswith('Tidal flats') and data[12:]==[1,0],data
  t=q('''G.h=17.8;exitLot();visitAt(L.liveHall);enterLot('liveHall');closeAll();G.h=18;show('artist49');const a=artist49();bookSet49('liveHall',G.day);const t=a.cuts[0],x=G.cash;playSet49(t);m99();[a.shows,a.biz99.shirts+a.biz99.sold,a.biz99.sold,G.cash-x,a.biz99.entries.at(-1).value,gl.getError()]''');print('Show, sales',t,flush=True);assert t[:2]==[1,12] and t[2]>0 and t[3]>t[4]==18*t[2] and not t[-1],t
 finally:a.close()
if __name__=='__main__':
 try:
  roomtone()
  if '--all' in sys.argv:roomtone((1180,775),False)
  assert not errors,errors
 finally:browser.close();pl.stop()