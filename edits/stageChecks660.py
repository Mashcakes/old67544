"""Stages 660-669: patrol cars and officers, shooting, robbery, pockets, scenes, guns and clutter as objects, glove box and trunk, rolled lives, several lives in one city, speed line, title."""
from cityChecks349 import open_city,browser,pl,errors
import pursuitChecks648 as K,sys
def fresh(t=False):
 pg,q=open_city(t);pg.set_default_timeout(200000);q("closeAll();if(p.lot)exitLot();0");q(K.SKID)
 q(r"""window.clear660=()=>{clearHeat();streetStops.length=0;for(const x of G.cars.slice())if(!x.own)G.cars.splice(G.cars.indexOf(x),1);police.length=0;clearHeat();G.officers.length=0};
 window.run660=(s,fn)=>{for(let i=0;i<s*20;i++){if(fn?.(i)==='stop')return i/20;p.need.energy=p.need.water=p.need.food=90;simulate(.05);if(ui.length)closeAll()}return s};
 window.man660=(dx,dz,o={})=>{const f=profile({name:o.n||'Test Person',age:o.age||34,gender:'man',personality:[5,5,o.c??5,5,5]}),a={wid:9000+(man660.n=(man660.n||0)+1),f,hp:100,s:1.2,ph:0,dir:1,horizontal:true,x:p.x+dx,z:p.z+dz,lo:p.x-90,hi:p.x+90,base:p.z+dz,a:0,lot:'',motion:0};walkers.push(a);const r=citizen(a);r.cash=o.cash??120;if(o.temper!=null){r.temper=o.temper;r.restraint=o.rest??.3}a.pause=worldTime+99;return a};
 window.arm660=k=>{const l=locker();l.tier=2;l.until=now()+99;l.stock[k]=1;l.kit548={};l.choice=k;holds664(k);const o=mineGun664(k);o.at=me652('pocket:0');p.armed=true;return armedWeapon()};0""");return pg,q
def units(q):
 r=q(r"""(()=>{const o={};const go=(v,mode)=>{clear660();go648(4,street648(),[['',.05]],{s:0});const c=car(),u=makeCar(nextCarId(),8,c.x+sin(c.a)*13,c.z-cos(c.a)*13,c.a,'#253b5d');Object.assign(u,{patrol:true,fromBeat:true,ai:false,stand:true});if(mode==='chase'){prepareUnit(u);police.push(u);if(v>10)u.duty='deployed';G.heat=3;G.search=90;G.local.trail={person:p.id,id:1,kind:'Assault',at:now(),until:now()+9,level:3}}else G.cars.push(u);c.s=v;for(let i=0;i<40;i++){if(i<14)c.s=Math.max(c.s,v*.9);simulate(.05);if(ui.length)closeAll()}return u};
  for(const v of [16,26]){const u=go(v,'beat');o['beat'+v]=[Math.round(u.hp),Math.round((u.panels290||[]).reduce((a,b)=>a+b,0))];const w=go(v,'chase');o['chase'+v]=[Math.round(w.hp),Math.round((w.panels290||[]).reduce((a,b)=>a+b,0))]}
  // wrecked with an officer inside: they get out, and stay out
  let u=go(5,'chase');Object.assign(car(),{s:0});leaveCar();closeAll();Object.assign(p,freeFoot({x:u.x+20,z:u.z+3}));u.hp=0;run660(6);const w=G.officers.find(x=>x.unit===u.id);o.out=[!!w,u.vacant];G.surrender=false;Object.assign(p,freeFoot({x:u.x+44,z:u.z+9}));run660(9);o.stay=[G.officers.some(x=>x.unit===u.id),u.vacant];clearHeat();run660(3);o.after=walkers.some(a=>a.witnessKey==='officer'+u.id&&!a.gone);
  // officer badly hurt: medical call
  u=go(5,'chase');u.hp=0;u.hit661=30;run660(5);const h=G.officers.find(x=>x.unit===u.id);o.hurt=[!!h?.down,!!h?.aid661,!!recordOf(h)?.rescue201||!!recordOf(h)?.standby557||!!recordOf(h)?.care,G.heat];return o})()""")
 print('Units',r);assert r['beat16'][0]<95 and r['beat16'][1]>4 and r['beat26'][0]<75 and r['chase26'][1]>10 and r['out']==[True,True] and r['stay'][0] and r['stay'][1] and r['after'] and r['hurt'][0] and r['hurt'][1],r
