// Fixed road IDs, directed legs. The lower right lane on each ramp block
// remains connected to local addresses. No existing street is renumbered.
const routes88=[
 [-9,-7,-5,-7,18,'Arroyo','Motor Mile'],[-5,-7,0,-7,18,'Motor Mile','Civic Center'],
 [0,-7,0,-2,26,'Civic Center','Vista'],[0,-2,0,3,26,'Vista','Westgate'],[0,3,0,7,26,'Westgate','Harbor'],
 [-9,7,-4,7,18,'Millhaven','West Yards'],[-4,7,0,7,18,'West Yards','Harbor'],[0,7,5,7,18,'Harbor','East Shore']
];
const belt88=[null],edges88=[],junctions88=new Map(),frontage88=new Set();
function layBelt88(){
 for(const [i,j,I,J,sr,begin,end] of routes88){
  const deck88=belt88.length,ew=i!==I,span88=SPAN*((I-i)+(J-j)),d=ew?1:2;
  const e={i,j,I,J,x:road(i),z:road(j),dx:ew?1:0,dz:ew?0:1,a:d*PI/2,d,sr,span88,deck88,end,key:'span'+deck88,sign:1};
  const reverse={...e,i:I,j:J,I:i,J:j,x:road(I),z:road(J),dx:-e.dx,dz:-e.dz,a:e.a+PI,d:mod(d+2,4),end:begin,key:'back'+deck88,sign:-1};
  belt88.push(e);edges88.push(e,reverse);
  for(const l of [e,reverse]){
   const key=l.i*64+l.j,ls=junctions88.get(key)||[];ls.push(l);junctions88.set(key,ls);
   frontage88.add(l.i+':'+l.j+':'+l.d);frontage88.add((l.i+l.dx)+':'+(l.j+l.dz)+':'+mod(l.d+2,4))
  }
 }
}
layBelt88();
const at88=(e,x,z)=>(x-e.x)*e.dx+(z-e.z)*e.dz;
const nearEnd88=(e,t)=>Math.min(t,e.span88-t);
const rise88=t=>7.95*easeBody(portion(t,12,103));
const extra88=t=>easeBody(portion(t,78,149));
const width88=t=>4.38+extra88(t)*3.54;
const lane88=(t,outer=false)=>2.274+extra88(t)*(outer?3.49:-.187);
function bend88(e,t){return .746*extra88(nearEnd88(e,t))*sin(t*.021+e.deck88*1.87)}
function expressPoint88(l,t,outer=false){
 const e=belt88[l.deck88],s=l.sign>0?t:l.span88-t,w=nearEnd88(e,s),r=bend88(e,s)+l.sign*lane88(w,outer);
 const diff=u=>bend88(e,u)+l.sign*lane88(nearEnd88(e,u),outer);
 return {x:e.x+s*e.dx-r*e.dz,z:e.z+s*e.dz+r*e.dx,a:l.a+Math.atan((diff(s+1)-diff(s-1))*.5),cap:w<22?9.6:w<64?15.25:w<112?18.83:23.6,deck88:w>10.24?e.deck88:0}
}
function validDeck88(id,c){
 const e=Number.isInteger(id)&&belt88[id];if(!e||!c)return false;
 const t=at88(e,c.x,c.z),d=nearEnd88(e,t);
 return d>9.95&&abs(acrossLeg(e,c)-bend88(e,t))<width88(d)+.21
}
function carLevel88(c){
 const e=belt88[c.deck88];return e?rise88(nearEnd88(e,at88(e,c.x,c.z))):0
}
const separate88=(id,x,z,b)=>abs((id?carLevel88({deck88:id,x,z}):0)-carLevel88(b))>2.7;
function slope88(c){
 const e=belt88[c.deck88],t=at88(e,c.x,c.z),k=(rise88(nearEnd88(e,t+1))-rise88(nearEnd88(e,t-1)))*.5;
 return {x:c.x,z:c.z,dx:e.dx*k,dz:e.dz*k}
}
function directed88(c){
 const e=belt88[c.deck88];return cos(c.a-e.a)>=0?e:edges88[c.deck88*2-1]
}
function expressFrame88(c){
 const e=directed88(c),d=at88(e,c.x,c.z),t=e.sign===1?d:e.span88-d;
 return {d:e.d,a:e.a,offset:acrossLeg(e,c)-bend88(belt88[e.deck88],t)*e.sign,along:nearEnd88(e,t)}
}
function expressLimit88(c){const e=belt88[c.deck88],d=nearEnd88(e,at88(e,c.x,c.z));return d<54?48.3:d<111?64.4:80.45}
function shield88(c){
 const e=directed88(c),d=at88(e,c.x,c.z),left=e.span88-d,exit=left<119;
 const side=expressFrame88(c).offset;
 return `<div class="light-ahead" style="color:${exit||side<0?'#ffd081':'#80edd0'}">${side<0?'Wrong way':exit?'Merge · '+e.end:'SR '+e.sr+' · '+e.end} · ${usDistance44(Math.max(0,Math.round(left)))}</div>`
}
function arrivalLane88(c){
 const d=c.d,v=roadAxes[d];if(!v)return travelLane;
 return frontage88.has((c.ix-v[0])+':'+(c.iz-v[1])+':'+d)?5.85:travelLane
}
function rampCurb88(c){
 const i=street(c.x),j=street(c.z),x=abs(c.x-road(i)),z=abs(c.z-road(j));
 if(Math.min(x,z)>8.7||Math.max(x,z)<10.1)return false;
 return x<z?frontage88.has(i+':'+idx(c.z)+':2'):frontage88.has(idx(c.x)+':'+j+':1')
}
function levelGuide88(a,b,u){
 const id=a.deck88||b.deck88;if(!id)return 0;
 const e=belt88[id],d=nearEnd88(e,at88(e,mix(a.x,b.x,u),mix(a.z,b.z,u)));
 return d>10.24?id:0
}
function depart88(c){
 const e=directed88(c),r=expressFrame88(c),t=at88(e,c.x,c.z),end=Math.min(t+26,e.span88-9.25);
 if(r.offset<.2)return [];
 const q=expressPoint88(e,end),from={...drivingPoint(c),deck88:e.deck88},path=[from];
 if(end>t+.15)for(const v of guideCurve(from,q,q.cap))path.push({...v,deck88:nearEnd88(e,at88(e,v.x,v.z))>10.24?e.deck88:0});
 return [{edge:e,t:end,path,cost:pathMeters(path)}]
}
function mapPath88(a,b){
 if(!a||!b||!G||a.lot||b.lot||dist(a,b)<303||a.x<road(EDGE)||b.x<road(EDGE))return null;
 const c=car(),above=c&&dist(c,a)<1.5&&c.deck88;
 if(!c||lightRide(c)||dist(c,a)>1.51)return null;
 const metric=(a,b)=>abs(a.x-b.x)+abs(a.z-b.z);
 let best=null,low=above?Infinity:metric(a,b)*.96;
 for(const e of above?[directed88(c)]:edges88){
  const dx=b.x-road(e.I),dz=b.z-road(e.J),along=above?at88(e,a.x,a.z):0;
  const cost=(above?0:metric(a,e))+(e.span88-along)*.62+abs(dx)+abs(dz);
  if(cost<low){low=cost;best=e}
 }
 if(!best)return null;
 const end={x:road(best.I),z:road(best.J)},line=above?[]:gridRoute74(a,best);
 for(let t=above?at88(best,a.x,a.z)+12:16;t<best.span88-9;t+=23)line.push(expressPoint88(best,t));
 return [...line,end,...gridRoute74(end,b)]
}
const beltStops88=[['north88','Motor Mile',-5,-7,18,'Northbelt'],['capitol88','Civic Center',0,-7,26,'Northbelt & Central'],['vista88','Vista',0,-2,26,'Central'],['gate88','Westgate',0,3,26,'Central'],['port88','Harbor',0,7,18,'Central & Harbor'],['yard88','West Yards',-4,7,18,'Harbor'],['coast88','East Shore',5,7,18,'Harbor']];
function beltPage88(l){
 const list=beltStops88.map(t=>L[t[0]]).filter(Boolean),base=outside();
 const near=l||[...list].sort((a,b)=>dist(base,a)-dist(base,b))[0];
 let body=`<section class="ribbon88"><small>Palmera · Expressway guide</small><strong>${near.belt88[1]}</strong><span>SR ${near.belt88[4]} · ${near.belt88[5]}</span></section><p>Keep left under green signs for the elevated lanes. Keep right to stay on local streets. Ramps meet traffic lights and cross streets at each exit.</p><div class="stack">`;
 for(const t of [near,...list.filter(v=>v!==near)]){
  const [,name,,,sr,via]=t.belt88;body+=tile('pin',name,via+' · '+usDistance44(Math.round(dist(base,t))),()=>openMap(t.id),`<span class="route88">${sr}</span>`)
 }
 body+=tile('car','Canyon Freeway','Arroyo Heights ↔ Millhaven',()=>show('bypass74'),'<span class="route88">18</span>')+'</div>';
 return panel('Regional roads','SR 18 · SR 26',body,btn('Back',back,'grow')+btn('Set GPS · '+near.belt88[1],()=>pinLocation(near),'primary grow',false,'pin'),'narrow','car')
}
V.belt88=()=>beltPage88();