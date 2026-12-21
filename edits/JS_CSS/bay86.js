// Water quality, stock and recovery are shared across the bay. Personal
// observations and day passes belong to one member, not the whole household.
const species86=[['Silver jack','Silver darts over the sand. The school changes direction as one.','#badde4'],['Blue tang','An algae grazer with a brilliant yellow tail.','#4895ec'],['Garibaldi','A bright orange resident of the shallower reefs.','#fb8d47'],['Bat ray','Watch the slow rise and fall of its wings over a sandy patch.','#7797b4'],['Green turtle','It grazes in eelgrass and surfaces between feeding dives.','#8cbd68'],['Butterflyfish','A little striped fish that hides in the coral.','#efd15e']];
function readBay86(v,day){
 const data={day:int(v?.day,day,0,day),grass:num(v?.grass,.63,.08,1),fish:num(v?.fish,.76,.085,1),waste:num(v?.waste,.19,0,.96),notes:{}};
 for(const [id,n] of Object.entries(v?.notes||{}).slice(0,40))if(/^[a-zA-Z0-9_]{1,33}$/.test(id))data.notes[id]={board:int(n?.board,0,0,day),tank:int(n?.tank,0,0,day),marks:int(n?.marks,0,0,63),rides:int(n?.rides,0,0,1e6),best:num(n?.best,0,0,100),releases:int(n?.releases,0,0,1e5)};
 return data
}
const bay86=()=>G.bay86??=readBay86(null,G.day);
const log86=()=>bay86().notes[p.id]??={board:0,tank:0,marks:0,rides:0,best:0,releases:0};
function advanceBay86(){
 const v=bay86();if(v.day>=G.day)return;
 const rain=G.weather==='Rain'||outlook72(Math.floor(now()/4)-1)==='Rain';
 v.day=G.day;v.waste=cl(v.waste+(rain?.037:.005)-v.waste*.046,0,.96);
 v.grass=cl(v.grass+(1-v.grass)*.075-v.waste*.077+(solar85().season+.15)*.009,.08,1);
 v.fish=cl(v.fish+(.22+v.grass*.9-v.waste*.21-v.fish)*.12,.085,1)
}
function restoreBay86(l){
 const c=bay86();c.waste=Math.max(0,c.waste-.143);c.grass=Math.min(1,c.grass+.032);log86().releases++;saveTimer=38;
 logMemory('Restored a stretch of shoreline at '+l.n+'.','happy')
}
const kit86={board:['Surfboard','Paddle to the break and time a ride to shore.',14],tank:['Scuba set','Longer dives, deeper reef and a tank of air.',31]};
function bayLink86(l){return tile('water',swimSites.includes(l.id)?'Bay activities':'Bay field notes','Surfing · diving · wildlife',()=>show('bay86',{id:l.id}),tag(tide85().swell.toFixed(1)+' m','blue'))}
V.bay86=o=>{
 const l=L[o.id]||L.beach,v=bay86(),you=log86(),t=tide85(),info=coastInfo(),site=swimSites.includes(l.id),near=site&&!p.lot&&!p.ride&&distanceToLot(p,l)<10;
 const ok=near&&canTravel()&&canPlayOutside()&&!p.q.length&&!needsCrutches(p)&&p.hp>=30&&p.bio.stamina>=16;
 const step=(k,n)=>{if(!ok||distanceToLot(p,l)>=10)return;if(k!=='swim'&&you[k]!==G.day){if(info.late||info.rough||!spend(n,kit86[k][0]+' · day rental'))return;you[k]=G.day}saveTimer=38;enterSurf(l,k)};
 let b=`<div class="tideline86"><div><small>Palmera Bay · ${usClock44(G.h)}</small><h2>${t.name}</h2><span>${info.title} · ${wind85()>19?'Choppy':'Light chop'}</span></div><div><b>${t.swell.toFixed(1)} m</b><span>Swell</span></div><svg viewBox="0 0 410 72" preserveAspectRatio="none" aria-hidden="true"><path fill="#107d85" d="M0 32Q51 -3 123 29T237 18T410 27V72H0Z"/><path fill="#6dedcb" opacity=".65" d="M0 48Q47 8 117 40T262 37T410 34V72H0Z"/><path fill="#0a576b" d="M0 53Q56 25 127 51T284 47T410 57V72H0Z"/></svg></div>`;
 const tab=o.tab||'water';b+=tabs({water:'Activities',species:'Field notes',health:'Habitat'},tab,k=>{o.tab=k;redraw()});
 if(tab==='water'){
  if(near){
   b+=`<div class="between"><strong>${money(G.cash)} cash</strong><small>Stamina ${Math.round(p.bio.stamina)}% · Swim ${Math.round(p.bio.swim)}</small></div><div class="stack waterlist86">`;
   b+=tile('water','Swim & free dive','Swim past the shallows. Dive to find fish.',()=>step('swim',0),tag('Free','good'),!ok);
   for(const [k,[name,desc,fee]] of Object.entries(kit86)){const paid=you[k]===G.day,closed=info.late||info.rough;
    b+=tile(k==='board'?'sun':'eye',name,desc,()=>step(k,fee),tag(paid?'Use':closed?'Closed':money(fee),paid?'good':'gold'),!ok||!paid&&(closed||G.cash<fee))}
   b+=`</div><p>${!ok?'Finish your current activity and recover before swimming. ':''}Day rentals are available from 8 AM to 6 PM in fair weather. Use them at any beach until midnight.</p>`;
  }else b+='<div class="stack">'+swimSites.map(id=>tile('pin',L[id].n,L[id].desc,()=>openMap(id))).join('')+'</div>';
  b+=`<div class="box"><strong>Surf log · ${you.rides} rides</strong><p>Best run ${usDistance44(Math.round(you.best))}. Paddle out, catch a crest as the marker crosses the gold band, then carve left or right. Keep your balance until the shallows.</p></div>`
 }else if(tab==='species'){
  b+='<p>Dive at a beach and approach a fish or turtle. Choose Observe when it’s close. Deeper water attracts rays and butterflyfish.</p><div class="field86">'+species86.map(([n,detail,c],i)=>`<article style="--reef:${you.marks&(1<<i)?c:'#677381'}"><i>${ic(you.marks&(1<<i)?'check':'eye',18)}</i><div><b>${n}</b><small>${you.marks&(1<<i)?detail:['Shallows · school','Eelgrass','Reef slope','Sand · deeper water','Eelgrass · healthy bay','Deep reef'][i]}</small></div></article>`).join('')+'</div>'
 }else b+=`<div class="box">${bar('Nursery habitat',v.grass*100,'#70dbc8')}${bar('Fish population',v.fish*100,'#77b8ef')}${bar('Water quality',100-v.waste*100,'#62ccaa')}</div><p>Storm runoff can cloud the water and slow eelgrass growth. Fish recover faster in healthy habitat. Pier catches reduce the stock. Volunteer for a beach cleanup to help restore the bay.</p>${timeFact('Cleanups',String(you.releases))}${tile('pin','Pier fishing','Check the daily catch',()=>openMap('pier'))}`;
 return panel('Bay activities',l.n,b,btn('Back',back,'fill'),'narrow bay86','water')
};
const sub86=()=>!!(surf.aim||surf.depth>.12);
const board86=()=>surf.kit==='board';
function dive86(){
 if(!swimming()||poolFor(p)||surf.rescue||board86())return;
 if(sub86()){surf.aim=0;return}
 if(seaDistance(p)>SWIM_LINE-1||seaDistance(p)<7)return toast('Dive between the shallows and the buoys.');
 surf.tankMax=surf.kit==='tank'?88:14+p.bio.swim*.12;surf.air=surf.tankMax;
 surf.aim=3.2;surf.depth=0;walkTarget=null;surf.returning=false;camPitch=.26;camHold=3;hudTimer=0
}
function speciesHere86(){
 const q=reefActors86().filter(v=>Math.abs(surf.depth-v.depth)<3.6).sort((a,b)=>dist(p,a)-dist(p,b));return q.find(v=>dist(p,v)<6.7&&!(log86().marks&(1<<v.kind)))||q.find(v=>dist(p,v)<6.7)
}
function observe86(){
 const v=speciesHere86();if(!v)return toast('Get closer or try a different depth.');
 const a=log86(),n=species86[v.kind][0];if(a.marks&(1<<v.kind))return toast(n+' · already recorded.');
 a.marks|=1<<v.kind;changeNeed({fun:7});skill('logic',.28);logMemory('Spotted a '+n+' in Palmera Bay.','happy');saveTimer=38;
 if(a.marks===63){moodlet('happy','Finished the Palmera marine survey.',12,68,p,true);msg('Lantern Point','You identified all six species in the bay. Your survey is complete!')}
 banner(n,'Field notes · '+species86.filter((_,i)=>a.marks&(1<<i)).length+' / 6',1510)
}
function waterKeys86(){
 if(sub86())return [['r','Surface',()=>{surf.aim=0;hudTimer=0}],['x','Observe',observe86],...(surf.kit==='tank'?[['q',surf.aim>5?'Rise to 3 m':'Dive to 7 m',()=>{if(surf.air>8)surf.aim=surf.aim>5?3.2:7}]]:[])];
 if(surf.ride86)return [['a','Carve left',()=>surf.ride86.tap=-1],['d','Carve right',()=>surf.ride86.tap=1],['e','Dismount',()=>land86(false)]];
 const a=[['e',surf.returning?'Stop swim assist':'Swim ashore',()=>{surf.returning=!surf.returning;walkTarget=null;hudTimer=0}]];
 if(!surf.returning)a.push(board86()?['r','Catch wave',catch86]:['r','Dive',dive86]);return a
}
function waterTip86(){
 const d=seaDistance(p),v=surf.ride86,near=swimming()&&surf.depth>.6&&speciesHere86();
 if(sub86())return (near?species86[near.kind][0]+' · Observe':'Reef · Swim close to a fish')+' · '+(surf.depth||0).toFixed(1)+' m';
 if(v)return 'Balance · steer against the drift · '+Math.round(v.meters)+' m';
 let label=surf.warning?'Beyond buoys · turn back':surf.returning?'Swimming ashore':board86()?d<11?'Paddle farther out':'Catch a crest in the gold band':usDistance44(Math.max(0,Math.ceil(SWIM_LINE-d)))+' inside buoys';
 return label+' · '+Math.round(p.bio.stamina)+'% stamina'
}
const crest86=(t,d,clock=worldTime)=>mod(d+clock*2.49+.63*sin(t*.214+clock*.41)+1.16*cos(t*.109),15.4);
function catch86(){
 const d=seaDistance(p),n=crest86(alongCoast(p),d);
 if(!board86()||surf.ride86||d>SWIM_LINE-.8||d<11)return toast('Paddle 11–43 m out.');
 if(Math.min(n,15.4-n)>2.15)return toast('That swell passed. Watch the next crest.');
 surf.ride86={meters:0,drift:0,tilt:0,t:0,tap:0};walkTarget=null;camMode=0;p.a=camYaw=eastSide(p)?-PI/2:0;hudTimer=0;Sound.play('move')
}
function rideWave86(dt,lr){
 const r=surf.ride86,e=eastSide(p);r.t+=dt;
 const steer=lr||r.tap;r.tap*=Math.exp(-dt*3.8);
 r.tilt=cl(r.tilt+dt*(steer*1.42-r.tilt*1.56),-1,1);
 r.drift+=dt*((.34*sin(worldTime*1.95)+.47*cos(r.t*1.61))*tide85().swell+r.tilt*.97+r.drift*(.51-p.bio.swim*.0038));
 if(abs(r.drift)>1){land86(false);return}
 p.a=(e?-PI/2:0)+r.tilt*.79;camYaw=p.a;
 const m=(4.43+1.8*tide85().swell)*dt;r.meters+=m;moveActor(p,sin(p.a)*m,-cos(p.a)*m);runAnim=0;
 if(seaDistance(p)<6.6)land86(true)
}
function land86(ok){
 const r=surf.ride86;if(!r)return;surf.ride86=null;hudTimer=0;camPitch=.22;
 if(!ok){p.bio.stamina=Math.max(1,p.bio.stamina-2.5);return toast('Back in the water. Paddle out for another wave.')}
 const n=log86();n.rides++;n.best=Math.max(n.best,r.meters);skill('body',.19);changeNeed({fun:12});saveTimer=38;banner('Clean ride',usDistance44(Math.round(r.meters))+' · Best '+usDistance44(Math.round(n.best)))
}
function bayTick86(dt,d,b){
 const moving=surf.position&&dist(p,surf.position)>.014,t=tide85(),wet=airMix72()[2];surf.position=coords(p);
 const effort=(moving?(key.shift?1.96:1.19):.31)*(1+.42*wet)*(1.05-b.swim*.0032)*(wetClothes(p.f)?.92:1.04)*(board86()?.62:1);
 b.stamina=cl(b.stamina-effort*dt,0,100);
 if(moving){surf.laps+=dt;b.swim=cl(b.swim+dt*.065,0,100);skill('body',dt*.0035)}
 if(G.flags.biology){b.load=cl(b.load+dt*effort*.24,0,100);b.exposure=cl(b.exposure+dt*(.4+wet*.43)*(p.f.look===32?.35:1),0,100)}
 if(G.flags.motives){p.need.energy=cl(p.need.energy-effort*dt*.078,0,100);p.need.fun=cl(p.need.fun+dt*.53,0,100)}
 if(b.stamina<=.05)return rideHome(false,'exhausted');
 const east=eastSide(p);if(!surf.ride86&&!surf.returning)moveActor(p,(east?0:1)*dt*t.drift,(east?1:0)*dt*t.drift);
 if(sub86()||surf.depth>0){
  surf.air=Math.max(0,surf.air-dt*(1+Number(!!moving)*.18));
  if(surf.aim&&(surf.air<surf.depth*.42+1.86||d>=SWIM_LINE-1||d<6.6)){surf.aim=0;toast('Returning to the surface.')}
  surf.depth+=cl(surf.aim-surf.depth,-dt*3.31,dt*2.87);if(!surf.depth)hudTimer=0
 }
 if(d<SWIM_LINE-.5){surf.warning=false;return}
 if(!surf.warning){surf.warning=true;Sound.play('alert');toast('Beyond the buoys · strong current. Turn back!','var(--red)');hudTimer=0}
 if(d>=RESCUE_ZONE)return rideHome(false,'current');
 if(d>SWIM_LINE+3&&finRoutes86(east).some(q=>q.up>.41&&dist(q,p)<1.84))rideHome(true)
}
function bayGauge86(g){
 const dive=sub86(),v=surf.ride86,board=board86();if(!dive&&!board)return;
 const w=Math.min(228,W*.62),x=(W-w)*.5,y=W<740?H*.281:78;
 const name=dive?(surf.kit==='tank'?'TANK':'BREATH')+'   '+Math.ceil(surf.air)+' s':v?'BALANCE':'NEXT WAVE';
 g.save();g.fillStyle='#0c2437d9';g.beginPath();g.roundRect(x-10,y-7,w+20,41,11);g.fill();g.font='bold 11px Inter, sans-serif';g.fillStyle='#e8fcff';g.textAlign='center';g.fillText(name,W/2,y+7);g.fillStyle='#527287';g.fillRect(x,y+17,w,5);
 if(dive){g.fillStyle=surf.air<6?'#ffa762':'#66e5e6';g.fillRect(x,y+17,w*surf.air/surf.tankMax,5)}else{
  const pos=v?cl(v.drift*.5+.5,0,1):mod(crest86(alongCoast(p),seaDistance(p))+7.7,15.4)/15.4;
  g.fillStyle=v?'#60d3ab':'#ffb765';g.fillRect(x+w*.36,y+17,w*.28,5);g.fillStyle='#fff';g.beginPath();g.arc(x+w*pos,y+19,5,0,TAU);g.fill()
 }g.restore()
}