def guns(q):
 r=q(r"""(()=>{clear660();const o={},c={};G.flags.traffic=false;G.flags.autonomy=false;p.ride=0;Object.assign(p,freeFoot(coords(street648())),{lot:'',hp:100});walkers.length=0;o.gun=arm660('prism');
  const shoot=(d,n=0)=>{let hits=0;for(let i=0;i<60;i++){const a=man660(0,-d);if(hit662('prism',{kind:'walker',a,d}))hits++;walkers.splice(walkers.indexOf(a),1)}return hits};o.near=shoot(4);o.far=shoot(21);
  // wounds: from hurt to dead or down
  const ends={dead:0,down:0,up:0};for(let i=0;i<80;i++){const a=man660(0,-5);for(let j=0;j<3&&!a.down;j++)wound662(a,30,'prism',p.id);ends[a.dead?'dead':a.down?'down':'up']++;walkers.splice(walkers.indexOf(a),1)}G.scenes661=[];o.ends=ends;
  const kid=man660(0,-4);kid.f.age=12;wound662(kid,90,'prism',p.id);o.kid=[kid.hp,!!kid.dead];walkers.length=0;
  // who carries
  let own=0,carry=0;for(let i=0;i<4000;i++){const a={wid:i,f:{age:40,personality:[5,5,5,5,5]}};if(owns662(a))own++;if(carries662(a))carry++}o.rate=[own/4000,carry/4000];
  // reactions differ
  for(let i=0;i<400;i++){const a={wid:20000+i,f:{age:40,personality:[5,5,i%11,5,5]},x:p.x,z:p.z-3,lot:''};const h=respond662(a,true);c[h]=(c[h]||0)+1}o.react=c;const s={};for(let i=0;i<200;i++){const h=respond662({wid:30000+i,role:'Staff',f:{age:30,personality:[5,5,5,5,5]},x:p.x,z:p.z-2,lot:''},true);s[h]=(s[h]||0)+1}o.staff=s;
  // somebody shoots back, stops when you put it away
  p.hp=100;let a=man660(0,-6);act662(a,'draw',true);run660(14,()=>{p.hp<30&&(p.hp=100,o.hit=true)});o.shotBack=[o.hit||p.hp<100,foes662.has(a)];foes662.clear();a=man660(0,-6);act662(a,'draw',true);p.armed=false;p.hp=100;run660(6);o.lowered=[p.hp,foes662.has(a)];
  a=man660(0,-3);act662(a,'fight',false);p.hp=100;run660(9);o.fist=p.hp;foes662.clear();clear660();return o})()""")
 print('Guns',r);t=sum(r['ends'].values());assert r['gun']=='prism' and r['near']>48 and r['far']<r['near']-10 and r['ends']['dead']>8 and r['ends']['down']>8 and r['kid']==[100,False] and .29<r['rate'][0]<.37 and .004<r['rate'][1]<.02 and len(r['react'])>=4 and r['staff'].get('comply',0)>150 and r['shotBack'][0] and r['lowered']==[100,False] and r['fist']<100,r
def rob(q):
 r=q(r"""(()=>{const o={};walkers.length=0;G.local.log=[];const s=things652();s.objs=s.objs.filter(x=>x.t!=='wallet');Object.assign(p,freeFoot(coords(street648())));arm660('prism');let got=0,no=0;for(let i=0;i<14;i++){const a=man660(0,-2.4,{cash:90,n:'Person '+i});camYaw=p.a=0;a.a=PI;const n=s.objs.filter(x=>x.t==='wallet').length;holdup662(a);run660(2.2,()=>{p.hp=100});s.objs.filter(x=>x.t==='wallet').length>n?got++:no++;foes662.clear();clearHeat();walkers.length=0}o.holdup=[got,no];const w=s.objs.find(x=>x.t==='wallet');o.wallet=[w?.cash,on652(w||{at:''})];o.kinds=[...new Set(G.local.log.map(e=>e.kind))];
  // prompt appears only when aimed
  const a=man660(0,-3);camMode=2;camYaw=p.a=angle(p,a);frame54?.(0);o.prompt=target662()===a;p.armed=false;o.calm=target662();walkers.length=0;
  // pickpocket odds follow the moment
  const b=man660(0,-1.4);b.a=angle(p,b);const back=lift662(b).v;b.a=angle(b,p);o.odds=[back>lift662(b).v,lift662(b).notes];walkers.length=0;
  // pockets on the ground
  const d=man660(0,-1.2,{cash:75});d.down=true;d.groundUntil=worldTime+99;d.recover=now()+9;show('bag');const m=sources550().find(m=>m.id.startsWith('person:'));current().arg.box=m?.id;redraw(true);const g=m?guests651(m).map(x=>x.name):[];o.body=g;o.panel=$('panel').innerText.includes('Taking someone');const wl=things652().objs.find(x=>x.at==='person:'+personKey(d)&&x.t==='wallet');move651(current().arg,'obj:'+wl.id,'pocket:0');o.took=[on652(wl),wl.cash,cashOn(personKey(d)),!!d.searched662];closeAll();
  // a body can be searched until police close the area
  const e=man660(0,-1.3);die662(e,'Gunshot wound','prism',p.id);o.dead=bodies550().includes(e);list661().at(-1).phase=2;o.closed=bodies550().includes(e);walkers.length=0;G.scenes661=[];clear660();return o})()""")
 print('Robbery',r);assert r['holdup'][0]>=4 and r['holdup'][1]>=1 and r['wallet'][0]>0 and r['wallet'][1] and 'Armed robbery' in r['kinds'] and r['prompt'] and r['calm'] is None and r['odds'][0] and any('wallet' in x for x in r['body']) and r['panel'] and r['took'][0] and r['took'][1]==75 and r['took'][2]==0 and r['took'][3] and r['dead'] and not r['closed'],r
