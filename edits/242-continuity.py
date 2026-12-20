# A new game gets a new life; a restored one only fills missing legacy fields.
# Preserve the JSON shape used by all four manual slots, autosave and backups.
edit(1008,'selectedSeed=0)','selectedSeed=0,hasFleet242=false)')
edit(1014,'cars:initialCars(seed)','cars:hasFleet242?[]:initialCars(seed)')
edit(1024,"'parole'),flags,true);", "'parole'),flags,true,int(raw.seed,0,1,999999),arr(raw.cars).length>0);")
edit(1025,'g.h=mod(num(raw.h??raw.dayHours??raw.hour,17.5),24);','const savedHour242=num(raw.h??raw.dayHours??raw.hour,17.5);g.h=savedHour242>=0&&savedHour242<24?savedHour242:mod(savedHour242,24);')
edit(1050,'a.hp=num(cp.hp??cp.health??v.health,100,1,100);','a.hp=num(cp.hp??cp.health??v.health,100,0,100);if(!a.hp&&!v.dead&&!v.down)a.hp=1;')
edit(1053,'a.bio.ageDays=int', '''if(v.bio?.cycleDay!=null)a.bio.cycleDay=int(v.bio.cycleDay,1,0,120);
if(v.bio?.pregTri!=null)a.bio.pregTri=int(v.bio.pregTri,0,0,3);
a.bio.ageDays=int''')
edit(1054,'a.xp=int(v.xp??v.aspirationPoints)','a.xp=num(v.xp??v.aspirationPoints,0,0,1e8)')
edit(1055,'v:int(w.v)','v:num(w.v,0,0,1e8)')
edit(1057,"t:text(q.t,'',150),v:num(q.v,25,0,100)","t:text(q.t,'',350),v:num(q.v,25,0,180)")
edit(1058,'.slice(-65)', '.slice(-70)')
edit(1058,"q,'',150)","q,'',350)")
edit(1059,'let job=v.job||v.career;',"let job=own(v,'job')?v.job:v.career;if(own(v,'job')||own(v,'career'))a.job=null;")
edit(1061,'a.purse=int(v.purse,125,0,1000000);', '''a.purse=num(v.purse,125,0,1e9);a.interestXP=num(v.interestXP,0,0,1e8);a.lastAuto=num(v.lastAuto);''')
edit(1069,'g.cars=[];for', 'const ids242=new Set();g.cars=[];for')
edit(1069,'slice(0,400)','slice(0,900)')
edit(1073,'if(!g.cars.some(a=>a.id===c.id))g.cars.push(c);','if(!ids242.has(c.id)){ids242.add(c.id);g.cars.push(c)}')
# Keep mood inputs (including slowly changing feelings) authoritative. The label
# is only for slot previews, never a replacement mood applied to the player.
edit(1095,'let raw={...G,paper228:', 'let raw={...G,emotion242:G.flags.emotions?mood().e:undefined,paper228:')
edit(1095,'...a,q:[],path:null,recheck147:undefined', '...a,q:[],path:null,anchor:undefined,target:undefined,endPath:undefined,recheck147:undefined')
edit(1095,' idle(()=>{\n  if(!ready()', ''' const deadline242=performance.now()+930;
 idle(function snapshot(deadline){
  if(ready()&&deadline&&!deadline.didTimeout&&performance.now()<deadline242&&deadline.timeRemaining()<5)return idle(snapshot);
  if(!ready()''')
# Save the many ordinary commuters without allocating a rest/spread copy,
# generating foot arrays twice, or discarding custom incident data.
edit(2423,'function footState(a){return [a.x,a.z,a.base,a.lo,a.hi,a.dir,a.horizontal?1:0,a.atRest?1:0].map(v=>Math.round(v*100)/100)}', '''const footCoord242=v=>Math.round(v*100)/100;
function footState(a){return [footCoord242(a.x),footCoord242(a.z),footCoord242(a.base),footCoord242(a.lo),footCoord242(a.hi),a.dir,a.horizontal?1:0,a.atRest?1:0]}''')
edit(2423,'function saveCivic(){', '''const runtime242=new Set(['sense','temper','restraint','prejudice','dayJob','starting','baseCash','face','foot']);
function saveCivic(){''')
edit(2423,' for(let [k,r] of Object.entries(c.people)){\n  if(k[0]', ' for(const k in c.people){\n  const r=c.people[k];if(k[0]')
edit(2423,'const {sense,temper,restraint,prejudice,dayJob,starting,baseCash,face,foot,...s}=r;', '''const s={};for(const field in r)if(!runtime242.has(field)&&(field!=='gear'||Object.keys(r.gear||{}).length))s[field]=r[field];''')
edit(2423,'s.face=a?.f||face;', 's.face=a?.f||r.face;')
edit(2423,'if(!Object.keys(s.gear||{}).length)delete s.gear;people[k]=s','people[k]=s')
# The slot list does not need to re-parse every photo, car and resident on
# each redraw. Never cache worlds. Invalidate on restore or cross-tab edits.
before(666,'const slotBrief242=new Map();')
edit(668,'set(k,v){try{','set(k,v){slotBrief242.delete(k);try{')
edit(669,'del(k){','del(k){slotBrief242.delete(k);')
edit(1567,'for(const r of rows)memory.delete(r.key);return true','for(const r of rows){memory.delete(r.key);slotBrief242.delete(r.key)}return true')
edit(1567,"text(x.people?.me?.f?.name||x.profile?.name", "text(x.people?.[x.active]?.f?.name||x.people?.me?.f?.name||x.profile?.name")
before(1555,part('slots242.js'))
setlines(1560,1561,"const r=brief242(k),occupied=!!r,desc=r?slotLine242(r,k):'Empty slot';")
edit(1563,'<strong>${n}</strong><br><small>${desc}</small>', '<strong>${n}</strong><div class="brief242">${desc}</div>')
edit(286,'</style>', '''.box181 .brief242{font-size:12.5px;color:#b8bfce;margin-top:4px;line-height:1.45;display:grid;gap:2px}.brief242 b{font-weight:580;color:#edf0f7}.brief242 .balance242{color:#91dfbd;font-variant-numeric:tabular-nums}.brief242 .alert242{color:#ffb880}.brief242 time{font-variant-numeric:tabular-nums}
@media(max-width:520px){.box181 .between{align-items:flex-start}.box181 .between>div:first-child{flex:1}.box181 .between>.flex{display:grid;grid-template-columns:repeat(2,1fr)}.box181 .between>.flex>:first-child{grid-column:1/-1}}
</style>''')