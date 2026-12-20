function seat244(){
 const q=p?.q?.[0];return q?.idle198&&p.q.length===1&&q.elapsed>=.68&&q.station?.condition>0&&p.lot&&p.lot===q.where&&!p.ride&&!G.surrender&&!G.heat&&!G.accident&&roomFurniture().includes(q.station)?q:null
}
function returnSeat244(q){
 const old=q?.seat244;
 if(!old||p.q.length||G.over||G.heat||G.accident||G.surrender||inFacility()||p.lot!==old.where||p.ride||old.station.condition<=0||!roomFurniture().includes(old.station))return;
 old.elapsed=1;old.path=[];p.q.push(old);hudTimer=0
}
function seatTime244(q,h){
 if(q.seat244&&q.live.beacon&&!q.live.beacon.air100&&q.where===p.lot&&!G.over)recover198(h,'sit',q.station)
}
function saveSeat244(){
 const q=seat244()||p.q[0]?.seat244;if(!q||q.where!==p.lot)return;
 const {k,i,j,r}=q.station;return {lot:q.where,id:p.id,k,i,j,r,at:q.sat198??now()}
}
function restoreSeat244(){
 const v=G.seat244;delete G.seat244;
 if(v.id!==p.id||v.lot!==p.lot||!p.lot||p.ride||p.q.length||inFacility()||G.heat||G.accident||!chairs198.includes(v.k))return;
 const f=roomFurniture().find(f=>!f.prop&&f.k===v.k&&f.i===v.i&&f.j===v.j&&f.r===v.r&&f.condition>0);
 if(!f||dist(furnPos(f),p)>3.5)return;
 const q={kind:'lounge198',label:'Sit',index:-1,fee:0,duration:0,idle198:true,option:'rest198',day:G.day,sat198:num(v.at,now(),0,now())};
 prepareStep(q,f,p);q.elapsed=1;q.total=40;q.path=[];p.q.push(q)
}
function visibleSet244(f){
 if(!setWorks100(f))return false;const s=seat244();if(!s)return false;
 const a=furnPos(s.station),b=furnPos(f),r=f.r*PI/2;
 return dist(a,b)<10.6&&(a.z-b.z)*cos(r)-(a.x-b.x)*sin(r)>.14&&roomLine213({...a,seated:true},b)
}
function screens244(){return roomFurniture().filter(f=>screenKeys82.includes(f.k)&&visibleSet244(f)).sort((a,b)=>dist(p,furnPos(a))-dist(p,furnPos(b)))}
function selectedTV244(o){
 const set=ui.findLast(v=>v.id==='screen82'),index=o.index??set?.arg.index;
 if(index!=null)return roomFurniture()[index];
 return seat244()?screens244().find(f=>o.tuner82||smart82.includes(f.k)):closestFixture(o.tuner82?screenKeys82:smart82)
}
function readySet244(o){const f=selectedTV244(o);return f&&visibleSet244(f)&&(o.tuner82||smart82.includes(f.k))}
function remote244(){
 if(!seat244())return;
 const sets=screens244();if(sets.length===1)openTV82(sets[0]);else show('seated244')
}
function hitTV244(x,y){
 let best,near=Infinity;
 for(const f of screens244()){
  const tip=fixturePoint(f,0,.02),mid=project(tip.x,1.13,tip.z);if(!mid||mid.d>=near)continue;
  const w=Math.max(18,(f.k==='tube82'?.62:1.1)*CAM.scale/mid.d),h=Math.max(18,.74*CAM.scale/mid.d);
  if(abs(x-mid.x)<w&&abs(y-mid.y)<h){best=f;near=mid.d}
 }
 if(!best)return false;openTV82(best);return true
}
function seatButtons244(q){
 if(!q?.idle198||!seat244())return '';
 return (screens244().length?`<button data-key="y" aria-label="TV remote" title="TV remote · ${keyHint('y')}">${ic('desktop',15)} TV</button>`:'')+`<button data-key="u" aria-label="Seat options" title="Seat options · ${keyHint('u')}">${ic('grid',15)}</button>`
}
function seatNote244(f){
 const s=seat244();if(!s)return '';
 return `<div class="seatInfo244">${ic('desktop',15)} ${visibleSet244(f)?'Watching from '+esc(objectName(s.station))+' · '+usDistance44(Math.round(dist(furnPos(f),furnPos(s.station)))):'No clear view from this seat'}</div>`
}
V.seated244=()=>{
 const q=seat244();if(!q)return panel('Seat options','',btn('Back',back,'fill'));
 const f=q.station,sets=screens244(),items=sets.map(v=>tile('desktop',esc(objectName(v)),(smart82.includes(v.k)?'Beacon & live TV':'Live TV')+' · '+usDistance44(Math.round(dist(furnPos(f),furnPos(v)))),()=>openTV82(v))).join('');
 const actions=['book','journal','breathe',...(f.k==='table'?[]:['nap'])].map(k=>{
  const [name,icon,h]=pause198[k];return btn(`<span>${name}<small>${spanLabel(h)}</small></span>`,()=>startSeat198(f,k),'',false,icon)
 }).join('');
 const food=['snack','fruit','biscuit','wrapMeal','coffee','tea','water',...bottleStages].filter((k,i,all)=>G.inv[k]>0&&all.indexOf(k)===i&&ITEMS[k]);
 const bites=food.length?`<h3>In your bag</h3><div class="actions">${food.map(k=>btn(esc(ITEMS[k][0])+' × '+G.inv[k],()=>useItem(k),'small',false,ITEMS[k][1]==='water'?'water':'food')).join('')}</div>`:'';
 const stats=['comfort','energy','food'].map(k=>stat(NEEDS[k][0],Math.round(p.need[k])+'%')).join('');
 return panel(objectName(f),'Seated since '+usClock44(q.sat198??now()),`<div class="stats">${stats}</div><h3>Within reach</h3><div class="stack">${items||'<small>No TV in view from this seat.</small>'}${tile('phone',handUnit().model.n,'Open phone',()=>show('phone'))}</div><h3>Take a break</h3><div class="seat198">${actions}</div>${bites}`,btn('Stay seated',back,'grow')+btn('Stand up',()=>{stand198();closeAll()},'primary grow'),'narrow','home')
};