def scenes(q):
 r=q(r"""(()=>{const o={};walkers.length=0;Object.assign(p,freeFoot(coords(street648())));const a=man660(3,-9);G.scenes661=[];const e=logDispatch('Fatal shooting',a,{player:p.id,level:5,reported:true,statements:[{id:'x',person:true,call:true,filed:true,name:'W',vehicle:false}]});die662(a,'Gunshot wound','prism',p.id);list661()[0].ev=e.id;const seen=[];Object.assign(p,freeFoot({x:p.x+140,z:p.z}));
  run660(150,()=>{const s=G.scenes661[0];if(s&&seen.at(-1)?.[0]!==s.phase)seen.push([s.phase,G.cars.filter(c=>c.scene661).length,!!a.gone])});o.phases=seen;const s=G.scenes661[0];o.leads=s?.leads;o.gone=a.gone;o.save=reload54();o.kept=[G.scenes661?.length,G.scenes661?.[0]?.phase];const t=G.scenes661[0];t.known=true;t.due=now()-1;for(const c of G.cars)if(c.scene661)c.removed=true;G.cars=G.cars.filter(c=>!c.scene661);G.local.bolos=[];run660(2);o.bolo=[G.local.bolos.some(b=>b.kind==='Homicide'&&b.person===p.id),facts637().length,G.scenes661.length];G.local.bolos=[];o.gl=frame54(0);return o})()""")
 print('Scenes',r);p=[x[0] for x in r['phases']];assert p==[0,1,2,3,4] and r['phases'][2][1]>=1 and r['gone'] and 'A witness knows the face' in r['leads'] and r['save']==0 and r['kept']==[1,4] and r['bolo']==[True,0,0] and r['gl']==0,r
def objects(q):
 r=q(r"""(()=>{const o={};clear660();walkers.length=0;closeAll();G.slots651=undefined;G.flags.autonomy=false;enter349(homeId());o.gun=arm660('prism');p.armed=false;const g=mineGun664('prism');o.have=gearAvailable('prism');g.at='shelf';o.left=gearAvailable('prism');o.back=(g.at=me652('bag'),gearAvailable('prism'));locker().stock.ridge=1;guns664();const l=mineGun664('ridge');show('bag');const A=current().arg;move651(A,'obj:'+l.id,'pocket:0');o.long=[A.result,l.at];ensure652();const s=things652();o.clutter=s.objs.filter(x=>x.t==='junk').length;
  const j=s.objs.find(x=>x.t==='junk');j.at=me652('pocket:1');A.box='ground';redraw(true);move651(A,'obj:'+j.id,'box');o.floor=j.at.startsWith('floor|');closeAll();run660(.2);const near=nearFloor652();o.pick=near===j;lift652up(j);o.held=on652(j);o.gl=frame54(0);o.save=[reload54(),things652().objs.filter(x=>x.t==='gun').length,things652().objs.filter(x=>x.t==='junk').length];
  add652({t:'gun',k:'halo',found:true,at:me652('bag')});locker().tier=0;o.found=gearAvailable('halo');
  exitLot();const c=G.cars.find(c=>c.own),q=street648();Object.assign(c,q,{type:0,removed:false,stored:false,s:0});p.ride=0;const at=(x,z)=>{Object.assign(p,localPoint(c,x,z),{lot:''});return [reach664(c,'trunk'),reach664(c,'glove'),sources550().filter(m=>m.side).map(m=>m.side).join()]};o.rear=at(0,CAR[0].l*.5+.7);o.door=at(-1.75,.38);o.front=at(0,-CAR[0].l*.5-.8);p.ride=c.id;Object.assign(p,coords(c));o.inside=[reach664(c,'trunk'),reach664(c,'glove')];
  G.inv.water=3;show('bag',{box:'car:'+c.id+':glove'});move651(current().arg,kit651().at.find(e=>e.k==='water').s,'box');o.glove=storageFor(c).glove.water;closeAll();o.save2=[reload54(),storageFor(G.cars.find(x=>x.id===c.id)).glove.water];return o})()""")
 print('Objects',r);assert r['have'] and not r['left'] and r['back'] and 'Too long' in r['long'][0] and r['clutter']>=4 and r['floor'] and r['pick'] and r['held'] and r['gl']==0 and r['save'][0]==0 and r['save'][1]==2 and r['save'][2]==r['clutter'] and r['found'] and r['rear'][0] and not r['rear'][1] and r['door'][:2]==[False,True] and r['front'][:2]==[False,False] and r['inside']==[False,True] and r['glove']>=1 and r['save2']==[0,r['glove']],r
