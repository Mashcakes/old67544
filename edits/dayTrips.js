const sightStory={
 sunwheel:['The gondola is almost at the top. Which way are you looking?','Downtown','The water','The avenue lines up with the evening skyline.','You can just make out a boat turning for the pier.'],
 moonMarket:['The vendor has one last batch on the grill. What sounds good?','Roasted vegetables','Fish tacos','She shows you how to season the vegetables.','The cook writes down the recipe for the salsa.'],
 lotusWalk:['The garden volunteers need a little help.','Check the water','Sketch the lilies','A drip line had come loose. The water is flowing again.','You give them a drawing for the next garden walk.'],
 pavilion:['A dancer makes room near the stage.','Learn their steps','Freestyle','The steps are starting to feel familiar.','The crowd follows your lead.'],
 starHill:['What would you like to look for today?','Far horizon','Overhead','You can see boats lining up at the harbor.','A volunteer helps you adjust the focus.'],
 kitePark:['A gust pulls the kite sideways.','Let out a little line','Reel it in','It catches the wind and climbs.','It steadies over the beach.']
};
const passportKey=l=>'post_'+p.id+'_'+l.id;
const collected=l=>!!G.cool[passportKey(l)];
const passportCount=()=>sights.filter(collected).length;
const sightHere=l=>!p.lot&&!car()&&!G.heat&&!exchange&&!G.rideJob&&!inFacility()&&dist(p,l)<10;
const canPlayOutside=()=>!G.task?.time&&!p.q.length&&!G.accident&&!inSurf();
function passportIntro(){return `<div class="passport-note"><div class="between"><strong>Palmera postcards</strong>${tag(passportCount()+' / '+sights.length,'gold')}</div><p>Visit a landmark and take a souvenir photo. Collect all six for a $125 tourism award.</p>${btn('My postcards',()=>show('passport'),'small',false,'pin')}</div>`}
V.passport=()=>panel('Explore','City postcards · '+passportCount()+' of '+sights.length,`<div class="sight-list">${sights.map(l=>{const here=sightHere(l);return `<button class="trip-stop" style="--tone:${l.col}" ${action(()=>here?show('place',{id:l.id}):openMap(l.id))}><span>${l.symbol}</span><strong>${l.n}</strong><small>${collected(l)?'✓ Photo · day '+G.cool[passportKey(l)]:here?'Here now':Math.round(routeLen(outside(),l))+' m'} · ${serviceOpen(l)?'Open':'Opens '+clock(l.hours[0])}</small><p>${l.desc} · ${l.sight.cost?money(l.sight.cost):'Free'}</p>${ic('right',16)}</button>`}).join('')}</div>`,btn('Back',back)+btn('Map',()=>mapLayerGo('sights'),'primary',false,'map'),'phone','pin');
function sightPanel(l){
 const s=l.sight,open=serviceOpen(l),here=sightHere(l),ready=here&&canPlayOutside(),rain=G.weather==='Rain'&&['sunwheel','kitePark'].includes(l.id),fee=s.cost;
 const note=!open?'Closed · visit during opening hours':rain?'Paused for rain':!here?'Visit in person on foot':!ready?'Finish your current activity first':'';
 let h=`<div class="bureau-head" style="--civic:${l.col}"><small>${district(l.x,l.z)}</small><strong>${l.n}</strong><p>${clock(l.hours[0])} – ${l.hours[1]===24?'00:00':clock(l.hours[1])} · ${s.interest} · ${money(G.cash)}</p>${tag(open?'Open':'Closed',open?'good':'')}</div><div class="stack">`;
 if(!here)h+=tile('pin','Directions',car()?'Park and get out first.':'Choose a route or order a ride.',()=>openMap(l.id));
 h+=tile('star',l.desc,(note?note+' · ':'')+spanLabel(s.duration)+' · '+(fee?money(fee):'Free')+' · '+SKILLS[s.skillName],()=>sightAct(l,'visit'),'',!!note||G.cash<fee);
 h+=tile('pin',collected(l)?'Postcard collected':'Take a souvenir photo',collected(l)?'Day '+G.cool[passportKey(l)]+' · see postcards':'5 minutes · '+passportCount()+' of '+sights.length+' collected',()=>collected(l)?show('passport'):sightAct(l,'photo'),'',!collected(l)&&!ready);
 if(l.id==='moonMarket'){
  const shops=ownedLots().filter(k=>ownership(k)==='shop');
  for(const b of shops)h+=tile('job','Run a stall · '+b.n,G.cool.marketStall===G.day?'Already traded today':'1 hour · $15 fee · sales depend on your business and pitch',()=>sightAct(l,'booth',b),'',!!note||G.cash<15||G.cool.marketStall===G.day);
  if(!shops.length)h+=tile('job','Market stalls','Own a business to trade here',()=>mapLayerGo('businesses'))
 }
 if(enrolled()&&G.uni.society.chapter&&chapterAccess(G.uni.society.chapter))h+=fieldworkLink(l,ready&&open);
 h+=tile('people','Plan a visit together','Invite a friend or a date from Contacts',()=>show('contacts'));
 return panel(l.n,hoursLabel(l),h+'</div>',btn('Postcards',()=>show('passport'))+btn('Map',()=>openMap(l.id),'primary',false,'map'),'narrow','pin')
}
function sightAct(l,kind,b=null){
 if(!sightHere(l)||!canPlayOutside()||kind!=='photo'&&!serviceOpen(l))return;
 const s=l.sight,photo=kind==='photo',booth=kind==='booth';if(photo&&collected(l)||booth&&(ownership(b)!=='shop'||G.cool.marketStall===G.day))return;
 const label=photo?'Take a postcard':booth?'Market stall':l.desc,fee=photo?0:booth?15:s.cost,h=photo?1/12:booth?1:s.duration;
 const [detail,one,two,first,second]=booth?['It’s busy at the stall. What’s the pitch?','Small samples','Bundle the offers','People keep coming back for more.','Two neighbors split a bundle.']:sightStory[l.id];
 const live={outdoors:true,category:'excursion',place:l.id,title:label,speaker:l.n,parts:photo?['Frame the photo','Take a photo','Save postcard']:['Get ready',label,'Wrap up'],seconds:photo?4.1:10};
 if(!photo)Object.assign(live,{detail,choice:[one,two],replies:[first,second]});
 const pose=photo?'photo':booth?'parcel':s.pose;
 guardTime(h,()=>{
  if(!sightHere(l)||p.q.length)return;
  livedStep(pose,label,h,fee,null,live,()=>{
   if(!sightHere(l)||fee&&!spend(fee,label))return;
   if(!G.visited.includes(l.id))G.visited.push(l.id);
   if(photo){if(collected(l))return;G.cool[passportKey(l)]=G.day;skill('art',.21);changeNeed({fun:9});const total=passportCount();if(total===sights.length){pay(125,'Palmera postcard collection');msg('Visitor Bureau','Six postcards! Your $125 award is in your wallet.')}banner(l.n,'Postcards · '+total+' of '+sights.length);return}
   if(booth){if(G.cool.marketStall===G.day||ownership(b)!=='shop')return;G.cool.marketStall=G.day;const amount=Math.round(30+rentalReturn(b)*.28+skillTier(p,live.answer?'logic':'social')*4+(G.h>=18&&G.h<22?13:0));pay(amount,'Street market · '+b.n);skill('social',.35);changeNeed({energy:-10,social:17});return banner('Market closed',money(amount-15)+' after stall fees')}
   const favorite=p.f.likes.includes(s.interest);skill(s.skillName,favorite?.58:.34);stress(favorite?-18:-11);changeNeed({fun:favorite?49:31,energy:s.skillName==='body'?-12:-3,water:-5,social:13});
   if(l.id==='moonMarket'){changeNeed({food:52,water:22});p.bio.nutrition=cl(p.bio.nutrition+16,0,100)}
   if(s.skillName==='body'){p.bio.fitness=cl(p.bio.fitness+2,0,100);p.bio.load=cl(p.bio.load+11,0,100)}
   if(l.id==='lotusWalk')G.rep=cl(G.rep+1,-100,100);
   logMemory(label+' · '+l.n,'happy');moodlet(favorite?'inspired':'happy','A good day at '+l.n+'.',4,42);banner(l.n,SKILLS[s.skillName]+' practice · '+clock(G.h))
  });if(!photo&&l.id==='sunwheel'&&p.q.at(-1)?.live===live)turnWheel(p.q.at(-1))
 })
}
function fieldworkLink(l,ready){
 const u=G.uni,s=u.society,k=s.chapter,team=housesOfWestgate[k];
 return tile('book',team[1]+' · volunteer',s.serviceDay===G.day?'Project completed today':'Host visitors · 90 min · one service credit',()=>{
  if(!sightHere(l)||!serviceOpen(l)||!enrolled()||!chapterAccess(k)||s.serviceDay===G.day)return;
  const session={outdoors:true,category:'host',title:'Visitor support',speaker:team[1],detail:'A family needs directions. Can you help?',choice:['Mark the map','Show them around'],replies:['They found the nearest bus stop.','They stayed for the afternoon.'],motions:['notes','speaking','wave'],seconds:10};
  guardTime(1.5,()=>livedStep('speaking','Host visitors',1.5,0,null,session,()=>{if(s.serviceDay===G.day||!enrolled()||!sightHere(l))return;s.serviceDay=G.day;s.service++;skill(session.answer?'social':'logic',.47);u.standing=cl(u.standing+4,0,100);G.rep=cl(G.rep+2,0,100);changeNeed({energy:-9,social:15});msg(team[1],l.n+' · service recorded. You have '+s.service+' projects.')}))
 },'',!ready||s.serviceDay===G.day)
}
function scenicCamera(){
 const q=ridingWheel();if(!q)return false;
 const a=TAU*q.elapsed/q.total,here=spoke(a),ratio=W/H,high=q.elapsed/q.total>.33&&q.elapsed/q.total<.7;
 if(high&&q.live.answer!=null){const yaw=q.live.answer?1.36:-1.83;camera({x:here.x+sin(yaw)*2.3,y:here.y+.18,z:here.z-cos(yaw)*2.3},yaw,.31,0,Math.min(1.86,Math.max(1.25,1.6*ratio)));return true}
 camera({x:here.x,y:here.y-.26,z:here.z},-1.22+.19*sin(a),.19,Math.max(6,5/ratio)+6*Math.abs(sin(a)),1.9);return true
}
function drawTownDetails(ctx,s,big,cx,cz,diameter){
 const detailed=s>1.45||!big;
 for(const l of publicLots){
  if(abs(l.x-cx)>diameter*.78||abs(l.z-cz)>diameter*.78)continue;
  ctx.fillStyle='#313c4d';ctx.fillRect(l.x-l.parking.half,l.z-11,l.parking.half*2,22);
  if(detailed||mapGroup==='parking')for(const b of l.parking.stalls){ctx.fillStyle=bayOpen(b)?stallTint[b.zone]:'#645e70';ctx.fillRect(b.x-1.52,b.z-2.91,3.04,5.82);ctx.fillStyle='#465568';ctx.fillRect(b.x-1.1,b.z-2.51,2.2,5.02)}
 }
 if(!detailed||big&&mapGroup==='reports')return;
 ctx.fillStyle='#f3ecde8c';for(const t of trafficHeads){const x=road(t.i),z=road(t.j);if(abs(x-cx)>diameter*.83||abs(z-cz)>diameter*.83)continue;
  for(let d=-5;d<=5;d+=2){ctx.fillRect(x+8,z+d,2.5,1);ctx.fillRect(x+d,z+8,1,2.5)}
 }
 if(!big||s<2.11)return;
 const streetSize=cl(8.8*ctx.canvas.width/Math.max(260,ctx.canvas.clientWidth),14,25)/s;
 ctx.save();ctx.fillStyle='#f6f6ebd9';ctx.textAlign='center';ctx.font='bold '+streetSize+'px Arial';
 for(let i=EDGE;i<=9;i++)for(let j=EDGE;j<=9;j++){
  const x=road(i),z=road(j);if(abs(cx-x)>diameter*.6+60||abs(cz-z)>diameter*.6+60)continue;
  if(i<9)ctx.fillText((addresses[mod(j,addresses.length)]+' St').toUpperCase(),x+SPAN*.5,z+streetSize*.36,SPAN-30);
  if(j<9){ctx.save();ctx.translate(x+streetSize*.36,z+SPAN*.5);ctx.rotate(-PI/2);ctx.fillText(avenueName(i),0,0,SPAN-29);ctx.restore()}
 }ctx.restore()
}
function avenueName(i){return ['MONARCH','WESTHAVEN','WILLOW','SALT CREEK','CYPRESS','VISTA','HARBOR','CENTRAL','SUNSET','WESTGATE','GRAND','MARKET','PALM','ORCHARD','TERRACE','BAY','OCEAN'][i+7]+' AVE'}
function bayOpen(b,c=null){return !G.cars.some(t=>t!==c&&!t.removed&&abs(t.x-b.x)<2.14&&abs(t.z-b.z)<3.65)}
function labelLandmarks(ctx,X,stops,s,w,h){
 const themed=['sights','parking','government'].includes(mapGroup);
 if(!themed&&s<1.51||atlasLayer()||privateLayer(mapGroup)||mapGroup==='reports')return;
 const pins=stops.map(l=>{const [x,y]=X(l.x,l.z);return {l,x,y}}).filter(v=>v.x>=0&&v.y>=0&&v.x<=w&&v.y<=h);
 const size=cl(10.6*w/Math.max(280,ctx.canvas.clientWidth),17,31),height=size+13,pad=mapZoom>1.7?31:24,placed=mapTransform.labels=[];
 ctx.save();ctx.font='bold '+size+'px Arial';ctx.textBaseline='middle';ctx.textAlign='center';
 for(const {l,x,y} of pins.sort((a,b)=>Number(b.l===mapPick)-Number(a.l===mapPick))){
  if(!mapVisible(l)||!l.agency&&!l.sight&&!l.parking&&l!==mapPick)continue;
  const name=l.parking?lotName(l):l.n,sz=Math.min(w*.61,ctx.measureText(name).width+23),gap=height/2+pad;
  const dx=cl(x,sz/2+5,w-sz/2-5),left=x-sz/2-pad,right=x+sz/2+pad;
  const choices=[[dx,y+gap],[dx,y-gap],[left,y],[right,y],[left,y+gap],[right,y+gap],[left,y-gap],[right,y-gap]];
  const hit=choices.find(([u,v])=>u-sz/2>0&&u+sz/2<w&&v-height/2>0&&v+height/2<h&&
   !pins.some(b=>b.l!==l&&abs(u-b.x)<sz/2+pad-3&&abs(v-b.y)<height/2+pad-3)&&
   !placed.some(b=>abs(u-b.x)<(b.w+sz)/2+6&&abs(v-b.y)<height+6));
  if(!hit)continue;
  const [u,v]=hit,active=l===mapPick;
  placed.push({l,x:u,y:v,w:sz,h:height});
  ctx.fillStyle=active?'#49301b':'#0d182afa';ctx.strokeStyle=active?'#ffba77':'#99b4dc91';ctx.lineWidth=active?3:1.65;
  ctx.beginPath();ctx.roundRect(u-sz/2,v-height/2,sz,height,9);ctx.fill();ctx.stroke();
  ctx.fillStyle=active?'#ffdbac':'#edf4f4';ctx.fillText(name,u,v+1,sz-18)
 }ctx.restore()
}
function selectMapLabel(m,q){
 const label=m.labels?.find(b=>abs((q.x-m.cx)*m.s+m.w/2-b.x)<=b.w/2+2&&abs((q.z-m.cz)*m.s+m.w/2-b.y)<=b.h/2+2);
 if(!label)return false;
 mapPick=label.l;current().arg.search='';focusOn(mapPick,Math.max(3,mapZoom));redraw(true);revealChoice();return true
}
function zoomAtPointer(c,e){
 const r=c.getBoundingClientRect(),m=mapTransform,before=mapZoom;
 mapZoom=cl(mapZoom*(e.deltaY<0?1.18:.85),1,10);
 const shift=m.w/m.s*(1-before/mapZoom);
 mapOff=mapZoom===1?{x:0,z:0}:{x:m.cx-MAP_CENTER+((e.clientX-r.left)/r.width-.5)*shift,z:m.cz-MAP_CENTER+((e.clientY-r.top)/r.height-.5)*shift};
 mapDraw(c,true)
}
