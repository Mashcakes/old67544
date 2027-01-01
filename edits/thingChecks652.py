"""Individual things: papers, keys, eyewear, bags, other people's wallets and furniture; a burglary played through to the pawn shop; card and cash; weight; saves; cloth when bending; screens."""
from cityChecks349 import open_city,browser,pl,errors
import slotChecks651 as S,sys
SET=r"""window.obj652=(t,r)=>find652(t,r);window.fresh652=(inv={water:1},wear='pack')=>{set651(inv,wear);Object.assign(residentCard(),{license:33,card:1});G.bank=500;p.f.shades=false;p.f.frames=0;p.f.wrist=0;p.f.jewel=0;p.skills.body=2;burden652.at=-9;ensure652()};
window.near652=f=>{const w=furnPos(f);for(let k=0;k<16;k++){const a=k*TAU/16,q={x:w.x+Math.cos(a)*1.25,z:w.z+Math.sin(a)*1.25};if(!indoorBlocked(q.x,q.z,.2)){Object.assign(p,q);if(nearPiece550(f))return true}}Object.assign(p,{x:w.x,z:w.z+.9});return nearPiece550(f)};
window.house652=()=>places.concat(blocks).find(l=>l.private&&['residence','loft'].includes(l.template)&&l.entry&&l.id!==homeId()&&!serviceOpen(l)&&!ownerKey(l));
window.rob652=l=>{if(p.lot)exitLot();closeAll();G.heat=0;police.length=0;G.local.bolos=[];p.ride=0;Object.assign(p,coords(l.entry),{lot:''});enterLot(l.id,true);closeAll();return p.lot===l.id};0"""
def papers(q):
 r=q(r"""(()=>{const o={};fresh652();const a=open651('shelf');let car=G.cars.find(engine652);
  o.made=['id','license','bank','home'].map(t=>spot652(obj652(t))).join()+','+spot652(obj652('car',car.id));
  move651(a,'obj:'+obj652('license').id,'pocket:0');o.pocket=[spot652(obj652('license')),has652('license')];move651(a,'obj:'+obj652('license').id,'box');o.left=[has652('license'),obj652('license').at];o.save=[reload54(),has652('license')];car=G.cars.find(engine652);
  const b=open651('shelf');move651(b,'obj:'+obj652('license').id,'wallet');o.back=has652('license');move651(b,'obj:'+obj652('home').id,'wallet');o.noKeyInWallet=b.result;
  move651(b,'wallet','box');o.withWallet=[has652('id'),has652('bank')];move651(b,'boxwallet','pocket:2');residentCard().license=0;ensure652();o.revoked=!obj652('license');residentCard().license=33;
  // Keys: no start without them; a spare set only through a locksmith.
  const k='obj:'+obj652('car',car.id).id;move651(b,k,'box');closeAll();exitLot();Object.assign(car,{x:p.x+2.2,z:p.z,s:0,removed:false,stored:false,ai:false,hp:100,fuel:80});$('toast').replaceChildren();o.keyless=[keyless652(car),current()?.id==='key700'&&/Keys required/i.test($('panel').innerText)];closeAll();enterCar(car);let n=0;while(n++<80)simulate(.05);o.sat=!!car.id&&p.ride===car.id;closeAll();
  obj652('car',car.id).at=me652('pocket:1');const s=keyless652(car);o.ok=s;
  obj652('home').at='car:'+car.id+':cabin';for(const id of G.house)if(id!==p.id)G.people[id].lot='';Object.assign(p,coords(homeLot().entry));G.cash=300;enterLot(homeId());o.locked=[current()?.id,p.lot,current()?.arg.title];current().arg.fn();o.smith=[p.lot===homeId(),G.cash,has652('home')];
  const sold=car.own;car.own=false;ensure652();o.sold=!G.slots651.objs.some(x=>x.t==='car'&&x.ref===car.id);car.own=sold;ensure652();return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['made']=='wallet,wallet,wallet,pocket:1,pocket:1' and r['pocket']==['pocket:0',True] and r['left']==[False,'shelf'] and r['save']==[0,False] and r['back'] and 'Only cash and cards' in r['noKeyInWallet'] and r['withWallet']==[False,False] and r['revoked'] and r['keyless']==[True,True] and not r['sat'] and not r['ok'] and r['locked'][:2]==['confirm',''] and r['smith']==[True,205,True] and r['sold'],r
def paying(q):
 r=q(r"""(()=>{const o={};fresh652();const set=(p1,c,b)=>{things652().pay=p1;G.cash=c;G.bank=b};
  set('cash',50,500);o.off=[purse607(),spend(80,'Shop'),G.cash,G.bank];set('both',50,500);o.both=[purse607(),spend(80,'Shop'),G.cash,G.bank];set('card',50,500);o.card=[spend(80,'Shop'),G.cash,G.bank];set('card',50,30);o.split=[spend(60,'Shop'),G.cash,G.bank];set('both',50,20);o.poor=[spend(80,'Shop'),G.cash,G.bank];
  set('both',5,500);o.street=[spend(40,'Street incident · x'),G.cash,G.bank];set('card',100,500);o.joint=[jointPay(550,'Bills'),G.cash,G.bank];
  set('both',5,500);const a=open651('shelf');move651(a,'obj:'+obj652('bank').id,'pocket:0');o.cardOut=[purse607(),spend(40,'Shop')];move651(a,'obj:'+obj652('bank').id,'wallet');o.back=purse607();move651(a,'wallet','box');o.noWallet=purse607();
  fresh652();things652().pay='both';G.cash=2;G.bank=300;const shop=buy=>{};o.earn=(transact(20,'Pay',true),[G.cash,G.bank]);
  things652().pay='cash';G.cash=1000;const c=open651('shelf');c.batch='sum';c.sum652=137;move651(c,'cash:wallet','pocket:0');o.sum=[kit651().loose['pocket:0'],inWallet651(kit651())];c.sum652=99999;move651(c,'cash:pocket:0','wallet');o.sumBack=inWallet651(kit651());return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['off']==[50,False,50,500] and r['both']==[550,True,0,470] and r['card']==[True,50,420] and r['split']==[True,20,0] and r['poor']==[False,50,20] and r['street']==[False,5,500] and r['joint']==[True,50,0] and r['cardOut']==[5,False] and r['back']==505 and r['noWallet']==0 and r['earn']==[22,300] and r['sum']==[137,863] and r['sumBack']==1000,r
def bags(q):
 r=q(r"""(()=>{const o={};fresh652({water:3,parts:1,snack:2});const a=open651('ground');a.box='ground';move651(a,'bag:0','pocket:0');const cells=JSON.stringify(kit651().at.filter(e=>e.s.startsWith('bag')));
  move651(a,'pack','box');const t=G.places550.spots.at(-1);o.down=[G.carry.wear,t?.pack,{...t?.bag},{...G.inv},agree651(),a.result,G.carry.owned.includes('pack')];o.save=[reload54(),G.places550.spots.find(t=>t.pack)?.pack,frame54(0)];
  const b=open651('');b.box='spot:'+G.places550.spots.find(t=>t.pack).id;show('bag',b);const c=current().arg;c.box=b.box;move651(c,'packup:','bag');o.up=[G.carry.wear,G.inv.water,G.inv.parts,agree651(),JSON.stringify(kit651().at.filter(e=>e.s.startsWith('bag')))===cells,G.places550.spots.some(t=>t.pack)];
  // Empty bag on the floor is still there after a reload.
  fresh652({});const d=open651('ground');d.box='ground';move651(d,'pack','box');o.empty=[reload54(),G.places550.spots.filter(t=>t.pack).length];bagUp652(G.places550.spots.find(t=>t.pack));
  // Hung up at home, worn again.
  fresh652({water:2});const e=open651('shelf');move651(e,'pack','box');o.ask=current()?.id;current().arg.fn();o.hung=[G.carry.wear,storedBag('pack')];const g=open651('shelf');move651(g,'bagat:pack','bag');current().arg.fn();o.again=[G.carry.wear,agree651()];
  // Glasses off, in a pocket, on again.
  fresh652();p.f.shades=true;p.f.wrist=2;const h=open651('shelf');move651(h,'worn:eyes','pocket:0');move651(h,'worn:wrist','box');o.off=[p.f.shades,p.f.wrist,G.slots651.objs.filter(x=>worn652[x.t]).map(x=>x.t+'@'+spot652(x)+(spot652(x)?'':x.at)).join()];const q=G.slots651.objs.find(x=>x.t==='eyes');wear652('eyes',q.v);ensure652();o.on=[p.f.shades,G.slots651.objs.some(x=>x.t==='eyes')];
  // Weight.
  fresh652({});const lb=load652();G.inv={kit:3,groceries:2,parts:2};burden652.at=-9;o.weight=[+lb.toFixed(1),+load652().toFixed(1),comfort652(),strain652(),+slow652().toFixed(2)];G.inv={water:1};burden652.at=-9;o.light=[strain652(),slow652()];return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['down'][:2]==['none','pack'] and r['down'][2]=={'water':2,'parts':1,'snack':2} and r['down'][3]['water']==1 and r['down'][4]=='' and not r['down'][6] and r['save'][:2]==[0,'pack'] and r['up']==['pack',3,1,'',True,False] and r['empty']==[0,1] and r['ask']=='confirm' and r['hung']==['none','home'] and r['again']==['pack',''] and r['off'][0] is False and r['off'][1]==0 and 'eyes@pocket:0' in r['off'][2] and 'wrist@shelf' in r['off'][2] and r['on']==[True,False] and r['weight'][3] and r['weight'][4]<1 and r['light']==[False,1],r
def burglary(q):
 r=q(r"""(()=>{const o={};G.h=2;G.flags.traffic=false;let l=null,tv=null;fresh652({});for(const h of places.concat(blocks).filter(l=>l.private&&['residence','loft'].includes(l.template)&&l.entry&&l.id!==homeId()&&!serviceOpen(l)&&!ownerKey(l)).slice(0,60)){if(!rob652(h))continue;tv=roomFurniture().find(f=>['tv','stereo','radio82','tube82'].includes(f.k)&&!f.prop&&nearTry652(f));const w=G.slots651.objs.some(x=>x.t==='wallet'&&x.at.startsWith('at|'+h.id));if(tv&&w){l=h;break}exitLot()}
  if(!l)return {none:true};o.house=[l.id,tv.k,roomFurniture().length];const same=JSON.stringify(G.places550.spots.filter(t=>t.lot===l.id).map(t=>[t.fixed,t.bag]));
  o.goods=[G.places550.spots.filter(t=>t.lot===l.id).length,G.slots651.objs.filter(x=>x.at.startsWith('at|'+l.id)).map(x=>x.t).join()];
  o.key=prompts().filter(x=>x[0]==='r').map(x=>x[1]).join();show('place',{id:l.id});o.text=[/Take valuables/.test($('panel').innerText),/Search what is in reach/.test($('panel').innerText)];closeAll();const cases=G.local.log.length;
  // The wallet from its table.
  const w=G.slots651.objs.find(x=>x.t==='wallet'),[,,k,i,j,side]=w.at.split('|'),f=roomFurniture().find(f=>f.k===k&&f.i===+i&&f.j===+j);o.reach=nearTry652(f);const a=open651('piece:'+roomFurniture().indexOf(f)+':'+side);const cash0=G.cash;move651(a,'obj:'+w.id,'pocket:3');o.wallet=[spot652(w),a.result,G.local.log.length-cases,G.local.log.at(-1).kind];
  const n=w.cash;G.cash+=n;w.cash=0;const L=kit651().loose;L['pocket:0']=(L['pocket:0']||0)+n;o.cash=[G.cash-cash0===n&&n>0,agree651()];
  // Something from a drawer, once more: one burglary, not one report per drawer.
  const box=G.places550.spots.find(t=>t.lot===l.id&&itemCount(t.bag)),[bk,,tile]=box.fixed.split(':'),bf=roomFurniture().find(f=>f.k===bk&&f.i+f.j*11===+tile);o.reach2=nearTry652(bf);const b=open651('piece:'+roomFurniture().indexOf(bf)+':'+box.fixed.split(':')[3]),it=Object.keys(box.bag).find(k=>box.bag[k]>0),c0=box651(boxOf651(b)).find(e=>e.k===it).s;move651(b,c0,'bag');o.item=[G.inv[it]>0,agree651(),G.local.log.length-cases];
  // The television: both hands, slow, out to the trunk.
  G.heat=0;nearTry652(tv);const tm=sources550().find(m=>m.f===tv),count=roomFurniture().length;const t=open651(tm?tm.id:'');if(tm)move651(t,'fix:'+tv.k,'hand:r');else takeFurn652(tv);closeAll();o.lift=[!!haul652(),roomFurniture().length-count,live651('hand:r'),strain652(),agree651()];
  o.draw=[frame54(0),gl.getError()];exitLot();const car=G.cars.find(engine652);G.heat=0;Object.assign(car,{x:p.x+2.4,z:p.z,s:0,removed:false,stored:false,ai:false,cargo:null});delete car.cargo;Object.assign(p,rear664(car));const rows=[];prompt652(rows);o.prompt=rows.map(x=>x[1]).join();rows[0][2]();o.trunk=[haul652()?.k||'',G.slots651.objs.find(x=>x.t==='furn').at,loaded652(car)>0];
  o.saved=[reload54(),G.slots651.objs.find(x=>x.t==='furn')?.k,G.slots651.loot[l.id]?.gone.length];
  // Back inside: it is still gone; the rest is as it was left. After ten days it has been replaced.
  rob652(l);o.gone=[roomFurniture().some(f=>f.k===tv.k&&f.i===tv.i&&f.j===tv.j),G.places550.spots.filter(t=>t.lot===l.id).length<=o.goods[0]];exitLot();G.day+=11;rob652(l);o.replaced=roomFurniture().some(f=>f.k===tv.k&&f.i===tv.i&&f.j===tv.j);exitLot();
  // Home storage, then Pawn Kings will take it.
  const c2=G.cars.find(engine652),q=G.slots651.objs.find(x=>x.t==='furn');G.heat=0;Object.assign(p,coords(homeLot().entry),{lot:''});enterLot(homeId());q.at=me652('hands');const before=G.room.stock.length;const rr=[];prompt652(rr);o.home=rr[0]?.[1];rr[0][2]();o.stock=[G.room.stock.length-before,G.room.stock.at(-1).k,!!haul652()];o.pawn=goods249().some(v=>v.kind==='furn'&&v.k===tv.k)||tv.k;
  // Caught with somebody's things: they are taken.
  add652({t:'furn',k:'lamp',c:80,up:0,col:'',hot:l.id,at:me652('hands')});resolveCustody('x');o.seized=[!!haul652(),G.slots651.objs.some(x=>x.t==='wallet'&&on652(x)),has652('home')];return o})()""".replace('nearTry652','near652'))
 for k,v in r.items():print('  ',k,v)
 assert 'none' not in r and r['key']=='Search' and r['goods'][0]>1 and 'wallet' in r['goods'][1] and r['text']==[False,True] and r['reach'] and r['wallet'][0]=='pocket:3' and r['wallet'][2]==1 and r['wallet'][3]=='Burglary' and r['cash']==[True,''] and r['reach2'] and r['item'][0] and r['item'][1]=='' and r['item'][2]==1 and r['lift'][:4]==[True,-1,False,True] and r['lift'][4]=='' and r['draw']==[0,0] and 'trunk' in r['prompt'] and r['trunk'][0]=='' and r['trunk'][1].endswith(':trunk') and r['trunk'][2] and r['saved'][0]==0 and r['saved'][2]==1 and r['gone'][0] is False and r['replaced'] and 'home storage' in r['home'] and r['stock'][0]==1 and not r['stock'][2] and r['seized']==[False,False,True],r
def guard(q):
 r=q(r"""(()=>{const s={};restore652({objs:[{id:'a',t:'furn',k:'zzz',at:'shelf'},{id:'b',t:'furn',k:'tv',at:'evil'},{id:'<c>',t:'notes',cash:9,at:'shelf'},{id:'d',t:'wallet',n:'<b>x',cash:-4,cards:[1,{}],at:'me:'+p.id+':pocket:0'},{id:'e',t:'furn',k:'tv',at:'me:'+p.id+':hands'},{id:'f',t:'furn',k:'tv',at:'me:'+p.id+':hands'},{id:'g',t:'car',own:'ghost',at:'shelf'},null],pay:'gold',loot:{nowhere:{},home:{day:'x',gone:['tv|1|2','<']}}},s,G);return s})()""")
 print('Bad save',r);assert [o['id'] for o in r['objs']]==['d','e'] and r['objs'][0]['cash']==0 and r['pay']=='cash' and 'nowhere' not in r['loot'] and r['loot'].get('home',{}).get('gone',['tv|1|2'])==['tv|1|2'],r
def cloth(q):
 # The lowest points of a skirt, bent over: how far behind the feet do they end up?
 r=q(r"""(()=>{fresh652();rate=0;const out={},q0=clothBand;const run=(look,tilt,crouch)=>{let far=-9,low=9;clothBand=(y0,y1,...a)=>{if(y0<.72)for(let k=0;k<8;k++){const w=k*TAU/8,v=pt(a[0]*Math.sin(w),y0,a[1]*Math.cos(w));far=Math.max(far,v[2]);low=Math.min(low,v[1])}return q0(y0,y1,...a)};
   try{if(crouch)sportRig68={yaw:0,bend:.9,squat565:1,tilt:0,court:false,reach:0,walk:0,gait:0,catch:0,pass:0,shoot:0,dribble:0,block:0,kick:0,wind75:0,snap368:1,grip368:0,kind565:'stadium',ball565:{x:0,z:0,y:0}};
    humanoid({...clone(p.f),look,height:1},0,0,0,0,0,0,1,crouch?'':'wipe',false,crouch?null:{kind:'wipe',tilt,roll:0,bend:0,drop:0,u:.5,t:.5,ease:1,beat:0,move:0,action:'clean331',f:roomFurniture()[0],sit:1})}finally{clothBand=q0;sportRig68=null;hang652=null;tr()}return [+far.toFixed(2),+low.toFixed(2)]};
  for(const look of [7,9,27,48])out[look]=[run(look,0),run(look,.5),run(look,0,true)];return out})()""")
 print('Skirt, how far behind and how low: standing, wiping, crouched',r);assert all(v[1][0]<v[0][0]+.12 and v[2][0]<v[0][0]+.16 and v[1][1]<v[0][1]+.08 and v[2][1]>=.02 for v in r.values()),r
def screen():
 for touch,sizes in ((False,[(1180,770)]),(True,[(390,844),(320,568),(844,390)])):
  pg,q=open_city(touch);q(S.SET);q(SET);pg.set_default_timeout(9000)
  for w,h in sizes:
   pg.set_viewport_size({'width':w,'height':h});q("fresh652({water:3,kit:1});p.f.shades=true;open651('shelf');0");pg.wait_for_timeout(180)
   press=lambda sel:(lambda e:(e.tap() if touch else e.click()))(pg.locator(sel).first)
   press('[data-ref651^="obj:license"]');press('.acts651 button:has-text("To pocket")');a=q("spot652(find652('license'))")
   press('[data-ref651="cash:wallet"]');press('.pick651 .tabs button:has-text("Amount")');f=pg.locator('.sum652 input');f.fill('75');f.press('Tab');press('.acts651 button:has-text("To pocket")');b=q("kit651().loose['pocket:0']")
   pg.locator('.pay652 select').select_option('both');c=q("G.slots651.pay")
   press('[data-ref651="pack"]')
   if '--shots' in sys.argv:pg.screenshot(path=f'/tmp/out/things-{w}.png')
   r=q("[fit349(),[...$('panel').querySelectorAll('.slim651 span,.worn651 b')].filter(e=>e.scrollWidth>e.clientWidth+1&&!getComputedStyle(e).textOverflow.includes('ellipsis')).length,agree651()]");print(w,h,a,b,c,r);assert a=='pocket:0' and b==75 and c=='both' and r[0]<=0 and r[1]==0 and r[2]=='',(w,h,a,b,c,r)
  pg.close()
if __name__=='__main__':
 try:
  pg,q=open_city();pg.set_default_timeout(120000);q(S.SET);q(SET);papers(q);paying(q);bags(q);guard(q);cloth(q);burglary(q);pg.close();screen();assert not errors,errors;print('PASS · papers, keys, card, bags, eyewear, weight, burglary, saves, cloth, screens')
 finally:browser.close();pl.stop()
