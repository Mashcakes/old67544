"""Stages 670-671: nothing on a driveway, home garage in and out by both moved driveways, old saves, one panel size in every state, the light between speed and limit, warning lamps by car, key reminder with real F key, Easy drive color."""
from cityChecks349 import open_city,browser,pl,errors
import pursuitChecks648 as K,sys
def kerb(q):
 r=q(r"""(()=>{const o={bad:[],stops:0,lamps:[]},every=[...new Set(solidGrid.flat().filter(Boolean))];for(const b of aprons){const w=b.width216/2,z0=Math.min(b.front,b.curb),z1=Math.max(b.front,b.curb);
  for(const l of places)if(l.id.startsWith('bus')&&Math.abs(l.z-b.curb)<8){const [a,c]=stopSpan670(l);if(b.x+w>a&&b.x-w<c)o.stops++;const g=Math.abs(bay134(hubId134(l)).q.x-b.x)-w;if(g<-2)o.bad.push([l.id,b.lot,+g.toFixed(1)])}
  for(const s of every)if(s.h>1.5&&Math.abs(s.x-b.x)<w-1.2+s.w/2&&s.z+s.d/2>z0+.8&&s.z-s.d/2<z1-.05&&s.w<9)o.bad.push([b.lot,+s.x.toFixed(1),+s.z.toFixed(1),+s.w.toFixed(1)])}
  o.n=aprons.length;o.moved=aprons.filter(b=>b.was670!=null).map(b=>[b.lot,b.x-b.was670]);o.poles=every.filter(s=>s.h===5.92).length;o.dup=cityLamps.filter((a,i)=>cityLamps.some((c,j)=>j>i&&dist(a,c)<1)).length;return o})()""")
 print('Driveways',r);assert r['bad']==[] and r['stops']==0 and len(r['moved'])==2 and r['n']==434 and r['dup']==0,r
 for lot,dx in r['moved']:
  g=q(r"""((id,dx)=>{const o={},l=L[id];closeAll();p.q=[];p.ride=0;G.property.deeds[id]='house';G.property.home=id;applyTitles();publicRoomsReset();const b=l.apron,c=G.cars.find(c=>c.own);G.flags.traffic=false;for(const x of G.cars.slice())if(x!==c&&dist(x,b)<40)G.cars.splice(G.cars.indexOf(x),1);
   Object.assign(c,{type:0,x:b.x,z:b.z,a:b.a+PI,s:0,stored:false,removed:false,hp:100,fuel:90});o.free=!blockedAt(c,b.x,b.z,b.a+PI);o.home=homeBay(c);o.rule=JSON.stringify(drivewayRule(c));o.at=homeLot().id===id;
   if(p.lot)exitLot();Object.assign(p,freeFoot(sideSpot(c,-1)),{lot:''});sitIn(c);closeAll();const go=(k,t)=>{for(const z of ['w','s','a','d',' '])key[z]=k.includes(z);for(let i=0;i<t*20;i++){simulate(.05);if(ui.length)closeAll()}resetKeys()};const z0=c.z;o.z=[];p.limiter=true;go('w',2.2);o.out=Math.abs(c.z-z0);o.hp=c.hp;const d1=c.z;go(' ',1);go('s',1.9);o.back=Math.abs(c.z-d1);o.hp2=c.hp;c.s=0;
   // an old save with the car where the garage used to be
   Object.assign(c,{x:b.x-dx,z:b.z,a:b.a+PI,s:0});p.ride=0;Object.assign(p,freeFoot({x:b.x+5,z:b.z}));follow670(G);o.follow=Math.abs(c.x-b.x)<.01;o.gl=frame54(0);return o})(%r,%s)"""%(lot,dx));print(' ',lot,dx,g)
  assert g['free'] and g['home'] and g['rule']=='{}' and g['at'] and g['out']>4 and g['hp']==100 and g['back']>3 and g['hp2']==100 and g['follow'] and g['gl']==0,g
