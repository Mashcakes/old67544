"""Stages 654-659: Q horn and siren, siren sounds, throttle with handbrake, burnouts, 180s, wear, lamps, drivers' habits, map categories, what police information shows, plates, bandages, the bay. Real keys and clicks where a player would use them."""
from cityChecks349 import open_city,browser,pl,errors
import pursuitChecks648 as K,sys
def keys(q,pg):
 q("""(()=>{G.flags.traffic=false;const c=G.cars.find(c=>c.own);go648(0,street648(),[['',.1]]);rate=0;camHold=0;closeAll();hold593=null})();0""")
 pg.keyboard.down('q');pg.wait_for_timeout(60);a=q("[!!hold593,horn593(car()),physicalInputs.get('q'),boundTo('@left654')]");pg.keyboard.up('q');q("tick593();0");b=q("!!hold593")
 pg.keyboard.press('e');e=q("!!hold593");y=q("camYaw");q("opt.bindings={'@left654':'f4'};rebuildBindings();0");pg.keyboard.down('F4');q("rate=1;for(let i=0;i<10;i++)simulate(.05);rate=0;0");y2=q("camYaw");pg.keyboard.up('F4')
 q("key.q=true;for(let i=0;i<10;i++)simulate(.05);key.q=false;0") ;q("opt.bindings={};rebuildBindings();const c=car();c.type=11;c.engine289=false;driving.warning559={bar:0,tone:'',until:0};0")
 pg.keyboard.press('q');q("tick593();0");s=q("driving.warning559.tone");print('Q',a,b,'E sounds',e,'left',round(y-y2,2),'siren',s)
 assert a==[True,True,'q',''] and not b and not e and y2!=y and s
 r=q("""(()=>{const c=car(),f=(t,e)=>{const o=[];c.engine289=e;for(let i=0;i<200;i++)o.push(tone559(c,t,i*.05,80).hz);return o},A=f('ambulance',false),F=f('fire',true),P=f('yelp',true),sw=o=>{let n=0;for(let i=2;i<o.length;i++)if((o[i]-o[i-1])*(o[i-1]-o[i-2])<0)n++;return n};c.engine289=false;return [Math.min(...A),Math.max(...A),sw(A),Math.min(...F),Math.max(...F),sw(F),P.filter(h=>h===233).length].map(Math.round)})()""")
 print('Ambulance lo hi turns, engine lo hi turns, horn',r);assert r[1]>1400 and r[4]<1200 and r[3]<320 and r[6]>40
def handling(q):
 r=q(r"""(()=>{const o={},T=(ty,easy,plan,s,more)=>{go648(ty,street648(),[['',.05]],{s,...more});const c=car();c.s=s;p.limiter=easy;let t=0,a=c.a,sm=0;for(const [k,d] of plan){for(const z of ['w','s','a','d',' '])key[z]=k.includes(z);for(let i=0;i<d*(more?.hz||20);i++){simulate(1/(more?.hz||20));if(ui.length)closeAll();t+=ad(a,c.a);a=c.a;sm=Math.max(sm,vapor539.length)}}resetKeys();p.limiter=true;const l=(c.rubber295||[]).map(t=>+t.life.toFixed(1));delete c.rubber295;return [Math.round(Math.abs(t)*57.3),+c.s.toFixed(1),sm,l,+c.slip.toFixed(2)]};
  for(const [n,ty] of [['fwd',0],['rwd',30],['awd',10],['truck',4],['ev',27]]){o[n]=[T(ty,false,[['d ',2.6]],20),T(ty,true,[['d ',2.6]],20),T(ty,false,[['w ',2]],10),T(ty,false,[[' ',2]],10),T(ty,true,[['w ',2.5]],0),T(ty,true,[['w ',2.5],['w',3]],0)]}
  o.hz=[T(30,false,[['d ',2.6]],20,{hz:60}),T(30,false,[['d ',2.6]],20,{hz:144})];o.weak=T(3,true,[['w ',2.5]],0);o.calm=T(0,true,[['wd',2]],12);o.away=T(0,false,[['d ',2.6],['',1],['w',4]],20);o.long=T(30,false,[['w ',34]],0);return o})()""")
 for k,v in r.items():print('  ',k,v)
 for k in ('fwd','rwd','awd','truck','ev'):
  a=r[k];assert 150<a[0][0]<215 and 140<a[1][0]<215 and a[2][1]>a[3][1]+1 and a[4][2]>20 and abs(a[4][1])<1 and a[5][1]>5,(k,a)
 f,b=r['fwd'][4][3],r['rwd'][4][3];assert f[0]<97 and f[2]==100 and b[2]<97 and b[0]==100
 assert all(150<v[0]<215 for v in r['hz']) and r['calm'][2]==0 and abs(r['calm'][4])<.3 and r['away'][1]>5 and min(r['long'][3])<25,r
