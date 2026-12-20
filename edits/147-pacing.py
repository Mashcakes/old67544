# The three late-added encounters were only installed after opening the phone.
# Initialise them once, before the first public street tick in a fresh game.
encounters147=src[1575].split('function pocketCatalog(){\n')[1]
encounters147=encounters147[:encounters147.index('});')+3]
edit(1576,encounters147,'')
after(2432,encounters147)
# A blocked sidewalk used to sort the entire queue and scan the whole fleet
# at each sample, even during an NPC's routine commute.
section(2924,'function footSegment(', 'function walkToward(',part('path147.js'))
edit(2924,'if(!a.path?.length||!a.endPath||dist(a.endPath,goal)>1.14||worldTime>a.pathTime){a.path=footPath(a,goal,a.lot);a.endPath={x:goal.x,z:goal.z};a.pathTime=worldTime+1.17}', '''const moved=!a.endPath||dist(a.endPath,goal)>1.14;
 if(moved||worldTime>=a.pathTime||!a.path?.length){
  if(!moved&&a!==p&&!a.path?.length&&a.recheck147>worldTime){a.motion=0;return true}
  const path=footPath(a,goal,a.lot,a!==p);
  if(!path){a.motion=0;return true}
  a.path=path;a.endPath={x:goal.x,z:goal.z};a.pathTime=worldTime+1.17;
  a.recheck147=!path.length?worldTime+.61:0
 }''')
edit(1169,'walkToward(a,dest,dt,speed,.15);','walkToward(a,dest,dt,speed,.15);if(paths147.has(a))return true;')
edit(1169,'function finishJourney65(a){','function finishJourney65(a){\n paths147.delete(a);')
# Reuse the spatial hash across resident motion, not only traffic. Nearby
# cab movements continue to update the index through moveVehicle.
edit(1169,'function residentMotion(dt){','''function residentMotion(dt){
 if(indexed139)return motion147(dt);
 try{index139(true);motion147(dt)}finally{clear139()}
}
function motion147(dt){''')
# Keep the old flat, portable JSON schema and the exact same slot names.
# Generated drivers are reproducible. A unique driver or an edited appearance
# must always round-trip, including older saves with a different seed.
edit(2842,'if(c.driver)return c.driver;let rr=rng(G.seed*5+1337*c.id)', '''if(c.driver)return c.driver;
 const f=c.driver=seedDriver147(c,G.seed);factory147.set(f,JSON.stringify(f));return f
}
function seedDriver147(c,seed){
 let rr=rng(seed*5+1337*c.id)''')
edit(2842,"c.driver=profile({name:(off?'Officer '","return profile({name:(off?'Officer '")
edit(2842,"accent:off?'#eab452':'#e8b072'}});return c.driver", "accent:off?'#eab452':'#e8b072'}})")
edit(1071,'if(v.driver)c.driver=profile(v.driver);', '''if(v.driver){c.driver=profile(v.driver);factory147.set(c.driver,JSON.stringify(seedDriver147(c,g.seed)))}''')
edit(668,'memory.set(k,v);try{localStorage.setItem(k,v);return true}catch(e){return false}', '''try{localStorage.setItem(k,v);if(v.length>32768)memory.delete(k);else memory.set(k,v);return true}catch(e){memory.set(k,v);return false}''')
source147='\n'.join(src[1096:1098]).replace('cars:saveFleet()','cars:saveFleet().map(savedCar147)').replace('q:[],path:null','q:[],path:null,recheck147:undefined')
before(1095,part('save147.js')+'\nfunction encode147(){\n'+source147+'\nreturn JSON.stringify(raw)\n}')
setlines(1097,1099,'''if(slot===AUTO)cancel147();
let ok;
try{ok=commit147(slot,encode147())}catch{toast('Could not save. Your previous save is intact.','var(--red)');return false}
if(!quiet)toast(ok?'Game saved.':'Saved for this session. Browser storage is unavailable.',ok?'var(--green)':'var(--gold)');saveTimer=0;return true''')
edit(1568,'JSON.stringify({...G,profile:main().f,savedAt:Date.now()})','encode147()')
edit(1498,'G.over=\'\';shot95=null;', "cancel147();lastWrite147=-Infinity;warned147=false;G.over='';shot95=null;")
for n in (2421,2423,2990):
 edit(n,'if(saveTimer>35&&!G.over)saveGame(AUTO,true)' if n!=2990 else 'if(saveTimer>35&&!G.heat&&!G.over)saveGame(AUTO,true)', 'if(saveTimer>35&&!G.over)queueSave147()' if n!=2990 else 'if(saveTimer>35&&!G.heat&&!G.over)queueSave147()')
# Repainting identical inline icons and bars every 80 ms created thousands
# of short-lived nodes. Keep the existing targets, buttons and refresh rate.
before(3011,'''function paint147(id,markup){
 const el=$(id);if(el.hud147===markup)return;
 el.innerHTML=markup;el.hud147=markup
}
function label147(id,value){const el=$(id);if(el.textContent!==value)el.textContent=value}''')
def hud147(n,k,ending=';',text=False):
 prefix="$('"+k+"')."+('textContent=' if text else 'innerHTML=')
 expr=src[n-1].split(prefix,1)[1].split(ending,1)[0]
 edit(n,prefix+expr,('label147' if text else 'paint147')+"('"+k+"',"+expr+")")
for n,k in [(3013,'status'),(3015,'stars'),(3017,'equip'),(3018,'vitals'),(3019,'mood'),(3020,'speed'),(3032,'helpbar'),(1475,'car-dials')]:hud147(n,k)
edit(3023,"$('objective').innerHTML=", "paint147('objective',")
edit(3023,'${usDistance44(d)}</div>`;', '${usDistance44(d)}</div>`);')
hud147(1475,'console44','\n')
for n,k in [(3015,'money'),(3016,'wanted'),(3021,'radio')]:hud147(n,k,text=True)
edit(2105,"$('speed').innerHTML='<strong>'", "$('speed').hud147=null;$('speed').innerHTML='<strong>'")
edit(1418,'${cl(num(v),0,100)}%', '${Math.round(cl(num(v),0,100)*10)/10}%')
# Compute directions and distance from one path in the same HUD pass.
for n,key in [(2407,'routeLen'),(2408,'gpsHint')]:
 edit(n,'function '+key+'(a,b){let r=roadRoute(a,b),','function '+key+'(a,b,r=roadRoute(a,b)){let ')
edit(3022,'let g=goal(),d=',"let g=goal(),path147=roadTrip()||G.rideJob?.state==='riding'?null:roadRoute(outside(),g),d=")
edit(3022,'routeLen(outside(),g)','routeLen(outside(),g,path147)')
edit(3023,'gpsHint(outside(),g)','gpsHint(outside(),g,path147)')
edit(2801,'size=cl(16-a.d*.068,10,14);','size=Math.round(2*cl(16-a.d*.068,10,14))*.5;')
edit(2453,'trafficHeads=[];', 'trafficHeads=[],signals147=new Set();')
edit(2453,'trafficHeads.push(q);', 'trafficHeads.push(q);signals147.add(i*64+j);')
edit(2423,'trafficHeads.some(q=>q.i===i&&q.j===j)','signals147.has(i*64+j)')