STATES=r"""window.size671=()=>{hudTimer=0;updateHUD();const b=$('speed').getBoundingClientRect(),bad=[];for(const e of $('speed').querySelectorAll('.lamp671,.signal671 svg,.signal671 small,.read644 strong,.read644 small span,.road-limit,.fuel645 b,.mode645 b')){const r=e.getBoundingClientRect();if(r.width&&(r.left<b.left-.6||r.right>b.right+.6||r.bottom>b.bottom+.6||r.top<b.top-.6))bad.push(e.className||e.tagName)}
  const R=s=>$('speed').querySelector(s)?.getBoundingClientRect(),hit=(a,b)=>a&&b&&a.width&&b.width&&a.left<b.right-.5&&b.left<a.right-.5&&a.top<b.bottom-.5&&b.top<a.bottom-.5;for(const [a,b] of [['.signal671 svg','.read644 strong'],['.signal671 small','.read644 strong'],['.signal671 small','.read644 small'],['.signal671 small','.road-limit'],['.signal671 svg','.dials644 .low9'],['.tells671','.road-limit'],['.tells671','.fuel645']])if(hit(R(a),R(b)))bad.push(a+' over '+b);const g=R('.signal671 svg');for(const t of $('speed').querySelectorAll('.dials644 text'))if(hit(g,t.getBoundingClientRect()))bad.push('signal over '+t.textContent);return [+b.width.toFixed(1),+b.height.toFixed(1),bad]};
 window.lamp671=()=>{hudTimer=0;updateHUD();return [...document.querySelectorAll('#speed [data-lamp671]')].map(e=>e.dataset.lamp671).join()};0"""
def sizes():
 for t,w,h in ((False,1440,900),(False,1180,770),(True,390,844),(True,320,568),(True,844,390)):
  pg,q=open_city(t);pg.set_viewport_size({'width':w,'height':h});pg.set_default_timeout(120000);q("closeAll();if(p.lot)exitLot();0");q(K.SKID);q(STATES)
  r=q(r"""(()=>{const out=[],keep=[lightAhead,roadBadge];for(const ty of [0,10,30,27,41,39,38,11,21]){const S=new Set(),bad=[];go648(ty,street648(),[['',.1]]);rate=0;const c=car();c.build.lamps='on';const see=(n,f)=>{f();const z=size671();S.add(z[0]+'x'+z[1]);if(z[2].length)bad.push(n+' '+z[2].join())};
   const li=(k,d,no,stop)=>{lightAhead=()=>{if(want671)Object.assign(want671,{k,d,no,stop:stop||''});return '<div class="light-ahead">x</div>'}};
   see('none',()=>{lightAhead=()=>'';roadBadge=()=>''});see('red',()=>li(0,44,true));see('green',()=>li(2,8));see('stop',()=>li(-1,30,false,'STOP'));see('road',()=>{roadBadge=()=>'<div class="light-ahead">SR 88 · Harbor Interchange · 1.2 mi</div>'});
   see('sport',()=>{p.limiter=false;roadBadge=()=>''});see('fast',()=>{c.s=48});see('worst',()=>{Object.assign(c,{hp:9,service:3,fuel:3,hazards:true,bag385:true});driving.secure=false;driving.gear='park'});see('off',()=>{driving.off=true});
   see('leaving',()=>{driving.off=false;c.s=0;exchange={wheel284:true,c,kind:'drop',time:.4,duration:1.04,side:-1};c.door=.6});exchange=null;c.door=0;p.limiter=true;delete c.bag385;c.hazards=false;out.push([ty,[...S],bad])}[lightAhead,roadBadge]=keep;return out})()""")
  print(w,h,r);assert all(len(x[1])==1 and x[2]==[] for x in r),(w,h,r)
  if '--shots' in sys.argv:
   q("go648(0,street648(),[['',.1]]);rate=0;p.limiter=true;rig(car()).mode='sport';Object.assign(car(),{hp:40,service:14,fuel:9});window.LA=lightAhead;lightAhead=()=>{if(want671)Object.assign(want671,{k:0,d:36,no:false,stop:''});return '<div>x</div>'};hudTimer=0;updateHUD();0");pg.wait_for_timeout(100);pg.screenshot(path=f'/tmp/out/dash-{w}.png',clip=pg.locator('#speed').bounding_box())
  pg.close()