def lamps(q,pg):
 q("(()=>{const c=G.cars.find(c=>c.own);go648(0,street648(),[['',.1]]);rate=0;night=0;Object.assign(c,{hp:100,service:100,fuel:80});closeAll();hudTimer=0;updateHUD()})();0")
 def row():q("hudTimer=0;updateHUD();0");return q("[blinking(car()),!!car().hazards,rig(car()).lamps||'auto',!!car().high650,p.limiter!==false,document.querySelectorAll('.tells671 svg').length]")
 out=[row()]
 for k in ('left','left','right','hazard','lamps','high'):pg.locator(f'[data-tell656={k}]').click();out.append(row())
 q("Object.assign(car(),{hp:30,service:10,fuel:5});0");out.append(row());tone=q("[$('speed').dataset.tone,$('speed').dataset.skin]");q("p.limiter=false;hudTimer=0;updateHUD();0");tone.append(q("$('speed').dataset.tone"));print('Lamps',out,tone)
 assert out[1][0]==-1 and out[2][0]==0 and out[3][0]==1 and out[4][1] and out[5][2]=='on' and out[6][3] and all(o[4] for o in out) and out[7][5]>=out[0][5]+3 and tone[0]=='easy' and tone[2]!='easy'
 r=q("(()=>{const n=[0,0,0,0];for(let i=1;i<3000;i++)n[quirk656({id:i,ai:true,type:0})]++;const c={id:0,ai:true,type:0,a:0};while(quirk656(c)!==1)c.id++;setTurn(c,1);const no=blinking(c);while(quirk656(c)!==0)c.id++;setTurn(c,1);return [n,no,blinking(c),quirk656({id:c.id,ai:true,type:8})]})()");print('Habits',r);assert r[1]==0 and r[2]==1 and r[0][0]>2200 and all(r[0][1:])
def maps(q):
 r=q("""(()=>{closeAll();const n={};for(const k of ['motors',...Object.keys(autos656).slice(0,4)]){openMap();switchMap(k);n[k]=[serviceStops().filter(l=>matchesService(l,k)).map(l=>auto656(l)),$('panel').querySelectorAll('.autos656 button').length,$('panel').querySelector('.autos656 .selected')?.innerText.trim()]}openMap();return n})()""");print({k:[len(v[0]),sorted(set(v[0])),v[1],v[2]] for k,v in r.items()})
 for k in list(r)[1:]:assert r[k][0] and set(r[k][0])=={k} and r[k][1]==6 and r[k][2]
