// 661 · A patrol car is a car. When it is wrecked the officer gets out, and
// nobody climbs back into a wreck and vanishes with it. An officer whose car
// is gone rides with another unit, or waits beside it for the tow.
const wreck661=c=>!c||c.hp<=0||c.removed||c.fuel<=0;
function bail661(c){
 if(c.removed||c.vacant||c.response||c.duty==='deployed'||c.post296||c.flooded||G.officers.some(o=>o.unit===c.id))return;
 if(c.post296)release296(c);
 sendOfficer(c);const o=G.officers.at(-1);if(o?.unit!==c.id)return;
 c.hazards=true;o.wreck661=true;o.hp=100;
 if(c.hit661>18){o.hp=cl(100-(c.hit661-12)*4.5,8,96);if(o.hp<34){o.down=true;o.groundUntil=worldTime+1e5}}
}
// True when the officer has no car to go back to and holds their ground.
function onFoot661(o,c,dt,d){
 if(!wreck661(c))return false;
 const u=police.filter(v=>v!==c&&!wreck661(v)&&!v.post296&&v.duty!=='hold296'&&!G.officers.some(b=>b!==o&&b.unit===v.id)&&dist(v,o)<46).sort((a,b)=>dist(a,o)-dist(b,o))[0];
 if(u){o.unit=u.id;o.mount338=false;return false}
 o.mount338=false;if(o.lot||d<14&&abs(car()?.s||0)<4)return false;
 o.order=o.check=0;o.motion=0;o.a+=ad(o.a,angle(o,p))*Math.min(1,dt*4);return true
}
function stranded661(o,c){
 if(watching||!o||o.lot||o.down||walkers.some(w=>w.witnessKey==='officer'+c.id))return;
 const at=freeFoot(o),a={witnessKey:'officer'+c.id,f:o.f,hp:o.hp||100,s:1.1,ph:0,dir:1,horizontal:true,memory:'I’m waiting for another unit to pick me up.',pause:worldTime+26};
 walkers.push(a);Object.assign(a,at,{lot:'',ride:0,gone:false,atRest:false,seated:false,a:o.a,motion:0,base:at.z,lo:at.x-25,hi:at.x+25});markArrival(a);bindCitizen(a);
 Object.assign(c,{vacant:true,stand:false,ai:false,s:0,hazards:true,pursuit:false,response:false,duty:''})
}
// An officer who is hurt is a medical call like anybody else, and brings help.
function downed661(){
 for(const o of G.officers)if(o.down&&!o.aid661){
  o.aid661=worldTime;const c=[...police,...G.cars].find(c=>c.id===o.unit);if(c){c.vacant=true;c.duty='deployed'}
  if(o.dead){scene661(o,'Officer killed');continue}
  if(G.heat){G.heat=Math.min(6,G.heat+1);G.search=Math.max(G.search,40);if(G.local.trail)G.local.trail.level=Math.max(4,G.local.trail.level||0)}
  recordCase('Officer down',o.f.name,'Medical help requested');if(dist(o,outside())<60)toast('Radio: “Officer down. Send medical.”','var(--red)');
  try{dispatch201(o,'injury')}catch(e){}
 }
}
// 661 · What happens after somebody dies. The body stays where it is. Someone
// has to find it, a patrol closes the area off, a detective looks at what is
// really there, and the medical examiner takes the person away. Nothing here
// knows who did it unless a witness, a plate or a camera says so.
const list661=()=>G.scenes661??=[];
const who661=s=>s.key?.startsWith('d')?G.officers.find(o=>'d'+o.unit===s.key):actorFor(s.key)||walkers.find(w=>personKey(w)===s.key);
function scene661(a,cause,extra={}){
 if(watching||!a?.f)return null;const pk=personKey(a);if(!pk||list661().some(s=>s.key===pk))return null;
 const lot=sceneLot(a),q=lot?L[lot].entry||L[lot]:a,s={key:pk,name:a.f.name,cause,x:a.x,z:a.z,px:q.x,pz:q.z,lot,at:now(),phase:0,from:worldTime,leads:extra.leads||[],ev:extra.ev||0,by:extra.by||'',gun:extra.gun||''};
 a.groundUntil=worldTime+1e6;a.gone=false;list661().push(s);if(list661().length>12)list661().shift();saveTimer=39;return s
}
// The part of the street the scene takes up, and its two vehicles.
function spots661(s){
 const c=streetAccess({x:s.px,z:s.pz}),v=c.vertical,sd=v?Math.sign(s.px-c.x)||1:Math.sign(s.pz-c.z)||1;
 return [-7,7].map(d=>v?{x:c.x+sd*6.6,z:c.z+d,a:sd>0?0:PI}:{x:c.x+d,z:c.z+sd*6.6,a:sd>0?PI/2:-PI/2})
}
function park661(s,k){
 const q=spots661(s)[k?1:0];if(G.cars.some(c=>!c.removed&&dist(c,q)<6.2)||!p.lot&&visible(q,3)&&dist(q,p)<75&&worldTime-s.from<34)return false;
 const c=makeCar(nextCarId(),k?12:8,q.x,q.z,q.a,k?'#e9e6df':'#253b5d');Object.assign(c,{vacant:true,stand:false,transient:true,scene661:s.key,hazards:true});G.cars.push(c);return true
}
function tick661(){
 if(watching||!G)return;downed661();
 for(const s of [...list661()]){
  const a=who661(s),age=worldTime-s.from,hours=now()-s.at;s.from=Math.min(s.from,worldTime);
  if(a&&s.phase<4){a.dead=a.down=true;a.gone=false;a.groundUntil=worldTime+1e6}
  const next=()=>{s.phase++;s.from=worldTime;saveTimer=39};
  if(s.phase===0){
   const e=G.local.log.find(e=>e.id===s.ev),told=e&&(e.reported||e.pending),seen=[...people(),...(s.lot?p.lot===s.lot?guests:[]:walkers)].some(b=>b!==p&&b!==a&&!b.down&&!b.gone&&!b.ride&&!b.dead&&sceneLot(b)===s.lot&&dist(b,s)<15);
   if(told||seen&&age>7||hours>2.5){next();recordCase('Death',s.name,'Found · '+(told?'reported to police':'called in by a passer-by'))}
  }else if(s.phase===1&&(age>16||hours>.6)){if(park661(s,0)||age>60||hours>1.2)next()}
  else if(s.phase===2&&(age>22||hours>1.2)){if(park661(s,1)||age>60||hours>1.8){next();open661(s)}}
  else if(s.phase===3&&(age>38||hours>2.4)){
   if(a&&!s.lot&&!p.lot&&dist(s,p)<9&&age<90)continue;
   next();if(a){a.gone=true;a.groundUntil=0}
   if(dist({x:s.px,z:s.pz},outside())<50)toast('The medical examiner has taken '+s.name.split(' ')[0]+' away.')
  }else if(s.phase===4){
   const cs=G.cars.filter(c=>c.scene661===s.key);if(cs.length&&(p.lot||!cs.some(c=>visible(c,3)&&dist(c,p)<80)||age>70))for(const c of cs){c.removed=true;G.cars.splice(G.cars.indexOf(c),1)}
   if(!cs.length&&(!s.due||now()>s.due))close661(s)
  }
 }
}
// Evidence, not certainty. Names come from people who saw a face; a plate
// leads to its owner; shops and banks record video; casings only link two
// scenes to the same gun, they do not name anybody.
function open661(s){
 const e=G.local.log.find(e=>e.id===s.ev),st=e?.statements||[],leads=new Set(s.leads);
 if(st.some(w=>w.person&&w.filed!==false&&!w.failed&&w.call))leads.add('A witness knows the face');
 if(st.some(w=>w.vehicle&&w.call)&&s.by)leads.add('A plate number');
 if(s.lot&&!L[s.lot].private&&s.by)leads.add('Security video');
 if(s.gun){leads.add('Casings');if(list661().some(b=>b!==s&&b.gun===s.gun))leads.add('Casings match another scene')}
 s.leads=[...leads];const strong=s.leads.filter(l=>/face|plate|video/.test(l)).length,r=rng(hash652(s.key+s.at.toFixed(1)));r();
 s.known=s.by&&r()<[.06,.42,.74,.9][Math.min(3,strong)];s.due=now()+(strong?5+r()*16:20+r()*40);
 publish111('Police','Death investigation in '+district(s.px,s.pz),'Police are asking anyone who was in the area to call the records desk. The person’s family has been told.',district(s.px,s.pz));
 for(const b of people())if(b!==p&&b.id&&relation(b.id,s.key.slice(1)).trust>20)moodlet('sad','I lost '+s.name+'.',36,84,b,true)
}
function close661(s){
 const i=list661().indexOf(s);if(i>=0)list661().splice(i,1);
 if(s.known&&G.people[s.by]&&!detained(G.people[s.by])){
  const e=logDispatch('Homicide investigation',{x:s.px,z:s.pz},{player:s.by,level:5,statements:[],reported:true,known:true,status:'Suspect identified · '+s.leads.filter(l=>/face|plate|video/.test(l)).join(', ')});
  G.local.bolos.push({id:e.id,kind:'Homicide',area:district(s.px,s.pz),person:s.by,at:now(),until:now()+240,level:5,carId:0,outfit:null,vehicle:''})
 }else recordCase('Investigation',s.name,'No suspect identified · file stays open');
 saveTimer=39
}
function draw661(){
 if(p.lot)return;
 for(const s of G.scenes661||[]){
  if(s.phase<2||s.phase>4||s.lot||dist(s,p)>70)continue;
  const n=8,at=i=>[s.x+3.1*sin(i*TAU/n),s.z+3.1*cos(i*TAU/n)];tr();
  for(let i=0;i<n;i++){const [x,z]=at(i),[u,v]=at(i+1);cylinder(x,0,z,.16,.05,'#26262c',7);cylinder(x,.04,z,.12,.62,'#ff7a2f',7,.03);link([x,.58,z],[u,.58,v],.022,'#f3cf3a',.022,4)}
  tr();if(s.phase===3){tr(s.x,s.z,0);box(0,.02,0,.74,.34,1.86,'#e8e6e0');tr()}
  if(s.phase<4)for(const k of [0,1]){const o=s['o'+k]??=0,f=crew661(s,k),q={x:s.x+(k?3.9:-3.8),z:s.z+(k?1.1:-1.4)};if(visible(q,1))humanoid(f,q.x,q.z,angle(q,s)+(k?0:PI),worldTime*.2,0,0,1,k&&s.phase===3?'reach':'')}
 }
}
const crews661=new Map();
function crew661(s,k){const id=s.key+k;let f=crews661.get(id);if(!f){const r=rng(hash652(id)),g=r()<.4?'woman':'man';f=profile({name:'Officer '+pickSeed(r,familyNames),gender:g,age:int(r(27,55)),look:k?45:16,shades:false,hair:5,pal:{skin:pickSeed(r,swatches.skin),shirt:k?'#e4e0d6':'#24344f',pants:'#1f2738'}});crews661.set(id,f)}return f}
function read661(raw,g){
 return arr(raw).slice(-12).filter(s=>s&&typeof s.key==='string'&&/^[rwgd][\w-]{1,30}$/.test(s.key)&&Number.isFinite(s.x)&&Number.isFinite(s.z)).map(s=>({key:s['key'],name:text(s.name,'Someone',40),cause:text(s.cause,'Death',40),x:num(s.x),z:num(s.z),px:num(s.px),pz:num(s.pz),lot:own(L,s.lot)?s.lot:'',at:num(s.at,0,0,1e8),phase:int(s.phase,0,0,4),from:0,leads:arr(s.leads).slice(0,6).map(l=>text(l,'',40)),ev:int(s.ev),by:own(g.people,s.by)?s.by:'',gun:text(s.gun,'',30),known:!!s.known,due:num(s.due,0,0,1e8)}))
}