def lamps(q):
 r=q(r"""(()=>{const o={};const at=(ty,f={},d={})=>{go648(ty,street648(),[['',.1]]);rate=0;const c=car();delete c.rubber295;delete c.panels290;driving.elapsed=9;Object.assign(c,{hp:100,service:100,fuel:90,s:0,slip:0},f);Object.assign(driving,d);return lamp671()};
  o.fine=[0,10,27,32,39,41,48,11,20].map(t=>at(t)).join('|');o.engine=at(0,{hp:40});o.ev=at(27,{hp:40});o.old=at(39,{hp:40});o.hot=at(0,{hp:15});o.belt=at(0,{},{secure:false});o.fuel=[at(0,{fuel:8}),at(27,{fuel:8})];o.oil=[at(0,{service:25}),at(27,{service:25})];o.brake=at(27,{service:8});o.neutral=at(21,{},{gear:'neutral'});o.glow=[at(11,{},{elapsed:.2}),at(0,{},{elapsed:.2})];o.slide=[at(49,{s:15,slip:.3}),at(39,{s:15,slip:.3})];
  o.tire=[0,37].map(t=>{at(t);const c=car();set295(c)[0].air=.2;c.rubber295[0].leak=0;return lamp671()});delete car().rubber295;const bike=at(22);o.bike=bike;return o})()""");print('Lamps',r)
 assert set(r['fine'].replace('|',''))==set() and r['engine']=='engine' and r['ev']=='ev' and r['old']=='temp' and r['hot']=='temp,engine' and r['belt']=='belt' and r['fuel']==['fuel','charge'] and r['oil']==['oil',''] and 'brake' in r['brake'] and r['neutral']=='neutral' and r['glow']==['glow',''] and r['slide']==['slide',''] and r['tire'][0]=='tire' and r['tire'][1]=='' and r['bike']=='',r
 r=q(r"""(()=>{const o={};go648(49,street648(),[['',.1]]);rate=0;const c=car(),m=modes502(c);o.modes=m;const see=()=>{hudTimer=0;updateHUD();const e=$('speed').querySelector('.mode645 span');return e&&[e.textContent,getComputedStyle(e).color,e.className]};const rb=roadBadge;roadBadge=()=>'';for(const id of ['normal',...m.filter(k=>['sport','eco'].includes(k))]){rig(c).mode=id;p.limiter=true;const on=see();p.limiter=false;o[id]=[on,see()]}p.limiter=true;rig(c).mode='normal';roadBadge=()=>'<div>Alley · yield</div>';const pn=performance.now;performance.now=()=>3500;o.road=see();
 // Stage 675 moved the road next to the map. Only damage cycles with the mode.
 o.street=[...$('pocket675').querySelectorAll('.place675 b,.place675 small')].map(n=>n.textContent);
 c.hp=67;o.damage=see();performance.now=()=>6500;o.back=see();performance.now=pn;roadBadge=rb;return o})()""");print('Mode color',r)
 g=r['normal'][0][1]
 for k in ('sport','eco'):
  if k in r:assert r[k][0][1]==g and 'easy645' in r[k][0][2] and r[k][1][1]!=g and r[k][0][0]==r[k][1][0] and r[k][0][0]!='Easy drive',r
 assert ('sport' in r or 'eco' in r) and r['street']==['Alley','yield'] and r['road'][0]==r['back'][0]=='Easy drive' and r['damage'][0]=='Damage 33%',r
