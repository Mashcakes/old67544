function readGreen87(v,day){
 return {moisture:num(v?.moisture,.45,.05,1),canopy:num(v?.canopy,.68,.15,1),care:int(v?.care,0,0,day),day:int(v?.day,0,0,day),seen:int(v?.seen,0,0,31),walks:int(v?.walks,0,0,100000)}
}
const green87=()=>G.green87??=readGreen87(null,G.day);
function rainfall87(){
 const f=green87(),v=bay86(),wet=G.weather==='Rain'||outlook72(Math.floor(now()/4)-1)==='Rain';
 f.moisture=cl(f.moisture+(wet?.21:G.weather==='Clouds'?.018:-.046)-solar85().season*.017,.05,1);
 f.canopy=cl(f.canopy+(f.moisture-.39)*.038+(.61-f.canopy)*.04,.15,1);
 v.waste=cl(v.waste+.037*(.57-f.canopy)*(wet?2:.3),0,.96);
 v.grass=cl(v.grass+.011*(f.canopy-.58),.08,1)
}
const fieldStatus87=()=>green87().moisture<.23?'Dry trails':green87().moisture>.76?'High water':G.weather==='Rain'?'Muddy trails':'Trails open';
function outdoors87(){return tile('sun','Río Palma · '+fieldStatus87(),'Woods, river crossings and Pelican Marsh',()=>show('place',{id:'bend87'}))}
function greenPage87(l){
 const g=green87(),{animal,biome}=l.green87,near=sightHere(l)&&canPlayOutside(),t=solar85(),light=t.height>-.04,where=parkPins87.findIndex(row=>row[0]===l.id),bit=1<<where;
 const seen=!!(g.seen&bit),raining=G.weather==='Rain';
 let body=`<div class="trail87"><small>${esc(biome)} · ${fieldStatus87()}</small><strong>${l.n}</strong><span>${l.desc}</span><div>${ic('sun',17)} ${usClock44(t.rise)} – ${usClock44(t.set)}</div></div>`;
 if(!near)body+=tile('pin','Set directions','Arrive at the trail marker on foot',()=>openMap(l.id));
 const follow=()=>{
  if(!sightHere(l)||!canPlayOutside()||!light||g.day===G.day)return;
  const duration=.5,live={outdoors:true,category:'excursion',place:l.id,title:'Wildlife count',parts:['Follow the trail','Listen and look','Record observations'],motions:['notes','photo','notes'],speaker:'Park ranger',detail:where>1?'Where should we look first?':'Where are you hearing that sound?',choice:where>1?['By the reeds','Under the bridge']:['In the canopy','Near the roots'],replies:['Let’s take a closer look.','Stay still for a moment.']};
  guardTime(duration,()=>{if(!sightHere(l)||g.day===G.day)return;livedStep('photo','Wildlife count',duration,0,null,live,()=>{
   g.day=G.day;g.walks++;g.seen|=bit;skill('logic',.24);changeNeed({fun:12,comfort:4,energy:-4});moodlet('calm','A little time outside.',3,31,p,true);logMemory('Spotted a '+animal.toLowerCase()+' at '+l.n+'.','happy');msg('Parks · '+l.n,animal+' recorded. Your field book has '+parkPins87.filter((_,i)=>g.seen&(1<<i)).length+' of 5 sightings.');hudTimer=0
  })})
 };
 body+=`<div class="stack green87">`+tile('eye',g.day===G.day?'Count logged today':'Join a wildlife count',!light?'Daylight only':(seen?animal+' · seen before':'Look for '+animal.toLowerCase())+' · 30 min',follow,'',!near||g.day===G.day||!light);
 body+=tile('heart',g.care===G.day?'Habitat tended':'Restore native plants',raining?'Postponed during rain':'45 min · reduce runoff into the bay',()=>{
  if(!sightHere(l)||!canPlayOutside()||g.care===G.day||G.weather==='Rain')return;
  simpleActivity('Native planting',0,.75,{fun:9,energy:-8,hygiene:-8},'calm','body',()=>{g.care=G.day;g.canopy=cl(g.canopy+.048,0,1);bay86().waste=Math.max(0,bay86().waste-.041);logMemory('Replanted native shrubs at '+l.n+'.','happy')})
 },'',!near||g.care===G.day||raining||!light);
 body+=`</div><div class="box">${bar('Tree cover',g.canopy*100,'#80d59c')}${bar('Soil moisture',g.moisture*100,'#6fcddd')}<p>Trees trap sediment after rain. More cover means clearer water and healthier seagrass downstream.</p></div><h3>Field book · ${parkPins87.filter((_,i)=>g.seen&(1<<i)).length} of 5</h3>`;
 for(const [i,[id,name,,,,,,,bird]] of parkPins87.entries())body+=tile((g.seen&(1<<i))?'check':'pin',name,(g.seen&(1<<i)?'Logged · ':'Look for ')+bird,()=>openMap(id));
 return panel('Parks & rivers',district(l.x,l.z)+' · '+usClock44(G.h),body,btn('Back',back,'grow')+btn('Bay health',()=>show('bay86',{id:'beach',tab:'health'}),'grow',false,'water'),'narrow','sun')
}
function animateGreen87(){
 const time=worldTime,s=solar85(),wet=airMix72()[2],summer=s.season;
 if(abs(p.z-center(0))<112&&p.x>road(-8)-80){
  tr();const speed=.71+green87().moisture*1.71;
  for(let k=Math.floor(p.x/4)-31;k<=Math.ceil(p.x/4)+32;k++){
   const x=k*4+mod(time*speed+k*3.816,4),off=hash86(k,141);
   if(x<road(-8)+11||x>451||abs(road(street(x))-x)<11.3)continue;
   const z=riverZ87(x)+riverWidth87(x)*(.65-off*1.32);if(!visible({x,z},2))continue;
   flat(x,.084,z,1.04+.8*sin(time+k),.065,wet>.36?'#9eb6a9':'#acded6',.24)
  }
 }
 for(let i=0;i<parkPins87.length;i++){
  const l=L[parkPins87[i][0]];if(!l||dist(p,l)>112)continue;
  const t=time*(.57+.067*i),a=t+i*4.1,river=i>=2;
  const X=l.x+sin(a*.41)*(i===2?17:11),Z=river?riverZ87(X)+cos(a*.76)*2.13:l.z+8*sin(t*.39);
  if(!visible({x:X,z:Z},6))continue;
  if(i===0||i===2){
   const fox=i===0,side=cos(a*.41)>0?1:-1,fur=fox?'#b96639':'#684738',q=fox?{x:l.x+1.61*sin(t),z:l.z+13*sin(a*.23)}:{x:X,z:Z};
   if(!fox&&abs(q.x-l.x)<2.65||fox&&(solid(q.x,q.z,.45)||dist(q,p)<1.04))continue;
   tr(q.x,q.z,fox?cos(a*.23)>0?PI:0:side*PI/2,fox?.369+.025*cos(t*9):.095);
   oval(0,0,0,.17,.167,.412,fur,6);oval(0,.138,-.37,.157,.153,.163,fur,6);box(0,.081,-.523,.13,.079,.109,'#302725');
   for(const j of [-1,1]){box(j*.08,.157,-.505,.025,.027,.028,'#1f2732');if(fox){tapered(j*.08,.24,-.37,.119,.188,.095,.018,.013,fur);for(const h of [-1,1])link([j*.088,0,h*.236],[j*.125,-.319,h*.228+h*j*.119*sin(time*6)],.062,'#52332d',.042,4)}}
   link([0,0,.289],[.157*sin(t*2),.24,.812],.092,fur,.149,6);oval(.157*sin(t*2),.25,.84,.092,.091,.126,fox?'#f8d9bb':fur,5)
  }else if(s.height>-.12){
   const high=i===4?2.91:4.31,feather=i===1?'#773737':i===3?'#30789f':'#ceded8';tr(X,Z,a,high+sin(a)*1.26,i===4?1.61:.86);oval(0,0,0,.116,.097,.29,feather,6);
   link([0,.03,-.24],[0,.077,-.47],.056,'#e29b3f',.012,4);for(const wing of [-1,1])polygon([pt(0,.04,-.15),pt(wing*.57,.21*sin(time*6),.07),pt(0,.046,.24)],feather)
  }
  tr();if(dist(p,l)>52||wet>.64||summer<-.26)continue;
  for(let j=0;j<10;j++){const x=l.x+cos(t*.33+j*8.12)*(12+j),z=l.z+sin(a*.26+j)*(river?4:19),h=1.53+.73*sin(t*1.28+j);if(s.height<.06)box(x,h,z,.067,.073,.064,'#ffe061',1);else if(!river)for(const b of [-1,1])polygon([[x,h,z],[x+b*.145,h+.116*sin(t*14),z-.068],[x,h,z+.079]],j%3?'#ffb346':'#e1db9d',1,.48)}
 }tr()
}