const units716={
 addr245:{name:'Apex Motor Lab',brand:'APEX',sign:'ECU  /  DYNO',hours:[10,22],ink:'#162838',stripe:'#52cbd6',skills:['tune','cal718','ecu718','box','set715'],tab:'engine',work:'ECU, tuning & transmission'},
 addr433:{name:'Offset Works',brand:'OFFSET',sign:'WHEELS  /  FITMENT',hours:[8,20],ink:'#3e3142',stripe:'#e28753',skills:['wheel','stance717','rim717','compound','pair'],tab:'wheels',work:'Wheels, tires & suspension'},
 addr365:{name:'Palm Sign Co',brand:'PALM',sign:'PAINT  /  GRAPHICS',hours:[9,21],ink:'#113d3c',stripe:'#e6a94f',paint:true,skills:['paint','finish','skin717','spoiler'],tab:'paint',work:'Resprays, liveries & aero'}
};
function convert716(l){
 const a=units716[l.id];if(!a)return;
 names658[l.id]=[a.name,a.work+' · 30% faster'];Object.assign(l,{n:a.name,desc:a.work+' · Specialty workshop',kind:'garage',symbol:'C',hours:a.hours,template:a.paint?'paint':'service',private:false,flip246:false,col:a.stripe});
}
function front716(l,face){
 if(!own(units716,l.id))return l.bounds;
 // Rear and side warehouses remain solid; the two lifts face the apron.
 const {x,z,w,d}=l.bounds,front=z+face*(d-19)*.5;
 tr();const stock=(a,b,W,D)=>{addSolid(a,b,W,D,8);box(a,0,b,W,8,D,'#667484');box(a,7.85,b,W+.25,.23,D+.26,'#283949')};
 stock(x,z-face*9.5,w,d-19);
 for(const s of [-1,1]){const a=x+s*(w+36)*.25;stock(a,front,(w-36)*.5,19);for(let n=-1;n<=1;n++)box(a+n*3.8,3.25,front+face*9.56,3,1.48,.12,'#314854')}
 return {x,z:front,w:36,d:19}
}
// Give the moving shutter actual depth. The opening faces the shop's road,
// not an opaque sky plane two steps behind the threshold. Keep this scenic
// layer in room coordinates so it never adds colliders or duplicate cars.
function street716(x,id,lane){
 const v=units716[id],day=G.h>6&&G.h<19,sun=day?'#9fc9dc':'#23314b';
 const b=L[id].bay701,d=b.doors[lane-1],a=road(street(d.z)),sign=b.face;
 flat(x,.001,9,6.91,7.7,'#848586');flat(x,-.006,18,36,14,'#475363');
 for(const s of [-1,1]){
  for(let i=0;i<4;i++)flat(x+1.73*s,.012,6.14+1.4*i,.09,.82,b.stripe);
  const m=x+s*2.58;cylinder(m,0,6.33,.113,1.05,b.stripe,9);cylinder(m,.74,6.33,.12,.14,'#ebdfba',9);
  box(x+3.06*s,0,8.81,.47,4.67,7.5,'#59616b');box(x+s*2.78,.25,7.46,.09,.84,4.48,b.ink)
 }
 for(let i=-5;i<=5;i++)flat(x+i*2.73,.008,16.82,1.49,.059,'#ebcf81');
 box(x,-.13,26,45,.35,6.2,'#778478');
 for(let j=-3;j<=3;j++){
  const n=hash652(id+'view'+j),m=x+6.9*j,h=3+n%8;
  box(m,.03,30,6.74,h,4.1,['#9c8273','#718d93','#b8b39f','#735c59'][n%4]);box(m,h,30,6.91,.25,4.27,'#394555');
  for(let f=1;f<h-1;f+=2.1)for(let i=-1;i<=1;i++)box(m+1.96*i,f,27.86,1.55,.98,.16,day?'#486074':i===0?'#eba762':'#303a49',day?0:i===0?.66:0);
  cylinder(m+2.54,0,23,.135,3.5,'#79644f',7);oval(m+2.54,3.97,23,1.73,1.44,1.67,day?'#477a51':'#233c3d',8)
 }
 box(x,0,36,65,32,.05,sun,.28);
 const cars=G.cars.filter(c=>!c.removed&&!c.stored&&abs(c.z-a)<7.3&&abs(c.x-d.x)<16&&!isOpenRide(c)).slice(0,4);
 if(!cars.length)cars.push({x:d.x+sign*1.39,z:a+2.17,col:v?.stripe||'#5396a6'});
 for(const c of cars){const i=x+(c.x-d.x)*sign,z=17+(c.z-a)*.62*sign;box(i,.31,z,4.12,.7,1.76,c.col);box(i,1,z,2.42,.54,1.56,'#33485d');box(i,1.54,z,2.48,.068,1.59,c.col);for(const n of [-1,1])link([i+1.25*n,.339,z-.96],[i+1.25*n,.339,z-.68],.33,'#1e252e',.33,11)}
 for(let i=-4;i<4;i++){const m=x+3.91*i;flat(m,.01,11.78,3.855,1.61,'#bfb7a6');if(!i){cylinder(m+1.91,0,12,.077,5,'#39454b',7);box(m+1.91,4.74,12,.347,.29,.79,'#fff2c2',.85)}}
}
const cultureLink716=(id='')=>tile('flag','Car meets & shops','Club nights · specialists · build judging',()=>show('clubs716',{id}));
const nights716={paint:['Coastline Classics','Vintage & restoration'],service:['Utility Social','Trail & utility'],addr245:['Boost Club','Engine & transmission'],addr433:['After Hours','Wheels & stance'],addr365:['Color Theory','Paint & graphics']};
function night716(){return shops646[mod(G.day-1,shops646.length)]}
function grade716(c,id){
 const b=rig(c),v=b.look717||{},style=v.design?1:0,fit=Number(!!v.wheel)+Number(!!v.drop||!!v.front||!!v.rear);
 const parts=levelOf501(c,'engine')+levelOf501(c,'tune')+(b.trans||0),gear=set715(c)!=='stock';
 const focus={paint:(CAR[c.type].used?22:4)+9*style,service:(trail44(c)?14:2)+(b.rack?9:0)+(b.compound==='trail'?8:0),addr245:Math.min(33,parts*4+gear*9),addr433:fit*13+(b.chassis||0)*3,addr365:style*24+(v.finish?8:0)}[id];
 return Math.min(100,Math.round(.21*c.hp+.16*(100-b.dust)+.08*(c.service??100)+Math.min(20,parts*1.6+4*fit+style*5+gear*5)+focus))
}
V.clubs716=o=>{
 const id=night716(),c=nearLift710(),l=L[id],meet=nights716[id],used=G.cool['night716_'+p.id]===G.day;
 const ready=c&&c.own&&!c.order702&&p.lot===id&&here710(c)&&serviceOpen(l)&&G.h>=16&&G.h<Math.min(l.hours[1]||24,20)-.5&&!p.q.length&&!G.heat;
 const showTime='4 PM – '+usClock44(Math.min(l.hours[1]||24,20));
 const main=`<section class="club716"><small>${days[mod(G.day-1,7)]} · ${showTime}</small><strong>${meet[0]}</strong><p>${esc(l.n)} · ${meet[1]}</p>${used?tag('Entered today','good'):btn(ready?'Enter '+CAR[c.type].n:'Find meet',()=>{
  if(!ready)return pinLocation(l);
  if(nearLift710()!==c||!shop647(c)||!c.own||G.cool['night716_'+p.id]===G.day)return;
  const points=grade716(c,id),r=rng(G.seed+G.day*719),field=['Bayside Crew','Westgate Motors','Team Vista','Route 12','Sundown'].map((n,i)=>[n+' · '+CAR[[30,44,41,13,4][(G.day+i)%5]].n,Math.floor(r(44,89))]);
  field.push(['You · '+CAR[c.type].n,points]);field.sort((a,b)=>b[1]-a[1]);const pos=field.findIndex(a=>a[0].startsWith('You ·'))+1,prize=[0,320,165,80][pos]||0;
  closeAll();G.cool['night716_'+p.id]=G.day;advance(.5);if(G.over)return;
  if(prize)transact(prize,'Car meet · '+meet[0]);skill('mechanic',.21);changeNeed({social:14,fun:21});saveTimer=39;
  show('standings716',{field,meet,pos,prize})
 },'small primary',false,ready?'flag':'pin')}</section>`;
 const order=shops646.slice();if(o.id&&order.includes(o.id))order.unshift(...order.splice(order.indexOf(o.id),1));
 return panel('Car culture','Palmera Motor Club',main+'<p>Bring your own car into a bay. Judges score condition, finish, parts and the night’s theme. Judging takes 30 minutes. Enter by '+usClock44(Math.min(l.hours[1]||24,20)-.5)+'.</p><div class="stack">'+order.map(k=>tile('tool',names658[k][0],names658[k][1]+' · '+hoursLabel(L[k]),()=>show('reception701',{id:k}),tag(k===id?'Today':'In '+mod(shops646.indexOf(k)-shops646.indexOf(id),shops646.length)+' d',k===id?'good':''))).join('')+'</div>',btn('Back',back),'narrow','flag')
};
V.standings716=o=>panel(o.meet[0],o.meet[1],`<section class="club716"><small>Judges’ result</small><strong>Place ${o.pos} / 6</strong>${o.prize?money(o.prize)+' paid out':'No podium this time'}</section>`+o.field.map(([n,v])=>timeFact(esc(n),v+' / 100')).join(''),btn('Leave meet',back),'narrow','flag');