def light(q):
 r=q(r"""(()=>{const o={n:0,seen:{}};G.flags.traffic=true;for(let i=-6;i<8;i++)for(let j=-6;j<7;j++)for(const d of [0,1,2,3]){const l=roadLeg(i,j,d);if(!l||frontage88.has(l.key))continue;const q=lanePoint(l,SPAN-34,3.25),c=G.cars.find(c=>c.own);Object.assign(c,{x:q.x,z:q.z,a:l.a,s:4,removed:false,stored:false,type:0});delete c.deck88;p.ride=c.id;controlsFor(c);const h=lightAhead(c),v=light671(c),s=signal671(c);if(!!h!==!!v)o.miss=(o.miss||0)+1;if(!v)continue;o.n++;const k=v.stop||['Red','Yellow','Green'][v.k];o.seen[k]=(o.seen[k]||0)+1;const old=/>(Red|Amber|Green|STOP|Yield)/.exec(h)[1].replace('Amber','Yellow');if(old!==k)o.bad=[old,k];if(!s.includes(k==='STOP'?'Stop sign':k))o.text=k}want671=null;return o})()""");print('Light ahead',r);assert r['n']>150 and 'miss' not in r and 'bad' not in r and 'text' not in r and len(r['seen'])>=3,r
def keys(pg,q):
 q("window.cues=[];const c0=Sound.cue440;Sound.cue440=(k,...a)=>{cues.push(k);return c0.call(Sound,k,...a)};0")
 def out(ty,off,js=''):
  q("(()=>{closeAll();exchange=null;p.ride=0;go648(%d,street648(),[['',.1]]);G.flags.traffic=false;const c=car();Object.assign(c,{s:0,hp:100,service:100,fuel:90});c.stolen=false;driving.off=%s;%s;cues.length=0;rate=0})();0"%(ty,off,js));pg.keyboard.press('f')
  return q(r"""(()=>{const c=G.cars.find(c=>c.own),o=[];for(let i=0;i<60;i++){simulate(.05);if(ui.length)closeAll();if(p.ride){const l=lamp671();if(l&&o.at(-1)?.[0]!==l)o.push([l,$('speed').querySelector('.mode645').innerText])}}return [o,cues.filter(k=>k==='chime').length,p.ride,cues.join()]})()""")
 a=out(46,'false');b=out(0,'false');c=out(0,'true');d=out(27,'false');e=out(0,'false','c.stolen=true');f=out(21,'false');print('Door',a,b,c[:3],d[:3],e[:3],f[:3])
 assert a[1]==1 and any('key' in x[0] and 'door' in x[0] and 'ignition' in x[1] for x in a[0]) and a[2]==0 and b[1]==1 and any('fob' in x[0] for x in b[0]) and c[1]==0 and c[2]==0 and any('door' in x[0] and 'fob' not in x[0] for x in c[0]) and d[1]==1 and e[1]==0 and f[1]==0
 # boarding again does not ring, and the sound exists for each kind of car
 g=q("(()=>{const c=G.cars.find(c=>c.own);cues.length=0;c.type=0;p.ride=0;Object.assign(p,freeFoot(sideSpot(c,-1)));wheelDoor284(c,true);for(let i=0;i<80;i++){simulate(.05);if(ui.length)closeAll()}return [p.ride===c.id,cues.includes('chime'),cues.includes('open')]})()");print('Back in',g);assert g==[True,False,True]
if __name__=='__main__':
 want=[a for a in sys.argv[1:] if not a.startswith('--')] or ['kerb','lamps','light','keys','sizes']
 try:
  for k in want:
   if k=='sizes':sizes();continue
   pg,q=open_city();pg.set_default_timeout(200000);q("closeAll();if(p.lot)exitLot();0");q(K.SKID);q(STATES);keys(pg,q) if k=='keys' else {'kerb':kerb,'lamps':lamps,'light':light}[k](q);pg.close()
  assert not errors,errors;print('PASS ·',', '.join(want))
 finally:browser.close();pl.stop()