def police(q):
 r=q("""(()=>{closeAll();const o={},c=G.cars.find(c=>c.own),d=makeCar(nextCarId(),2,c.x+9,c.z,0,'#123456',true);G.cars.push(d);d.own=true;p.ride=0;G.local.bolos.length=0;delete G.known637;const b={id:900,kind:'Hit and run',area:'Downtown',person:'',at:now(),until:now()+48,level:2,carId:c.id,outfit:null,vehicle:'x'};G.local.bolos.push(b);
  const m=mind637();m.read=[{id:900,kind:b.kind,until:b.until,car:c.id,by:'car'}];m.plate=now();m.plateCar=c.id;const see=a=>facts637(a).map(v=>v[1]);o.foot=see();p.ride=c.id;o.inIt=see();p.ride=d.id;o.other=see();p.ride=0;o.all=see(true).length;
  o.early=[ran657(b),followsNotice(b)];b.at-=2;if(p.lot)exitLot();Object.assign(p,freeFoot(coords(L.library.entry)));o.away=[ran657(b),followsNotice(b)];Object.assign(p,freeFoot(coords(homeLot().entry)));o.home=followsNotice(b);c.stolen=true;o.stolen=followsNotice(b);c.stolen=false;
  next657=0;tick657();o.soon=!!m.letter;b.at-=6;next657=0;tick657();o.letter=m.letter?.plate===plate62(c);p.ride=c.id;o.told=see().some(s=>s.includes('asked about plate'));p.ride=0;const was=JSON.stringify(m.letter);o.save=[reload54(),JSON.stringify(mind637().letter)===was,mind637().read[0].car===c.id];return o})()""")
 print('Police',r);assert r['foot']==[] and len(r['inIt'])==2 and r['other']==[] and r['all']>=2 and r['early']==[False,False] and r['away']==[True,False] and r['home'] and not r['stolen'] and not r['soon'] and r['letter'] and r['told'] and r['save']==[0,True,True],r
def care(q,pg):
 r=q("""(()=>{closeAll();const o={};G.cash=500;G.inv={water:1};const b=body120(p);delete recordOf(p).care;for(const v of b.parts)Object.assign(v,{pain:0,dress:0,loss:false});b.parts[2].pain=60;b.parts[4].pain=50;p.hp=60;const heal=()=>{const a=b.parts[2].pain;rehabClock120(p,1,false);const d=a-b.parts[2].pain;b.parts[2].pain=a;return +d.toFixed(3)};
  o.bare=heal();G.inv.bandage=1;useItem('bandage');o.used=[G.inv.bandage||0,b.parts[2].dress>now(),b.parts[4].dress>now(),Math.round(p.hp)];o.wrapped=heal();const leg=legPain120(p);G.inv.pills=2;useItem('pills');useItem('pills');o.pills=[G.inv.pills,+(legPain120(p)/leg).toFixed(2)];G.inv.med=1;useItem('med');o.kit=[G.inv.med||0,b.parts[4].dress>now()];
  b.parts[2].dress=0;b.parts[2].pain=0;b.parts[4].pain=0;G.inv.bandage=1;useItem('bandage');o.waste=G.inv.bandage;b.parts[3].pain=40;b.parts[3].dress=now()+5;o.save=[reload54(),Math.round(recordOf(p).body120.parts[3].dress-now())];const h=recordOf(p).body120;h.parts[3].dress=0;G.inv.bandage=2;show('health',{tab:'regions',area120:3});return o})()""")
 pg.locator('#panel button',has_text='Use a bandage').click();r['body']=q("[G.inv.bandage,recordOf(p).body120.parts[3].dress>now()]");r['shop']=q("['clinic','bodega','market'].every(k=>shopList(k).includes('bandage'))")
 r['bag']=q("(()=>{closeAll();show('bag');const t=$('panel').innerText;return ['Tailoring','Gear & licenses','Pantry','Laundry','Alterations'].filter(k=>t.includes(k))})()")
 r['phone']=q("(()=>{closeAll();return pocketCatalog().some(e=>e[1]==='Wallet')})()");q("show('wallet659');0");r['wallet']=q("[$('panel').innerText.includes('Gear & licenses'),$('panel').querySelectorAll('button').length]")
 pg.locator('#panel button',has_text='Documents').first.click();r['docs']=q("current().id");q("closeAll();0")
 print('Care',r);assert r['wrapped']>r['bare']*2 and r['used'][:3]==[0,True,False] and r['pills']==[1,.5] and r['kit']==[0,True] and r['waste']==1 and r['save']==[0,5] and r['body']==[1,True] and r['shop'] and r['bag']==[] and r['phone'] and r['wallet'][0] and r['docs']=='credentials',r