def speed(q):
 r=q(r"""(()=>{const o={},c=G.cars.find(c=>c.own);clear660();go648(0,street648(),[['',.05]],{s:0});const m=car();const help=()=>roadAdvice(m);m.s=localLimit(m)/3.6+6;o.help=help();speed668={t:0,said:-99,over:false};lines637=[];for(let i=0;i<40;i++)tick668(.05);o.line=lines637.at(-1)?.s;const n=lines637.length;for(let i=0;i<200;i++)tick668(.05);o.once=lines637.length-n;return o})()""");print('Speed',r);assert 'Slow' not in (r['help'] or '') and ' in a ' in r['line'] and r['once']==0,r
def rolls(q):
 r=q(r"""(()=>{const o={rec:{},debt:{},raised:{},deadOld:0,deadYoung:0};for(let i=1;i<1500;i++){const k=kin666(i,{name:'A B',age:30});o.rec[k.record]=(o.rec[k.record]||0)+1;o.debt[k.debt]=(o.debt[k.debt]||0)+1;o.raised[k.raised]=1;if(k.ma.s==='dead')o.deadYoung++;if(kin666(i,{name:'A B',age:75}).ma.s==='dead')o.deadOld++;if(k.sibs.length>5||k.kids.some(b=>b.age>14))o.bad=1}const a=kinOf666(G.people.kai),b=kinOf666(G.people.kai);o.same=JSON.stringify(a)===JSON.stringify(b);return o})()""");print('Rolls',r);assert r['rec']['free']>1250 and r['rec'].get('parole',0)>50 and r['rec'].get('hard',0)>5 and len(r['debt'])==6 and len(r['raised'])==5 and r['deadOld']>r['deadYoung']*2 and 'bad' not in r and r['same'],r
