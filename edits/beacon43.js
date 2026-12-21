// Each channel has its own original writing, scene blocking and wardrobe.
// An episode stores only a key and progress. The city renderer stages each
// take at viewing time with the same actors, cars, animation and time system.
const channels43=[
 ['The Last Bus','Drama','Film',82,'#e57947','A driver returns a battered suitcase before the depot closes.',0,
 [['The last route leaves in ten. You sure this is yours?','Blue lining. A ticket to {place}. And a note.'],['I kept the seat empty for you, {name}.','All this time I thought I had to leave.'],['Room for one more?','Always. Next stop, a fresh start.'],['Don’t wait up. I’m heading back home.','I’ll keep your ticket. Just in case.']]],
 ['Pier Nine','Mystery','Series',31,'#3987a6','Two night-shift reporters follow strange signals along the coast.',1,
 [['There it is again. Three lights out past {place}.','Every night at {hour}. Right on the minute.'],['That’s not a boat, {name}. It’s a message.','You brought that old radio, didn’t you?'],['There’s a voice. It’s reading our names.','Then somebody knows we’re here.'],['The lights stopped. Did you get it?','Just one frame. Look who’s in it.']]],
 ['Open Late','Comedy','Series',22,'#c26b9d','A brand-new diner has no chef, a line out the door and one pie.',2,
 [['What did you mean by a small catering gig?','The entire staff at {place}. And their families.'],['We have a pie, a spoon and twelve minutes.','Great. I know exactly what to do, {name}.'],['Free tiny pie samples. Very exclusive.','You just sold the recipe to the mayor.'],['I’ve told them the pie is a centerpiece.','They’re taking pictures. It might actually work.']]],
 ['Exit 17','Road thriller','Film',97,'#d59b46','The last two drivers in a desert rally have to share a ride.',3,
 [['You lost a tire. I lost the route book.','But I still remember a turnoff near {place}.'],['We could make the finish if we trade places.','You trust me with the keys, {name}?'],['Take the inside line. I’ll call the turns.','Then we cross the stripe as a team.'],['We’re not going back for a trophy.','We’re going back for the stranded crews.']]],
 ['Second Set','Romance','Film',89,'#8f7adb','A touring band stops in the town where its first song was written.',4,
 [['I heard our song in the window at {place}.','I hoped you might come and hear the last verse.'],['I kept rewriting the ending.','Maybe we should finish it together, {name}.'],['One more chorus before the house lights?','Only if you sing it with me.'],['Meet me here tomorrow?','Bring your notebook. I’ll bring coffee.']]],
 ['Ten Yards','Sports','Series',43,'#39a282','A walk-on and a retiring coach try to save the college team.',5,
 [['We’re down to one drive and no timeouts.','Think back to those mornings at {place}.'],['I missed that throw a hundred times.','You made it on the hundred and first, {name}.'],['You called my number?','You earned the last snap.'],['Let the rookie make the call.','I think we just found our next captain.']]]
];
const episodes43=['Season opener','The wrong turn','Old friends','Homecoming'];
const takeKey43=(id,episode=0,week=Math.floor((G.day-1)/7))=>'b'+week+'_'+id+'_'+episode;
function program43(key){
 const [week,id,ep]=key.slice(1).split('_').map(Number),d=channels43[id]||channels43[0],r=rng((G.seed+Math.imul(week+51,49037)+id*7831+ep*431799)>>>0);r();
 const title=d[0]+(d[2]==='Film'?(week?' · '+pickSeed(r,['On the road','The reunion','After midnight','The next mile','Return trip']):''):' · S'+(week+1)+' E'+(ep+1));
 const place=pickSeed(r,['Cedar Hollow','Westgate','Mission Street','Liberty Heights','Coral Bluffs','Seabreeze Market']);
 return {key,d,id,week,ep,title,place,premium:id>2||ep>0,seed:Math.floor(r(1,90000000)),minutes:d[3],series:d[2]==='Series'}
}
function televisionLink43(){return p.lot&&closestFixture(['tv'])?tile('desktop','Smart TV','Beacon · Watch live sports, films and series',()=>show('beacon',{device:'tv'})):''}
function poster43(o,f){
 const [name,genre,format,,tone]=f.d,w=web43(),pct=w.progress[f.key]||0;
 return `<button class="reel43 art43-${f.id}" style="--color:${tone}" ${action(()=>show('program43',{key:f.key,device:o.device}))}><div class="picture43"><i></i><small>${f.premium?'BEACON+':'FREE TO WATCH'}</small><b>${name}</b></div><span>${genre} · ${format==='Series'?'S'+(f.week+1)+' E'+(f.ep+1):f.minutes+' min'}</span><em style="width:${pct*100}%"></em></button>`
}
function broadcastTile43(o){return `<div class="posters43">${[0,1].map(i=>poster43(o,program43(takeKey43(i)))).join('')}</div>`}
const beaconDevice43=o=>o.device==='pc'?handUnit(true).model.n:o.device==='tv'?'Smart TV':handUnit().model.n;
V.beacon=o=>{
 const w=web43(),tab=o.tab||'home',plus=planOn('beacon'),all=channels43.map((d,i)=>program43(takeKey43(i))),pending=Object.keys(w.progress).reverse().filter(k=>w.progress[k]&&w.progress[k]<.999),list=tab==='library'?w.watch.map(program43):all.filter(f=>tab==='home'||tab==='tv'&&f.series||tab==='film'&&!f.series);
 let body=`<div class="beacon43"><div class="airbrand43"><strong>beacon<span>▶</span></strong><b>${plus?'PLUS':'FREE'}</b>${btn(plus?'Manage':'Get Beacon+',()=>show('beaconPlan'),'small')}</div>`;
 body+=tabs({home:'Home',film:'Films',tv:'Series',library:'My list'},tab,k=>{o.tab=k;redraw()});
 if(tab==='home'){
  const featured=all[mod(G.day-1,3)];body+=`<div class="feature43" style="--color:${featured.d[4]}"><small>PALMERA ORIGINAL · ${featured.d[1]}</small><h2>${featured.title}</h2><p>${featured.d[5]}</p>${btn('Watch now',()=>show('program43',{key:featured.key,device:o.device}),'small',false,'right')}</div>`;
  body+=`<div class="cast43">${tile('trophy','GameDay · Live sports',leagueIds.map(k=>dayFixture(k)).filter(f=>gamePhase(f)==='live').length+' games live now',()=>show('gameDay'))}</div>`;
  if(pending.length)body+='<h3>Continue watching</h3><div class="posters43">'+pending.slice(0,4).map(k=>poster43(o,program43(k))).join('')+'</div>'
 }
 if(!list.length)body+='<p>Open a film or episode and choose Save to my list.</p>';
 body+='<h3>'+(tab==='library'?'Saved':'This week')+'</h3><div class="posters43">'+list.map(f=>poster43(o,f)).join('')+'</div></div>';
 return panel('Beacon TV',beaconDevice43(o),body,btn('Back',back)+btn('Casting calls',()=>show('roles43'),'grow',false,'camera')+btn('Plan',()=>show('beaconPlan'),'grow',false,'star'),o.device==='pc'||o.device==='tv'?'desktop43 tv43':'narrow tv43','desktop')
};
V.beaconPlan=()=>{
 const on=planOn('beacon'),a=net36().plan.beacon;
 return panel('Beacon+','One household · All screens',`<div class="feature43" style="--color:#794dd6"><small>BEACON ORIGINALS</small><h2>All episodes</h2><p>Feature films, entire seasons and new releases every city week.</p></div><p>Free: local films and series premieres. Plus: $7 every seven city days until canceled. Game funds only.</p>`+(on?timeFact(a.auto?'Next charge':'Access ends','Day '+a.until):'')+toggle('Subtitles',web43().subtitles,v=>web43().subtitles=v),btn('Back',back)+btn(on?a.auto?'Cancel renewal':'Resume renewal':'Subscribe · $7',()=>subscribe36('beacon'),'primary grow'),'narrow','desktop')
};
V.program43=o=>{
 const f=program43(o.key),w=web43(),[name,genre,format,,tone,synopsis]=f.d,saved=w.watch.includes(o.key),pct=w.progress[o.key]||0,locked=f.premium&&!planOn('beacon');
 let body=`<div class="feature43" style="--color:${tone}"><small>${genre} · ${format} · ${f.minutes} MIN</small><h2>${f.title}</h2><p>${synopsis}</p>${w.takes.includes(o.key)?tag('Featuring '+esc(p.f.name),'good'):''}</div>`;
 if(pct>0)body+=bar(pct>=.999?'Watched':'Progress',100*pct);
 body+=`<div class="actions">${btn(saved?'Remove from my list':'Save to my list',()=>mark43(w.watch,o.key,16),'grow',false,'star')}${pct&&pct<.999?btn('From start',()=>{w.progress[o.key]=0;redraw(true)},'grow'):''}</div>`;
 if(f.series)body+='<h3>Season '+(f.week+1)+'</h3><div class="stack">'+episodes43.map((n,i)=>tile('desktop',(i+1)+'. '+n,i===f.ep?'Selected':i===0&&f.id<3?'Free episode':'Beacon+',()=>{o.key=takeKey43(f.id,i,f.week);redraw()},i===f.ep?tag('On','good'):'',i===f.ep)).join('')+'</div>';
 body+='<p>Original scenes performed in the game. You can pick the ending, or leave and resume on another device. Viewing advances city time.</p>';
 const reason=playRestriction43(o);
 if(!locked&&reason)body+='<p class="gold">'+reason+'</p>';
 return panel(name,beaconDevice43(o),body,btn('Back',back)+btn(locked?'Get Beacon+':pct>=.999?'Watch again':pct?'Resume':'Play',()=>locked?show('beaconPlan'):startFilm43(o,f),'primary grow',!!reason&&!locked,'right'),'narrow tv43','desktop')
};
function playRestriction43(o){
 if(!canTravel()||p.ride||p.q.length||G.heat||G.accident||p.ward||inFacility())return 'Finish your current activity and find a safe place on foot.';
 if(o.device==='tv')return !p.lot||!(closestFixture(['tv'])?.condition>0)?'Use a working TV.':'';
 if(o.device==='pc')return canOpenPC()?'':'Use a computer.';
 return handUnit().data.charge<3?'Charge your phone first.':''
}
function castingDesk43(){return tile('camera','Beacon casting calls','Film on location · earn a screen credit',()=>show('roles43'))}
V.roles43=()=>{
 const w=web43(),today=G.cool['starring_'+p.id]===G.day,here=sightHere(L.backlot),ready=here&&!today&&serviceOpen(L.backlot)&&G.h<=17&&canPlayOutside();
 const films=[0,1,2,3,4,5].map(id=>program43(takeKey43(id))),payday=49+Math.min(80,w.credits*7);
 let b=timeFact('Screen credits',w.credits)+'<p>Open auditions · Founders Film Set, 9 AM–5 PM. One speaking role per day. Casting and rehearsal take one hour. Your performance appears in this week’s release.</p>';
 if(!here)b+=btn('Find film set',()=>openMap('backlot'),'primary fill',false,'pin');else if(!ready)b+='<p>'+(today?'Wrapped for the day.':'Come back during audition hours.')+'</p>';
 b+='<div class="stack">'+films.map(f=>tile('camera',f.title,f.d[1]+' · '+money(payday)+' session fee',()=>{
  if(!ready)return;const data={category:'solo',outdoors:true,seconds:13,title:f.title,parts:['Rehearse','On set','Review take'],motions:['notes','speaking','wave'],speaker:'Director',detail:'The camera moves closer. How do you play it?',choice:['Quietly','With energy'],replies:['Hold that look. Cut!','Great timing! We’ve got it.']};
  guardTime(1,()=>livedStep('speaking',f.title,1,0,null,data,()=>{if(!sightHere(L.backlot))return;G.cool['starring_'+p.id]=G.day;w.takes.unshift(f.key);w.takes=w.takes.slice(0,12);w.credits++;skill(data.answer?'social':'art',.43);pay(payday,'Beacon cast fee');msg('Beacon TV','Look for your performance in '+f.title+'.');saveTimer=38;show('program43',{key:f.key})}))
 },w.takes.includes(f.key)?tag('Cast','good'):'',!ready||w.takes.includes(f.key))).join('')+'</div>';
 return panel('Casting calls','Beacon Studios',b,btn('Back',back),'narrow','camera')
};
function startFilm43(o,f){
 if(playRestriction43(o)||f.premium&&!planOn('beacon'))return;
 const w=web43(),pos=w.progress[f.key]||0,start=pos>=.999?0:pos,hours=f.minutes/60*(1-start),r=rng(f.seed),cast=people().filter(a=>a!==p&&!a.dead&&a.f.age>=18),one=pickSeed(r,cast),two=pickSeed(r,cast.filter(a=>a!==one));
 const actors=[w.takes.includes(f.key)?p.f:one?.f||p.f,two?.f||p.f].map((a,i)=>({...a,look:f.id===5?60:f.id===3?0:f.id===1?16:i?62:1,shades:false,pal:{...a.pal,shirt:i?'#eee1ca':f.d[4],pants:i?'#3c485e':'#263346'}}));
 const take={...f,actors,device:o.device||'phone',start,at:start,angle:false,alternate:!!(f.seed%2),atHome:p.lot===homeId(),burn:0};
 const seat=o.device==='tv'?closestFixture(['sofa'])||closestFixture(['tv']):o.device==='pc'&&workingDesk()?closestFixture(['desk']):null;
 guardTime(hours,()=>livedStep(o.device==='tv'?'tv':o.device==='pc'?'desk':'notes',f.title,hours,0,seat,{category:'solo',outdoors:!p.lot,beacon:take,seconds:Math.max(4,(f.series?24:32)*(1-start))},()=>{
  w.progress[f.key]=1;changeNeed({fun:(f.series?16:25)*(1-start)});stress(-5*(1-start));saveTimer=38;hudTimer=0;
  if(!G.over&&!p.ward&&!G.heat)show('program43',{key:f.series&&f.ep<3?takeKey43(f.id,f.ep+1,f.week):f.key,device:take.device})
 }))
}
const isBroadcast43=()=>!watching&&playing&&!!p?.q[0]?.elapsed&&p.q[0].live?.beacon;
function watchProgress43(q,t){
 const m=q.live.beacon,w=web43();m.at=m.start+(1-m.start)*t;w.progress[m.key]=m.at;
 if(Object.keys(w.progress).length>40)delete w.progress[Object.keys(w.progress).find(k=>k!==m.key)];
 if(m.device==='phone'&&t>m.burn){useCharge(handUnit(),(t-m.burn)*2*(1-m.start));m.burn=t}
 if(G.heat||G.accident||p.ward||scene?.target){p.q.shift();hudTimer=0}
}
function screenKey43(k){
 const m=isBroadcast43();if(!m||['escape','1','2','3','4','t'].includes(k))return false;
 if(k==='x'){p.q.shift();hudTimer=0;saveTimer=38;broadcastHUD43();show('program43',{key:m.key,device:m.device})}
 if(k===' ')skipStep();if(k==='v'||k==='c')m.angle=!m.angle;if(k==='e')web43().subtitles=!web43().subtitles;if(k==='r'&&m.at<.64)m.alternate=!m.alternate;hudTimer=0;return true
}
function cue43(m){const t=m.at*6,part=Math.floor(Math.min(5.99,t)),i=part%2,act=part<4?Math.floor(part/2):2+Number(m.alternate);return {i,act,line:m.d[7][act][i].replace('{name}',m.actors[0].name.split(' ')[0]).replace('{place}',m.place).replace('{hour}',(8+m.ep)+':15'),beat:part}}
function broadcastHUD43(){
 const el=$('broadcast43'),m=isBroadcast43();$('hud').classList.toggle('screening43',!!m);if(!m){el.hidden=true;el.last='';return}el.hidden=false;
 const c=cue43(m),cc=web43().subtitles,hash=[m.key,c.beat,m.alternate,m.angle,cc,m.at<.64].join('/');
 if(el.last!==hash){el.last=hash;
  const button=(k,t)=>`<button data-key="${k}"><kbd>${keyHint(k)}</kbd>${t}</button>`;
  el.innerHTML=`<div class="storyhead43"><b>beacon ▶</b> ${esc(m.title)}<time></time></div><div class="storybar43">${cc?`<div class="subtitle43"><b>${esc(m.actors[c.i].name.split(' ')[0])}</b> ${esc(c.line)}</div>`:''}<div class="timeline43"><i></i></div><div>${button('e',cc?'CC on':'CC off')}${button('v',m.angle?'Wide':'Close-up')}${m.at<.64?button('r','Ending '+(m.alternate?'B':'A')):''}${button(' ','Finish')}${button('x','Leave')}</div></div>`
 }
 el.querySelector('time').textContent=Math.floor(m.minutes*m.at)+' / '+m.minutes+' min';el.querySelector('.timeline43 i').style.width=m.at*100+'%'
}
function renderFilm43(q){
 const m=q.live.beacon,t=m.at,u=t*28,c=cue43(m),id=m.id,r=rng(m.seed),day=id===2||id===3||id===5,coast=id===1,diner=id===2,concert=id===4,sport=id===5;
 const end=easeBody(portion(t,.74,.93)),approach=easeBody(portion(t,0,.22)),pan=easeBody(portion(t,.16,.31)),frame=easeBody(portion(t,.57,.75));
 const length=cl((m.angle?3.2:5.6+2.7*(1-pan)+1.2*frame)*Math.max(1,.98*H/W),3.2,14),target=m.angle?(c.i?.79:-.84):-.4+.72*pan;
 camera({x:target,y:.94-Math.min(.34,Math.max(0,1-W/H)),z:0},.16*sin(u*.19)-.17+.34*frame,.045+.036*(1-pan),length,1.72);
 const state=lightState();lit=day?[1.08,1,.93]:[.91,.83,1.03];night=day?.09:.46;farPlane=126;fog=day?[.9,.64,.54]:[.21,.16,.32];
 const g=sky2;g.setTransform(1,0,0,1,0,0);let bg=g.createLinearGradient(0,0,0,sky.height);bg.addColorStop(0,day?'#428db0':'#151934');bg.addColorStop(.58,day?'#fde3bb':coast?'#5e9aac':'#b45267');bg.addColorStop(1,'#182335');g.fillStyle=bg;g.fillRect(0,0,sky.width,sky.height);
 tr();flat(0,-.04,1,100,80,coast?'#234966':sport?'#42825a':'#4b4650');flat(0,.008,1,46,10,diner?'#bca98d':coast?'#936d55':concert?'#674868':sport?'#498052':'#736565');
 for(let i=-11;i<12;i++){
  const z=-r(20,28),h=r(3,13),x=i*3.67;box(x,-.05,z,3.71,h,4.8,day?'#986953':'#31334e');
  for(let j=1;j<h-.72;j+=1.69)if(r()<.78)box(x,j,z+2.43,2.32,.64,.07,day?'#516881':'#ffc586',.52)
 }
 if(diner||concert){box(0,0,-5.54,22,6,.5,concert?'#492236':'#507184');box(0,2.73,-5.23,17,.19,.26,m.d[4],.92);
  for(let i=-6;i<=6;i++){box(i*1.45,.2,-5.14,1.33,2.21,.2,concert?'#783051':'#223442');box(i*1.45,.13,-4.92,.19,2.32,.22,'#c6b490');oval(i*1.4,2.97+.18*sin(i*.92),-3.32,.082,.081,.084,i%2?'#ffeeac':m.d[4],6,1)}
  if(diner){box(-.74,0,-2.2,9,.91,.53,'#9b3943');box(-.74,.91,-2.2,9.4,.08,.75,'#ffdbc1');for(let n=-4;n<4;n++){cylinder(n*1.3,0,-1.63,.064,.73,'#353646');cylinder(n*1.3,.7,-1.63,.265,.152,'#b92334')}}
  else for(let s of [-1,1]){box(s*3,.01,-2.2,1.23,2.27,.8,'#151526');for(let j=0;j<2;j++)oval(s*3,.61+j*1.04,-1.77,.46,.46,.1,'#303041',10)}
 }else if(coast){for(let i=-6;i<7;i++)box(i*2,0,-2.03,.16,1.15,.15,'#453c46');box(0,1.09,-2.03,24,.13,.14,'#e0ac6f');for(let i=0;i<28;i++)flat(sin(1.8*i+t*7)*7,.025,-5-i*.48,1.37,.18,'#87b3cd')}
 else if(sport){for(let j=-9;j<10;j++)flat(j*4,.021,0,.09,40,'#f5e6ce');for(let i=0;i<6;i++)box(0,0,-12-i,46,.65*(i+1),1.53,i%2?'#e1af62':'#394d61');for(let s of [-1,1]){box(6*s,0,-6,.19,8,.19,'#555262');box(6*s,7.55,-6,3.11,.72,.21,'#e8f1cd',.9)}}
 else{flat(0,.019,-2.3,60,5.25,'#393b44');for(let k=-5;k<6;k++)flat(k*3,.023,-1.15,1.3,.12,'#fbc26d');
  const carA={...makeCar(-6,id===3?16:18,3.9-(id===3?2.1:1.4)*approach,-3.21,-PI/2,id===3?'#b63530':'#edac56'),showroom:true,displaySize:1};vehicle(carA,false)
 }
 for(let i=0;i<2;i++){
  const departing=!!m.alternate&&i===0,moving=i?1-approach:departing?end:0,x=(i?1:-1)*(.97+moving*2.4),z=i?.06-.69*moving:0;
  const turn=i?-PI*.59:PI*.59+(departing?PI*end:0),gesture=c.i===i?(c.act>=2?'wave':c.beat%3?'speaking':'reach'):'listen';
  humanoid(m.actors[i],x,z,turn,worldTime*6,Math.sin(moving*PI)*.94,.018,1,moving>.05&&moving<.95?'':gesture,false)
 }
 tr();renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H)
}