def bay():
 for touch,w,h in ((False,1180,770),(False,1440,900),(True,390,844),(True,320,568),(True,844,390)):
  pg,q=open_city(touch);pg.set_viewport_size({'width':w,'height':h});pg.set_default_timeout(20000);q("closeAll();if(p.lot)exitLot();0");q(K.SKID)
  q("(()=>{G.flags.traffic=false;G.flags.autonomy=false;G.cash=9000;const c=G.cars.find(c=>c.own),l=L.paint.entry;Object.assign(c,freeFoot({x:l.x,z:l.z}),{type:30,s:0,hp:60,service:22,tune:0,removed:false,stored:false,col:'#c44845'});delete c.build;sitIn(c);closeAll();Object.assign(p,coords(c));rate=1;simulate(.05);handleKey('e');for(let i=0;i<120&&!ui.length;i++)simulate(.05);if(bay658)bay658.start=-99})();0")
  assert q("current()?.id")=='bay658',(w,h)
  tap=lambda l:l.tap() if touch else l.click()
  tap(pg.locator('.swatch658 button').nth(1));a=q("[current().arg.col,G.cars.find(c=>c.own).col]");tap(pg.locator('#panel .foot .btn.primary, #panel .primary').last);tap(pg.locator('#panel button',has_text='Approve'));q("for(let i=0;i<900&&!ui.length;i++)simulate(.05);0")
  b=q("[current()?.id,G.cars.find(c=>c.own).col,G.cash]");tap(pg.locator('.tabs658 button',has_text='Engine'));n=q("[...document.querySelectorAll('.part658')].length");y=q("bay658.yaw");s=pg.locator('#stage658').bounding_box();pg.mouse.move(w*.5,s['y']+s['height']*.35);pg.mouse.down();pg.mouse.move(w*.7,s['y']+s['height']*.35,steps=4);pg.mouse.up();y2=q("bay658.yaw")
  fit=q("[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('#panel .foot .btn,.tabs658 button.on')].every(b=>{const r=b.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight}),gl.getError()]")
  if '--shots' in sys.argv:pg.screenshot(path=f'/tmp/out/bay-{w}.png')
  tap(pg.locator('.tabs658 button',has_text='Service'));tap(pg.locator('.part658',has_text='Collision'));tap(pg.locator('#panel button',has_text='Approve'));q("for(let i=0;i<900&&!ui.length;i++)simulate(.05);0");c=q("[G.cars.find(c=>c.own).hp,current()?.id]");tap(pg.locator('#panel button',has_text='Drive out'));print('Bay',w,h,a,b,n,round(y2-y,2),fit,c)
  assert a==['#3b6896','#c44845'] and b[0]=='bay658' and b[1]=='#3b6896' and b[2]<9000 and n==4 and abs(y2-y)>.2 and fit[0]<=0 and fit[1] and fit[2]==0 and c==[100,'bay658'] and not q("ui.length"),(w,h);pg.close()
if __name__=='__main__':
 try:
  pg,q=open_city();pg.set_default_timeout(200000);q("closeAll();if(p.lot)exitLot();0");q(K.SKID);keys(q,pg);lamps(q,pg);maps(q);police(q);care(q,pg);pg.close();pg,q=open_city();pg.set_default_timeout(200000);q("closeAll();if(p.lot)exitLot();0");q(K.SKID);handling(q);pg.close();bay();assert not errors,errors;print('PASS · keys, sirens, handling, lamps, habits, map, police facts, plates, care, bay')
 finally:browser.close();pl.stop()