def lives(pg,q):
 q("clear660();closeAll();G.cash=777;G.bank=1234;relation('kai').trust=61;relation('kai').met=true;people().find(a=>a.id==='me').f.name='Rowan King';p.lot||enter349(homeId());0")
 before=q("(()=>{const c=G.cars.filter(c=>c.own);return {home:homeId(),own:c.length,cars:c.map(c=>c.id),n:Object.keys(G.people).length,day:G.day,inv:JSON.stringify(Object.entries(G.inv).filter(v=>v[1])),why:reason667()}})()")
 q("show('lives667');0");pg.locator('#panel button',has_text='Bring someone new').click();pg.wait_for_timeout(200);a=q("[playing,current()?.id,!!current()?.arg.join667]")
 q("draft.name='Nora Vale';current().arg.tab='world';redraw();0");txt=q("$('panel').innerText");pg.locator('#panel button',has_text='Edit this roll').click();pg.wait_for_timeout(100);q("(()=>{const o=current().arg;o.kin666.record='parole';o.kin666.debt='card';o.kin666.owe=900;redraw(true)})();0");pg.locator('#panel button',has_text='Start game').click();pg.wait_for_timeout(300)
 r=q(r"""(()=>({name:p.f.name,id:p.id,mode:G.mode,sup:G.parole.free,debt:G.debt666,home:homeId(),own:G.cars.filter(c=>c.own).length,cash:G.cash,lives:lives667().map(l=>[l.slot,l.name]),old:Object.values(G.people).find(a=>a.f.name==='Rowan King')?.id,def:!!DEF[lives667()[0]?.slot],trust:relation('kai').trust,oldTrust:relation('kai',lives667()[0]?.slot).trust,house:G.house.join(),kin:!!G.kin661,ids:new Set(G.cars.map(c=>c.id)).size===G.cars.length}))()""");print('Joined',a,before,r)
 for w in ('Legal status','Family','Debt','Rowan King'):assert w in txt,(w,txt[:600])
 assert a==[False,'create',True] and r['name']=='Nora Vale' and r['id']=='me' and r['mode']=='parole' and not r['sup'] and r['debt']['left']==900 and r['own']==1 and r['lives'][0][1]=='Rowan King' and r['old']==r['lives'][0][0] and r['def'] and r['trust']!=61 and r['oldTrust']==61 and r['ids'],r
 # the old resident lives on; a save keeps everything
 s=q(r"""(()=>{const l=lives667()[0].slot,seen=new Set();G.flags.traffic=false;for(let i=0;i<30;i++){advance(1);if(ui.length)closeAll();p.hp=100;syncNPCs(true);seen.add(G.people[l].where)}G.heat=0;const o=[seen.size,reload54(),lives667().length,G.people[l].f.name,G.day];if(p.ride)p.ride=0;p.q=[];return o})()""");print('Old life',s);assert s[0]>=2 and s[1]==0 and s[2]==1 and s[3]=='Rowan King',s
 b=q(r"""(()=>{G.cash=55;const slot=lives667()[0].slot;p.lot||enter349(homeId());p.q=[];const why=reason667();switch667(slot);const c=G.cars.filter(c=>c.own);return {why,name:p.f.name,id:p.id,cash:G.cash,bank:G.bank,home:homeId(),own:c.length,inv:JSON.stringify(Object.entries(G.inv).filter(v=>v[1])),trust:relation('kai').trust,mode:G.mode,lives:lives667().map(l=>l.name),kept:reload54(),debt:!!G.debt666}})()""");print('Switched',b)
 assert b['why']=='' and b['name']=='Rowan King' and b['cash']==777 and b['bank']>=1234 and b['home']==before['home'] and b['own']==before['own'] and b['inv']==before['inv'] and b['trust']>=57 and b['lives']==['Nora Vale'] and b['kept']==0 and not b['debt'],b
 c=q("(()=>{p.lot||enter349(homeId());p.q=[];switch667(lives667()[0].slot);return [p.f.name,G.cash,G.mode,G.debt666?.left,lives667()[0].name,new Set(G.cars.map(c=>c.id)).size===G.cars.length,frame54(0),localStorage.length]})()");print('Back again',c);assert c[:3]==['Nora Vale',55,'parole'] and c[4]=='Rowan King' and c[5] and c[6]==0,c
def screens():
 for t,w,h in ((False,1280,760),(True,390,844),(True,320,568)):
  pg,q=fresh(t);pg.set_viewport_size({'width':w,'height':h});q("enter349(homeId());arm660('prism');p.armed=false;G.inv={water:3,snack:2,med:1,bandage:2};G.carry.shelf={parts:1};0");fit=[]
  for v in ("show('bag')","show('family666')","show('lives667')"):
   q(f"closeAll();{v};0");pg.wait_for_timeout(150);fit.append(q("[document.documentElement.scrollWidth-innerWidth,$('panel').scrollWidth-$('panel').clientWidth,[...$('panel').querySelectorAll('button')].filter(b=>b.offsetWidth&&b.getBoundingClientRect().right>innerWidth+1&&!b.closest('.reach664')).length]"))
   if '--shots' in sys.argv:pg.screenshot(path=f"/tmp/out/s660-{w}-{len(fit)}.png")
  print(w,fit);assert all(f[0]<=0 and f[1]<=1 and f[2]==0 for f in fit),fit;pg.close()
ALL=dict(units=units,guns=guns,rob=rob,scenes=scenes,objects=objects,speed=speed,rolls=rolls)
if __name__=='__main__':
 want=[a for a in sys.argv[1:] if not a.startswith('--')] or [*ALL,'lives','screens']
 try:
  for k in want:
   if k=='screens':screens();continue
   pg,q=fresh();lives(pg,q) if k=='lives' else ALL[k](q);pg.close()
  assert not errors,errors;print('PASS ·',', '.join(want))
 finally:browser.close();pl.stop()
