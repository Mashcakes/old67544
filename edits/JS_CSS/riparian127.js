// Species positions are functions of city time, the habitat and the same
// bank curves used by swimming. No pedestrian slots or per-frame spawning.
const species127=['White-tailed deer','Mallard','Striped mullet'];
const fringe127=()=>!p?.lot&&(abs(p.z-center(0))<72&&p.x>head126-44&&p.x<510||drives127.some(d=>dist(p,d)<88));
function herds127(time){
 if(!fringe127())return [];
 const groups=[],g=green87(),bay=bay86(),lit=solar85().height,fast=p.ride?Math.min(1,abs(car()?.s||0)*.18):runAnim>.85?1:0;
 for(const d of drives127){
  if(dist(p,d)>88)continue;
  const i=d.x<-700?-1:1,t=time*.12+i*4.81,u=sin(t),a=cos(t)>0?PI:0;
  // Two open paths between the trees. Raise the head at a passing hiker,
  // retreat to the tree line for a fast car rather than crossing into it.
  const x=d.x-2.57*i+sin(t*1.43)*.51,z=d.z+u*24.8,near=dist({x,z},p),flight=cl(1-near/(4+fast*13),0,1);
  const side=Math.sign(u||1),cover=side*flight*(fast?10:3.5);
  const place={x,z:z+cover};if(solid(place.x,place.z,.43))continue;
  groups.push({...place,a:flight>.4?side>0?PI:0:a,k:0,pace:abs(cos(t)),alert:near<11,young:g.canopy>.56&&lit<.73})
 }
 if(abs(p.z-center(0))<70&&lit>-.083){
  const start=Math.round(p.x/31),along=mod(time*.82,91);
  for(let i=start-3;i<=start+3;i++){
   const k=mod(i,2)?1:2,t=time*(k===1?.73:1.14)+i*2.417;
   const x=i*31+(k===1?sin(t*.159)*9:sin(t*.18)*12+3*sin(along*.069));
   if(x<head126+4||x>457||abs(x-p.x)>67)continue;
   const width=width126(x),z=riverZ87(x)+(k===1?.55*cos(t*.204):.27*sin(t*.35))*width;
   const sep=dist({x,z},p),scare=cl(1-sep/6,0,1),delta=scare*(z>p.z?1:-1)*width*.31;
   if(k===2&&hash86(i,621)>cl(.29+bay.fish*.91-.33*bay.waste,.16,1))continue;
   groups.push({x,z:z+delta,k,a:(k===1?cos(t*.159):cos(t*.18))>0?PI/2:-PI/2,pace:t,alert:scare>.01,young:g.canopy>.49&&bay.waste<.56})
  }
 }
 return groups
}
function animal127(t){
 const {x,z,pace,a,k,alert,young}=t;if(!visible(t,6.25))return;
 // Upper traffic can pass directly over a school, but a solid deck is
 // never treated as a wildlife viewing window.
 if(k&&span126(x,z)&&!under126(p)&&abs(x-p.x)>7)return;
 if(!k){
  for(let child=0;child<=Number(young);child++){
   const X=x+(x<center(-1)?-1:1)*child*1.09,Z=z+child*1.56*cos(a),u=.108*sin(worldTime*7.39)*pace;
   if(solid(X,Z,.22)||dist(p,{x:X,z:Z})<.74)continue;
   tr(X,Z,a,.093,child?.68:1);const fur=child?'#b47940':'#ae6b3c',h=alert?1:pace;
   oval(0,.852,0,.213,.261,.567,fur,7);oval(0,.754,-.137,.195,.169,.358,'#d8ae74',6);
   for(const i of [-1,1])for(const j of [-1,1]){
    const at=[i*.13,.439,j*.336-u*i*j];link([i*.112,.741,j*.33],at,.077,fur,.055,5);link(at,[i*.131,.02,j*.322+u*i*j],.056,'#663c27',.034,5)
   }
   link([0,.91,-.347],[0,1.22+h*.14,-.584],.174,fur,.096,6);oval(0,1.256+h*.139,-.621,.142,.157,.222,fur,6);oval(0,1.215+h*.139,-.82,.115,.085,.11,'#5c4333',6);
   for(const s of [-1,1]){link([s*.08,1.348+h*.143,-.569],[s*.221,1.537+h*.14,-.53],.067,'#bc8c63',.023,6);oval(s*.117,1.3+h*.14,-.681,.021,.028,.023,'#3b241f',5)}
   oval(0,.969,.528,.1,.158,.083,'#f0dfb9',6)
  }
 }else if(k===1){
  for(let i=0;i<(young?3:1);i++){
   const X=x-sin(a)*.71*i,Z=z+riverZ87(X)-riverZ87(x)+sin(t.pace+i)*.22;
   tr(X,Z,a+.133*sin(t.pace+i),.094+.015*sin(t.pace*2+i),i?.61:1);
   oval(0,.044,0,.187,.143,.331,i?'#ae7d41':'#9d9787',7);oval(0,.207,-.214,.127,.142,.128,i?'#d8aa53':'#25665d',7);box(0,.16,-.358,.137,.04,.121,'#ffb64e');
   for(const s of [-1,1]){oval(s*.107,.235,-.262,.021,.018,.023,'#1b2536',5);link([s*.12,.005,.13],[s*.38,.005,.54],.018,'#bfdfcb',.006,4)}
  }
 }else{
  const n=2+Math.floor(6*bay86().fish);
  for(let i=0;i<n;i++){
   const u=sin(t.pace*1.8+i*.918),x1=x-.61*i*sin(a),z1=z+riverZ87(x1)-riverZ87(x)+.5*cos(i*5)+.25*u;
   const skip=alert?0:Math.max(0,sin(t.pace*.97+i*5)-.896)*2.73;
   tr(x1,z1,a+.261*u,.083+skip);oval(0,0,0,.061,.019+skip*.063,.229,skip>.041?'#bcccc6':'#255961',5);
   if(skip>.076)polygon([pt(0,0,.17),pt(0,-.091,.31),pt(0,.075,.33)],'#729c94');
   else flat(0,.016,.21,.038,.21,'#8dd5bf',.31)
  }
 }tr()
}
function waste127(l){
 const k=l.j?1:-1,j=l.j?6.3:5.92,x=l.x+k*j,z=l.j?center(l.j)+5.27:riverZ87(x)-width126(x)-1.68;
 return {x,z}
}
function drawHabitat127(time){
 if(!fringe127())return;
 for(const t of herds127(time))animal127(t);
 if(green87().clean127===G.day)return;
 for(const [id] of parkPins87){
  const l=L[id];if(!l||dist(l,p)>55)continue;const q=waste127(l);if(!visible(q,1.2))continue;
  if(p.q[0]?.live?.cleanup127===id&&p.q[0].elapsed>p.q[0].total*.68)continue;
  tr(q.x,q.z,.376,.091);cylinder(.123,0,-.006,.069,.187,'#c7694a',7,.073);cylinder(.123,.168,-.006,.071,.021,'#eee2c4',7);box(-.184,.011,.2,.234,.032,.183,'#ede7c8');box(.29,.011,.312,.133,.014,.15,'#eed845');tr()
 }
}
function find127(){
 if(!fringe127()||p.ride||p.q.length||G.heat||!canPlayOutside()||runAnim>.86)return null;
 const seen=green87().observed127;
 return herds127(worldTime).filter(t=>{
  if(seen[t.k]===G.day||dist(p,t)>[17,14,12][t.k]||t.k&&span126(t.x,t.z)&&!under126(p))return false;
  if(t.k)return !span126(p.x,p.z)||under126(p)||abs(t.x-p.x)<15;
  return clearLine(p,t,.16)
 }).sort((a,b)=>dist(p,a)-dist(p,b))[0]
}
function observe127(t){
 const nowHere=find127();if(!nowHere||nowHere.k!==t.k)return toast('They moved on. Follow quietly.');
 const k=t.k,name=species127[k],g=green87(),h=.1;p.a=angle(p,t);camYaw=p.a;camHold=5;camPitch=.134;
 livedStep('photo','Observe · '+name,h,0,null,{outdoors:true,category:'excursion',seconds:4.2,title:name,parts:['Stand still','Watch the group','Record the sighting'],motions:['listen','photo','notes']},()=>{
  if(g.observed127[k]===G.day)return;g.observed127[k]=G.day;skill('logic',.114);changeNeed({fun:6});stress(-3);saveTimer=38;
  logMemory('Recorded a '+name.toLowerCase()+' in the field book.','happy');banner(name,'Field book · '+g.observed127.filter(Boolean).length+' of 3 local observations')
 })
}
function cleanBank127(l){
 const g=green87(),spot=waste127(l);if(g.clean127===G.day||p.ride||!canPlayOutside()||p.lot||dist(p,spot)>3.85)return;
 p.a=angle(p,spot);const h=.167;
 livedStep('tidyPark','Clear trail litter',h,0,null,{outdoors:true,category:'excursion',cleanup127:l.id,seconds:5.48,title:l.n,parts:['Check the area','Pick up litter','Sort the recycling'],motions:['notes','tidyPark','packUp']},()=>{
  if(g.clean127===G.day)return;g.clean127=G.day;g.rescued127++;const b=bay86();b.waste=cl(b.waste-.063,0,.96);changeNeed({fun:6,hygiene:-5,energy:-3});skill('cleaning',.21);G.rep=cl((G.rep||0)+1,-100,100);saveTimer=38;
  if(g.rescued127%3===0)publish111('Environment','Neighbors keep the water clean','Volunteers at '+l.n+' collected litter before it washed out to the bay.','Parks',l.id);
  banner('Trail clear','Less runoff into Palmera Bay · '+g.rescued127+' cleanups')
 })
}
function fieldOffer127(){
 if(!fringe127()||!canPlayOutside())return null;
 if(green87().clean127!==G.day)for(const [id] of parkPins87){const l=L[id];if(l&&dist(p,waste127(l))<3.85)return ['r','Pick up litter',()=>cleanBank127(l)]}
 const t=find127();if(t)return ['r','Observe '+species127[t.k].toLowerCase(),()=>observe127(t)];return null
}
// Leave an upper trail at its ramp, not through the handrail. The final
// waypoint is either dry ground or a short wade. Any manual move cancels.
function bankWalk127(l,swim=false,hike=false){
 if(!sightHere(l)||!canPlayOutside()||p.ride||p.lot)return;
 const q=waste127(l),b=span126(p.x,p.z),route=[];
 const d=wood127(l,5);
 if(d&&hike){
  // Follow the exact 68 sections drawn in reserve87 and cross the drive
  // at the two painted crossings, returning to the same trail marker.
  const a=l.z<d.z?-PI/2:PI/2;
  for(let i=0;i<=68;i++){
   const v=a+TAU*i/68;route.push({x:d.x+27*cos(v)*(1+.064*sin(4*v)),z:d.z+27*sin(v)})
  }
  route.push({x:l.x,z:l.z})
 }else{
  if(b?.foot&&!under126(p)){
   const z=b.z-b.run-.38;
   route.push({x:p.x,z},{x:q.x,z})
  }
  route.push(q);
  if(swim)route.push({x:q.x,z:riverZ87(q.x)});
  if(hike){
   const end=l.id==='delta87'?445:road(l.i+1)+18;
   for(let x=q.x+2;x<end+2;x+=2){const X=Math.min(end,x);route.push({x:X,z:riverZ87(X)-width126(X)-2.08})}
  }
 }
 if(hike)route.at(-1).arrival127=d?'Forest loop':l.id==='delta87'?'Beach walk':'Riverwalk';
 closeAll();resetKeys();walkTarget=route.reduceRight((next127,t)=>({...t,next127,hike127:true}),null);
 camYaw=angle(p,walkTarget);camHold=2;
 toast(hike?'Following the trail · move to stop.':swim?'Walking down to the water. Move to stop.':'Look for a discarded can beside the path.')
}
function fieldNotes127(l,near){
 const g=green87(),w=wood127(l,5),t=near&&find127(),q=waste127(l),clean=g.clean127===G.day,place=w?'Two-way scenic drive · '+speedText(16)+' · striped trail crossings':'Swim from the bank · '+current126(l.x).toFixed(1)+' m/s east · '+tide85().name;
 let html=`<div class="box"><b>${place}</b><p>${w?'Follow the foot loop to spot deer. Approach at a walk.':'Walk below the road or take the upper path. Watch for mallards and schools of mullet in daylight.'}</p>${bar('Bay water quality',(1-bay86().waste)*100,'#88d6c0')}</div>`;
 if(near)html+=tile('pin',w?'Walk the loop':l.id==='delta87'?'Walk to the beach':'Follow the riverwalk',w?'Woodland circuit · cross at the painted stripes':'Eastbound trail · walk under the road bridge',()=>bankWalk127(l,false,true));
 if(w)html+=tile('car','Trailhead parking',L[w.lot].n,()=>openMap(w.lot));
 else if(near){const rest=p.bio.stamina<16||p.hp<30||needsCrutches(p);html+=tile('body','Swim from bank',rest?'Recover before swimming':'Follow the ramp and wade in · move to cancel',()=>bankWalk127(l,true),'',rest)}
 const walk=()=>bankWalk127(l);
 html+=`<details class="box" ${near?'open':''}><summary>Field notes · ${g.observed127.filter(Boolean).length} of 3</summary><p>Walk quietly. Use Observe when an animal is within view.</p>${species127.map((name,i)=>timeFact(name,g.observed127[i]?'Day '+g.observed127[i]:i?'Riverbanks':'Forest loops')).join('')}${t?btn('Observe '+species127[t.k],()=>observe127(t),'fill primary'):''}</details>`;
 if(near)html+=tile('heart',clean?'Cleanup complete':dist(p,q)>3.85?'Walk to litter':'Pick up litter',clean?g.rescued127+' trail cleanups':'Keep litter out of waterways · 10 min',dist(p,q)>3.85?walk:()=>cleanBank127(l),'',clean);
 return html
}
