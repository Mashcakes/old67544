function supply164(place,water){
 let best=null,low=Infinity;
 for(const yard of worksPlots114)if(yard.water===water){const d=dist(yard,place);if(d<low){best=yard;low=d}}
 return best
}
function network164(){
 for(const y of worksPlots114){
  const id='grid164_'+y.i+'_'+y.j,area=district(y.x,y.z),name=area+(y.water?' Water Station':' Substation');
  spot(id,name,y.i,y.j,y.x-center(y.i),y.z-center(y.j)+y.face*5.34,'life',y.water?'W':'P','Palm Current · '+(y.water?'Water distribution':'Electric service'),true);
  y.id=id;y.name=name;L[id].col=y.water?'#63c9f3':'#ffc971';L[id].grid164=y
 }
 for(const l of entrances)for(const water of [false,true]){
  const y=supply164(l,water);if(!y)continue;
  y.roofs++;if(!l.private&&!['home','loft','residence'].includes(l.template))y.shops++
 }
}
function demand164(y,h=G.h){
 if(!y)return 0;
 const work=h>7&&h<18,peak=h>=17&&h<21,split=y.shops/Math.max(y.roofs,1);
 const heat=Math.min(15,abs(tempNow()-22)*1.14),water=y.water;
 const pressure=water?14*(h>=6&&h<10)+11*peak+(G.weather==='Rain'?0:6):heat+21*peak;
 return cl(Math.round(33+Math.min(18,y.roofs*.075)+(work?split*22:5)+pressure+4*sin(now()*.32+y.j)),24,99)
}
const crewStatus164=()=>G.grid114.reported&&G.grid114.dispatch164>now()-.17?'Crew en route':'Crew on site';
function serviceHere164(y){return outage114()===(y.water?2:1)&&supply164(homeLot(),y.water)===y}
function zoneNote164(y){return (serviceHere164(y)?crewStatus164():demand164(y)+'% demand')+' · '+y.roofs+' addresses'}
function station164(l){
 const y=l.grid164,g=G.grid114,active=serviceHere164(y),local=supply164(homeLot(),y.water)===y;
 let body=`<div class="bureau-head"><small>Palm Current · ${district(l.x,l.z)}</small><strong>${l.n}</strong><p>${l.desc}</p></div>${bar(y.water?'Water demand':'Electrical load',demand164(y),y.water?'#7bc4ef':'#f9b068')}${timeFact('Addresses served',y.roofs)}${timeFact('Businesses & public buildings',y.shops)}${timeFact('Status',active?crewStatus164()+' until '+usClock44(g.end):'In service')}`;
 if(local)body+='<p class="note">This facility serves your home. View your meter or report an interruption with Palm Current.</p>';
 return panel(l.n,'Public works',body+gridLink114(),btn('Back',back)+btn('Set GPS',()=>pinLocation(l),'primary',false,'pin'),'narrow',y.water?'water':'tool')
}
function supplyPanel164(){
 let body='<h2>Local network</h2><div class="stack">';
 for(const water of [false,true]){const y=supply164(homeLot(),water);if(y)body+=tile(water?'water':'tool',y.name,zoneNote164(y),()=>show('place',{id:y.id}))}
 const f=serviceNeed164();return body+'</div><h2>Home services</h2>'+visitCard164()+(G.grid114.visit164?'':tile('tool',f?'Repair '+FURN[f.k][0].toLowerCase():'Maintenance check',f?Math.round(f.condition)+'% condition · $30 on completion':'Everything is in good shape.',()=>bookVisit164('maintain'),'',!f||G.cash<30))
}
function readVisit164(t){
 if(!t||!t.home||!own(L,t.home)||!t.clean&&!own(FURN,t.k)||!(t.end>t.arrival&&t.arrival>=0))return null;
 const arrival=num(t.arrival);return {home:t.home,clean:!!t.clean,k:t.clean?'':t.k,i:int(t.i),j:int(t.j),arrival,end:num(t.end,arrival+.5,arrival,arrival+2),on:!!t.on}
}
const serviceNeed164=()=>G.room.fs.filter(f=>f.condition<99).sort((a,b)=>a.condition-b.condition)[0];
const visitTitle164=t=>t.clean?'Deep clean':FURN[t.k][0]+' repair';
function visitCard164(){
 const g=G.grid114,t=g.visit164;if(!t)return '';
 return `<div class="box"><div class="between"><b>${visitTitle164(t)}</b>${tag(t.on?'On site':'Booked','good')}</div>${timeFact('Arrival',dayStamp(t.arrival))}${timeFact('Finish',dayStamp(t.end))}${timeFact('Cash on completion',money(t.clean?40:30))}${t.on?'':btn('Cancel visit',()=>{if(g.visit164===t&&!t.on){g.visit164=null;saveTimer=38;redraw(true);toast('Visit canceled · no charge.')}},'small fill')}</div>`
}
function bookVisit164(mode){
 const clean=mode==='clean',f=serviceNeed164(),g=G.grid114;
 if(g.visit164)return toast('A visit is already booked.');if(clean?G.room.clean>=99:!f)return toast(clean?'Your home is already clean.':'No repairs needed.');
 const l=homeLot(),yard=supply164(l,false),eta=(16+Math.ceil(dist(l,yard)/81)+Math.round(demand164(yard)/6))/60;
 let arrival=now()+eta;if(mod(arrival,24)>19)arrival=Math.floor(arrival/24)*24+32;else if(mod(arrival,24)<8)arrival=Math.floor(arrival/24)*24+8;
 const end=arrival+(clean?1:.5),t={clean,home:l.id,arrival,end,k:f?.k||'',i:f?.i||0,j:f?.j||0,on:false};
 confirmBox(visitTitle164(t)+'?',`Allow the crew into ${l.n} from ${dayStamp(arrival)} to ${usClock44(end)}. Pay ${money(clean?40:30)} cash on completion. You can be out.`,()=>{
  if(g.visit164||homeId()!==l.id)return back();g.visit164=t;saveTimer=38;msg('Home services',visitTitle164(t)+' booked · '+dayStamp(arrival)+'.');back();redraw(true)
 },'Book visit')
}
function tickVisit164(g,to){
 const t=g.visit164;if(to<t.arrival)return;
 const f=!t.clean&&G.room.fs.find(v=>v.i===t.i&&v.j===t.j&&v.k===t.k&&v.condition<99);
 if(t.home!==homeId()||!(t.clean?G.room.clean<99:f)){
  g.visit164=null;msg('Home services','Visit canceled. No matching work at the original address. No charge.');saveTimer=38;return
 }
 if(!t.on){t.on=true;if(to<t.end)msg('Home services','Crew on site · '+visitTitle164(t)+' until '+usClock44(t.end)+'.')}
 if(to<t.end)return;g.visit164=null;saveTimer=38;
 const title=visitTitle164(t),fee=t.clean?40:30;
 if(G.cash<fee||!spend(fee,title))return msg('Home services','Payment unavailable. No work completed. Rebook when ready.');
 if(t.clean){G.room.clean=100;if(inHome70())moodlet('calm','Your home is spotless.',5,44)}else f.condition=100;
 msg('Home services',title+' complete · '+money(fee)+' paid.');toast(title+' complete.','var(--green)')
}
// A safety vest and tool cart at a live work site, not a new routable actor.
function crewDraw164(){
 if(!G?.grid114||watching||p.lot)return;
 const g=G.grid114,h=homeLot(),fault=outage114();if(!fault&&!g.visit164?.on)return;
 const crew=(x,z,a,mode)=>{
  if(dist({x,z},p)>68||!visible({x,z},3))return;
  tr(x,z,a);const yellow='#ffca49',navy='#263346',trim='#e9ecdb',skin='#bb8266',y=sin(worldTime*3.37)*.083;
  for(const s of [-1,1]){
   const v=s*.115;box(v,.05,0,.196,.805,.22,navy);box(v,.024,-.034,.21,.13,.28,'#302f38');
   link([s*.215,1.295,0],[s*.283,1.049,-.12],.086,navy,.075,5);link([s*.283,1.049,-.12],[s*.146,1.08+y*s,-.333],.072,navy,.057,5);
   box(s*.14,1.037+y*s,-.327,.093,.113,.115,trim)
  }
  tapered(0,.777,0,.454,.591,.307,.521,.313,mode===3?'#66c6c6':yellow);box(0,.952,0,.494,.066,.325,trim);box(0,1.167,0,.517,.058,.326,trim);
  box(0,1.293,0,.182,.198,.183,skin);tapered(0,1.43,0,.241,.278,.246,.308,.279,skin);cylinder(0,1.669,-.027,.202,.037,yellow,8);cylinder(0,1.698,0,.183,.119,yellow,8,.126);
  box(0,.996,-.381,.341,.382,.052,'#444454');box(.78,.1,0,.542,.594,.404,navy);box(.78,.669,0,.576,.076,.441,'#e0a331');
  for(const k of [-1,1])box(.78+k*.214,.03,0,.091,.142,.305,'#181b23');
  cylinder(.78,.74,0,.092,.163,'#ff942d',6,.071,sin(worldTime*6)>.61?.81:.13);tr()
 };
 if(fault&&crewStatus164()==='Crew on site'){
  const y=supply164(h,fault===2);if(y)crew(y.x+2.22,y.z+4.25*y.face,y.face>0?0:PI,fault)
 }
 if(g.visit164?.on&&h.entry){
  for(const k of [1.64,-1.64,2.4,-2.4]){const x=h.entry.x+k,z=h.entry.z;
   if(!canStand({x,z},.62)||!p.ride&&dist({x,z},p)<.84)continue;
   crew(x,z,h.v>0?0:PI,3);break
  }
 }
}