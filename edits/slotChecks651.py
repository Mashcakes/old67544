"""Slots agree with item counts after anything; hands, pockets, bag, drawers, table tops; wallet, cash and phone as objects; saves, bad saves, layout. Real taps and drags."""
from cityChecks349 import open_city,browser,pl,errors
import sys
SET=r"""window.set651=(inv,wear='pack')=>{closeAll();p.q=[];p.ride=0;G.heat=0;G.flags.autonomy=G.flags.biology=G.flags.motives=G.flags.socialEvents=false;if(p.lot!==homeId())enter349(homeId());delete G.slots651;for(const id in G.modern.phones)if(G.modern.phones[id].found121>1e6)G.modern.phones[id].found121=0;G.modern.phones[G.modern.phone].charge=90;G.carry.wear=wear;if(!G.carry.owned.includes(wear))G.carry.owned.push(wear);G.inv={...inv};G.carry.shelf={};G.cash=1000;for(const f of G.room.fs)delete f.bins550;p.f.look=0;closeAll();if(dialogue)endDialogue()};
window.agree651=()=>{const K=kit651(),n={};for(const e of K.at)n[e.k]=(n[e.k]||0)+e.n;for(const k in ITEMS)if((G.inv[k]||0)!==(n[k]||0))return k+' '+(G.inv[k]||0)+' vs '+(n[k]||0);const used=new Set();for(const e of K.at){if(e.s==='arms')continue;if(used.has(e.s))return 'double '+e.s;used.add(e.s);if(!live651(e.s))return 'dead '+e.s;if(e.n>fits651(e.s,e.k))return 'over '+e.s}const bag=K.at.filter(e=>e.s.startsWith('bag')).reduce((a,e)=>a+e.n*liters(e.k),0);if(bag>bagRoom651())return 'bag over';const loose=Object.values(K.loose).reduce((a,b)=>a+b,0);if(Math.abs(loose+inWallet651(K)-Math.max(0,G.cash))>.001)return 'cash '+loose+' '+inWallet651(K);return ''};
window.at651=k=>kit651().at.filter(e=>e.k===k).map(e=>e.s+'x'+e.n).join();
window.open651=(box='')=>{closeAll();show('bag',{box});return current().arg};0"""
def model(q):
 r=q(r"""(()=>{const o={};
  // Anything that changes the counts: the places follow.
  set651({});const r=rng(651),keys=Object.keys(ITEMS);let bad='';const looks=[0,1,5,15,30,25,70];
  for(let i=0;i<1500&&!bad;i++){const k=keys[Math.floor(r(0,keys.length))],c=r();
   if(c<.45)giveItem(k,1+Math.floor(r(0,3)));else if(c<.75)G.inv[k]=Math.max(0,(G.inv[k]||0)-1-Math.floor(r(0,2)));else if(c<.85)p.f.look=looks[Math.floor(r(0,looks.length))];else if(c<.93){G.carry.wear=['none','belt','pack','trail'][Math.floor(r(0,4))]}else G.cash=Math.max(0,G.cash+r(-300,300));
   bad=agree651();if(bad)bad=i+' '+bad}
  o.random=bad||'ok';p.f.look=0;
  set651({kit:1,water:1},'none');o.arms=[at651('kit'),at651('water'),agree651()];
  set651({water:3,meal:1});const a=open651('shelf');o.start=[at651('water'),agree651()];
  move651(a,'bag:0','pocket:0');o.pocket=[at651('water'),a.result];a.batch='all';move651(a,'bag:0','pocket:1');o.one=at651('water');
  a.batch='one';move651(a,'bag:1','pocket:3');o.big=[a.result,at651('meal')];move651(a,'bag:1','hand:r');o.hand=at651('meal');
  move651(a,'pocket:0','bag');o.merge=at651('water');
  // Two different things change places.
  set651({water:1,coffee:1});const b=open651('shelf');move651(b,'bag:0','pocket:0');move651(b,'bag:1','pocket:1');move651(b,'pocket:0','pocket:1');o.swap=[at651('water'),at651('coffee'),agree651()];
  // Used from a chosen slot: that slot gives it up.
  set651({water:3});const u=open651('shelf');move651(u,'bag:0','pocket:0');hint651='pocket:0';G.inv.water--;o.used=at651('water');
  // Outfit with one pocket: contents move, nothing is lost.
  set651({water:5},'none');const pk=agree651()+at651('water');p.f.look=30;o.dress=[pk,agree651(),at651('water')];p.f.look=0;return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['random']=='ok' and r['arms'][2]=='' and 'hand' in r['arms'][0] and 'pocket' in r['arms'][1] and r['pocket'][0]=='bag:0x2,pocket:0x1' and r['one']=='bag:0x1,pocket:0x1,pocket:1x1' and 'Too big' in r['big'][0] and 'hand:r' in r['hand'] and r['merge'].count('bag:0x2')==1 and r['swap']==['pocket:1x1','pocket:0x1',''] and 'pocket' not in r['used'] and r['dress'][1]=='',r
def places(q):
 r=q(r"""(()=>{const o={};set651({water:4,fruit:2,med:1});const f=roomFurniture().find(f=>f.k==='desk'),i=roomFurniture().indexOf(f);const q=fixturePoint(f,0,TILE);Object.assign(p,freeFoot?{x:q.x,z:q.z}:q);
  const top='piece:'+i+':1',a=open651(top);o.box=a.box===top;a.batch='half';move651(a,'bag:0','box:3');const m=()=>boxOf651(a);o.put=[m().bin.water,box651(m()).map(e=>e.s+e.k+e.n).join(),G.inv.water,agree651()];
  a.batch='one';move651(a,'bag:1','box:1');move651(a,'box:3','box:0');o.arrange=box651(m()).map(e=>e.s+e.k+e.n).sort().join();
  const s0=JSON.stringify(G.slots651.box);o.saved=[reload54(),JSON.stringify(G.slots651.box)===s0];
  const c=open651(top);move651(c,'box:1','pocket:2');o.take=[at651('fruit'),boxOf651(c).bin.fruit||0,agree651()];
  // Counts changed by something else while a layout is stored.
  const g=roomFurniture()[i];g.bins550[1].water=0;o.outside=[box651(boxOf651(c)).length];
  c.box='ground';c.batch='one';move651(c,'bag:0','box:2');o.floor=[{...G.places550.spots.at(-1)?.bag},c.box.startsWith('spot'),agree651()];o.back=(move651(c,'box:2','bag'),[G.places550.spots.length,agree651()]);
  // Everything over the old screen still works alongside.
  show('transfer550',{right:'shelf',batch:'all'});move550(current().arg,'left','water');o.old=[G.carry.shelf.water,agree651()];closeAll();
  p.q=[];const g2=roomFurniture()[i];g2.bins550=[{},{water:1}];const rows=[];surfacePrompt651(rows);o.prompt=rows.map(r=>r[1]);return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['box'] and r['put'][0]==2 and r['put'][1]=='box:3water2' and r['put'][2]==2 and r['put'][3]=='' and r['arrange']=='box:0water1,box:1fruit1,box:3water1' and r['saved']==[0,True] and r['take'][0].endswith('pocket:2x1') and r['take'][1]==0 and r['take'][2]=='' and r['outside']==[0] and r['floor'][0]=={'water':1} and r['floor'][1] and r['floor'][2]=='' and r['back']==[0,''] and r['old'][1]=='' and r['prompt'] and 'desk' in r['prompt'][0].lower(),r
def things(q):
 r=q(r"""(()=>{const o={};set651({water:1});const a=open651('shelf'),d=()=>G.modern.phones[G.modern.phone];
  move651(a,'cash:wallet','pocket:0');o.twenty=[kit651().loose['pocket:0'],inWallet651(kit651()),G.cash];a.batch='all';move651(a,'cash:pocket:0','wallet');o.back=[inWallet651(kit651()),G.cash];
  a.batch='half';move651(a,'cash:wallet','box');o.stash=[G.cash,G.slots651.cash.shelf];a.batch='all';move651(a,'boxcash','pocket:1');o.unstash=[G.cash,G.slots651.cash.shelf||0,kit651().loose['pocket:1']];
  G.cash-=700;kit651();o.spend=[kit651().loose['pocket:1']||0,inWallet651(kit651()),agree651()];
  // Wallet left at home takes the money in it along.
  set651({water:1});const w=open651('shelf');w.batch='one';move651(w,'cash:wallet','pocket:0');move651(w,'wallet','box');o.wallet=[G.cash,wallet651(),G.slots651.wallets.me?.cash??Object.values(G.slots651.wallets)[0].cash];G.cash+=50;o.paid=[kit651().loose['pocket:0'],agree651()];
  o.saveW=[reload54(),wallet651()];const w2=open651('shelf');move651(w2,'boxwallet','pocket:2');o.gotW=[G.cash,wallet651(),agree651()];
  // Phone: P opens it when it is on you, says where it is when it is not.
  closeAll();handleKey('p');o.on=[current()?.id,!/Not with you/.test($('panel').innerText)];
  const f=open651('shelf');move651(f,'phone','box');closeAll();o.gone=[d().found121>now(),ready292(),phoneBattery651?.()];closeAll();handleKey('p');o.off=[/left your phone behind/.test($('panel').innerText),/Home shelves/.test($('panel').innerText)];
  o.saveP=[reload54(),d().found121>now()];advance(30);closeAll();o.day=d().found121>now();show('phone');[...$('panel').querySelectorAll('.tile')].find(b=>/Pick it up/.test(b.textContent)).click();closeAll();handleKey('p');o.again=[d().found121<=now(),!/Not with you/.test($('panel').innerText)];
  // Never on the street or in a shop.
  closeAll();exitLot();const s=open651('ground');s.box='ground';move651(s,'phone','box');move651(s,'wallet','box');o.street=[d().found121<=now(),wallet651(),s.result];
  // In the car, then the car is sold.
  const c=G.cars.find(c=>c.own);Object.assign(c,{x:p.x+1.5,z:p.z,removed:false,stored:false,s:0,ai:false});const k=open651('car:'+c.id+':cabin');k.box='car:'+c.id+':cabin';move651(k,'phone','box');o.car=d().found121>now();c.own=false;tidy651();o.sold=G.slots651.left[G.modern.phone].key;c.own=true;d().found121=0;tidy651();o.clean=Object.keys(G.slots651.left).length;return o})()""".replace('phoneBattery651?.()','0'))
 for k,v in r.items():print('  ',k,v)
 assert r['twenty']==[20,980,1000] and r['back']==[1000,1000] and r['stash']==[500,500] and r['unstash']==[1000,0,500] and r['spend'][2]=='' and r['wallet'][0]==20 and not r['wallet'][1] and r['wallet'][2]==980 and r['paid']==[70,''] and r['saveW']==[0,False] and r['gotW']==[1050,True,''] and r['on'][1] and r['gone'][0] and not r['gone'][1] and all(r['off']) and r['saveP']==[0,True] and r['day'] and all(r['again']) and r['street'][0] and r['street'][1] and r['car'] and r['sold']=='shelf' and r['clean']==0,r
def law(q):
 import policeChecks627 as P
 q(P.BOOT)
 r=q(r"""(()=>{const go=away=>{stop627(8);const s=playerStop();Object.assign(residentCard(),{license:33});if(away)store651().wallets[p.id]={key:'shelf',cash:0};else if(G.slots651)G.slots651.wallets={};let n=0;while(playerStop()&&s.phase!=='receipt'&&n++<1200){if(s.phase==='papers')handleKey('e');simulate(.05)}return [s.corrections,(s.talk649||[]).filter(t=>t.me).map(t=>t.t).join()]};return [go(false),go(true)]})()""")
 print('Stop with, without the wallet',r);assert 'license' not in r[0][0] and 'license' in r[1][0] and 'license on me' in r[1][1],r
def broken(q):
 r=q(r"""(()=>{closeAll();const f=v=>restore651(v,G);const a=f({who:{me:{at:[{s:'pocket:99',k:'water',n:1},{s:'hand:r',k:'zzz',n:1},{s:'bag:2',k:'water',n:-3},{s:'bag:3',k:'water',n:2}],phone:'<b>',wallet:7,loose:{'pocket:0':'x',bag:5}},ghost:{at:[]}},box:{'at|home|desk|1|2|1':[{s:'box:1',k:'water',n:1}],'<img>':[{s:'box:1',k:'water',n:1}]},left:{nope:{key:'shelf'}},wallets:{me:{key:'evil',cash:-9}},cash:{shelf:12,'x y':5}});return [f(null)===undefined,f('x')===undefined,JSON.stringify(a)]})()""")
 print('Bad save',r);assert r[0] and r[1] and '<' not in r[2] and 'zzz' not in r[2] and 'ghost' not in r[2] and 'nope' not in r[2] and '"bag:3"' in r[2] and 'pocket:99' not in r[2] and '"shelf":12' in r[2],r
def screen():
 for touch,sizes in ((False,[(1440,900),(1180,770),(1024,668)]),(True,[(390,844),(320,568),(844,390),(768,1024)])):
  pg,q=open_city(touch);q(SET);pg.set_default_timeout(9000)
  for w,h in sizes:
   pg.set_viewport_size({'width':w,'height':h});q("set651({water:3,snack:2,kit:1,med:1,coffee:1,meal:1});G.carry.shelf={water:6,parts:2,snack:1};open651('shelf');0");pg.wait_for_timeout(180)
   press=lambda sel:(lambda e:(e.tap() if touch else e.click()))(pg.locator(sel).first)
   press('[data-ref651="bag:0"]');press('[data-to651="pocket:1"]')
   a=q("[at651('water'),agree651()]")
   press('[data-ref651="cash:wallet"]');press('[data-to651="pocket:0"]');c=q("[kit651().loose['pocket:0'],current().arg.pick]");assert c==[20,''],c
   press('[data-ref651="bag:1"]');press('[data-ref651="bag:0"]');c=q("[current().arg.pick,at651('snack')]");assert c==['bag:0','bag:1x2'],c
   if '--shots' in sys.argv:pg.screenshot(path=f'/tmp/out/slots-{w}.png')
   if h>500:assert q("(()=>{const f=$('panel').querySelector('.foot').getBoundingClientRect().top;return [...$('panel').querySelectorAll('.pick651 button')].every(e=>e.getBoundingClientRect().bottom<=f+1)})()"),(w,h,'actions under the footer')
   use=pg.locator('.use651 button').first;use.tap() if touch else use.click();q("(()=>{let n=0;while(p.q.length&&n++<4000)simulate(.05)})();closeAll();open651('shelf');0")
   r=q("(()=>{const P=$('panel').querySelector('.content'),bad=[];for(const e of P.querySelectorAll('.slot651 b,.slot651 small,.worn651 b,.slim651 span'))if(e.scrollWidth>e.clientWidth+1&&!getComputedStyle(e).textOverflow.includes('ellipsis')&&!e.matches('b'))bad.push(e.textContent);return [fit349(),bad.slice(0,4),G.inv.water,agree651()]})()")
   if not touch:
    s=pg.locator('[data-ref651="bag:1"]');t=pg.locator('[data-to651="box:7"]');s.drag_to(t);pg.wait_for_timeout(60);d=q("[Object.keys(G.carry.shelf).filter(k=>G.carry.shelf[k]).join(),box651(boxOf651(current().arg)).some(e=>e.s==='box:7'),agree651()]")
    assert d[1] and d[2]=='',d
   print(w,h,a,r);assert a[0]=='bag:0x2,pocket:1x1' and a[1]=='' and r[0]<=0 and not r[1] and r[2]==2 and r[3]=='',(w,h,a,r)
  pg.close()
if __name__=='__main__':
 try:
  pg,q=open_city();pg.set_default_timeout(120000);q(SET);model(q);places(q);things(q);broken(q);law(q);pg.close();screen();assert not errors,errors;print('PASS · counts and places, swaps, clothes, furniture, floor, cash, wallet, phone, police, saves, screens')
 finally:browser.close();pl.stop()
