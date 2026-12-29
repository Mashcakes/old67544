"""Live radio: off means silence; only dispatched calls, late, without names; missed calls stay missed; patrol car hears details; ended search never given away; battery, save, panel."""
from cityChecks349 import open_city,browser,pl,errors
import policeChecks627 as P
SET=r"""window.go640=()=>{boot627(3);G.flags.traffic=false;for(const c of G.cars)if(c.ai)c.removed=true;police.length=0;runs201.clear();jobs163().length=0;G.local.log.length=0;G.local.bolos=[];lines637=[];delete G.radio640;forget637();handUnit().data.charge=80;Object.assign(p,freeFoot(coords(L.library.entry)),{lot:''});sec640(2)};
 window.sec640=n=>{for(let i=0;i<n*20;i++){worldTime+=.05;tick640()}};
 window.call640=(kind,o={})=>{const e=logDispatch(kind,L.diner,{level:3,statements:[],reported:true,...o});return e};
 window.heard=()=>radio640().log.map(v=>v.s);0"""
def main():
 pg,q=open_city();pg.set_default_timeout(150000);q(P.BOOT);q(SET)
 r=q(r"""(()=>{const o={};
  go640();call640('Robbery');sec640(20);o.off=heard().length;
  radio640().on=true;sec640(20);o.missed=heard().length;call640('Assault');sec640(4);o.early=heard().length;sec640(8);o.heard=heard();o.hud=lines637.map(l=>l.s);
  const e=call640('Theft',{reported:false,pending:true});sec640(15);o.pending=heard().length;e.reported=true;e.pending=false;sec640(12);o.then=heard()[0];
  o.notMe=facts637().length;const n=p.f.name;const mine=call640('Vehicle theft',{player:p.id,vehicle:'Forde 123ABC'});G.local.bolos=[{id:mine.id,kind:'Vehicle theft',level:3,person:p.id,at:now(),area:'x',until:now()+9}];sec640(12);o.me=facts637().map(f=>f[1]);o.leak=JSON.stringify(G.radio640).includes(n)||JSON.stringify(G.radio640).includes('123ABC');
  // Search over or not: the radio says the same.
  const size=heard().length;G.heat=3;G.search=50;sec640(30);clearHeat();sec640(30);o.search=heard().length-size;
  const u=makeCar(nextCarId(),8,p.x+3,p.z,0,'#253b5d');G.cars.push(u);forget637();sitIn(u);closeAll();sec640(2);const m2=call640('Assault',{player:p.id});G.local.bolos=[{id:m2.id,kind:'Assault',level:3,person:p.id,at:now(),area:'x',until:now()+9}];sec640(6);o.cruiser=facts637().map(f=>f[1]);p.ride=0;
  go640();radio640().on=true;sec640(3);const a=walkers.find(a=>!a.down&&!a.lot&&!a.ride&&!a.dead);Object.assign(a,{x:p.x+9,z:p.z,down:true,hp:30,gone:false});dispatch201(a,'injury');const v=[...runs201.values()][0];if(v)v.q.board557=0;sec640(14);o.medic=heard();
  const c=near=>G.cars.find(c=>!c.own&&!c.removed&&c.type<4),w=c();jobs163().push({id:w.id,x:w.x,z:w.z,kind:'lane',line279:'',reason:'x',start:now(),due:now()+1,eta279:sec134()+45,ticket:0,fee:0,hold:false});sec640(14);o.tow=heard()[0];
  for(let i=0;i<30;i++)call640('Theft');sec640(200);o.flood=[heard().length,lines637.length<=3];
  const c0=handUnit().data.charge;G.h+=.2;sec640(2);o.battery=+(c0-handUnit().data.charge).toFixed(2);handUnit().data.charge=1.5;sec640(2);o.dead=[radio640().on,(call640('Arson'),sec640(12),heard()[0].includes('Arson'))];
  handUnit().data.charge=80;radio640().on=true;const g=readState(JSON.parse(JSON.stringify(G)));o.save=g.radio640.on===true&&g.radio640.log.length===G.radio640.log.length;G.radio640={on:'yes',log:[{s:'<img src=x>',ch:'zzz',at:'q'},5]};o.bad=JSON.stringify(readState(JSON.parse(JSON.stringify(G))).radio640);
  startWorld(g,true);closeAll();rate=0;sec640(20);o.reload=heard().length===g.radio640.log.length;show('support',{tab:'radio'});o.panel=$('panel').innerText.includes('Stop listening')&&!!$('panel').innerText.match(/Palmera public safety/i);return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['off']==0 and r['missed']==0 and r['early']==0 and len(r['heard'])==1 and 'Assault' in r['heard'][0] and r['hud']==['Radio: '+r['heard'][0]] and r['pending']==1 and 'Theft' in r['then'] and r['notMe']==0
 assert len(r['me'])==1 and 'sounds like you' in r['me'][0] and not r['leak'] and r['search']==0 and any('your name' in s for s in r['cruiser']) and any('Medic' in s and 'injured' in s for s in r['medic']) and 'Tow' in r['tow'] and r['flood'][0]<=14 and r['flood'][1] and .4<r['battery']<.9 and r['dead']==[False,False] and r['save'] and 'zzz' not in r['bad'] and r['reload'] and r['panel']
 pg.close()
 from PIL import Image
 ims=[]
 for touch,w,h in ((False,1180,770),(True,390,844),(True,320,568)):
  pg,q=open_city(touch);pg.set_viewport_size({'width':w,'height':h});q("closeAll();if(p.lot)exitLot();G.radio640={on:true,log:[{at:now(),ch:'Police',s:'Assault reported, Bayfront'},{at:now(),ch:'Medical',s:'Medic 2 responding, Civic Center, injured person'}]};show('support',{tab:'radio'});0");pg.wait_for_timeout(250)
  f=q("(()=>{const e=$('panel');return [e.scrollWidth<=e.clientWidth+1,[...e.querySelectorAll('.btn,.tab,button')].every(b=>b.scrollWidth<=b.clientWidth+2)]})()");print(w,h,f);pg.screenshot(path='/tmp/k.png');a=Image.open('/tmp/k.png').convert('RGB');a.thumbnail((900,770));ims.append(a);assert f[0]
  if w!=320:
   q("closeAll();rate=0;lines637=[{s:'Radio: Medic 2 responding, Civic Center, injured person',ms:9999,at:0}];G.known637={[p.id]:{read:[],order:0,face:0,plate:0,news:null,radio:{kind:'Assault',at:now()}}};hudTimer=0;updateHUD();show637('');0");pg.wait_for_timeout(200);pg.screenshot(path='/tmp/k.png');a=Image.open('/tmp/k.png').convert('RGB');a.thumbnail((900,770));ims.append(a)
  pg.close()
 im=Image.new('RGB',(sum(a.width for a in ims),770));x=0
 for a in ims:im.paste(a,(x,0));x+=a.width
 im.save('/tmp/radio640.jpg',quality=86)
if __name__=='__main__':
 try:main();assert not errors,errors;print('PASS · silence, delay, names, missed, patrol car, search, medical, tow, battery, save, panel')
 finally:browser.close();pl.stop()
