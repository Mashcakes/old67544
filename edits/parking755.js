// Local +z runs out from reception, +x toward row B. Door and apron
// coordinates come from the same shop transform, including north fronts.
const lines755='#f0ecdd',gold755='#f1bd55',asphalt755='#555e65';
const guest755=[30.48,33.96];
function shopPaving755(l,b,h){
 const end=b.end755=(road(l.j+Number(b.face>0))-b.z)*b.face-7.4;
 const apron=35.94,walk=end-3.21;
 flat(0,.029,(h+apron)*.5,37.72,apron-h,asphalt755);
 flat(0,.037,(h+walk)/2,2.93,walk-h,'#b9b4a9');
 for(let i=h+2.53;i<walk;i+=2.53)flat(0,.044,i,2.93,.033,'#8b8c89');
 for(const s of [-1,1]){
  const x=s*8.75;
  flat(x,.031,(apron+end)/2,7.25,end-apron+.029,asphalt755);
  // Flared apron at the street, pedestrian path continuous over both cuts.
  for(const r of [-1,1]){
   const u=x+r*3.61;
   quad(pt(u,.036,end-3.56),pt(u+r*1.5,.036,end),pt(u,.036,end),pt(u-r*.16,.036,end-3.12),asphalt755);
   flat(u,.045,(apron+end-3.53)/2,.094,end-3.53-apron,lines755)
  }
  for(let j=-3;j<=3;j++)flat(x+j,.048,end-1.88,.5,1.85,'#ddd9c8');
  flat(x-1.78,.047,end-3.47,3.36,.19,lines755);
  flat(x,.046,end-4.48,.106,2.22,gold755);
  accessCuts.push({x:b.x+x*b.face,z:b.z+end*b.face,width:8.09,horizontal:true,why:'Keep the lot entrance clear',shop755:l.id});
  const shoulder=(w,c)=>{flat(w,.046,(apron+walk)/2,3.66,walk-apron,c);flat(w,.052,walk-.042,3.68,.102,'#c5c1b1')};
  shoulder(s*3.29,'#788363');
  flat(s*15.62,.037,(apron+walk)/2,6.42,walk-apron,'#85886d');
  flat(s*18.78,.041,(apron+h)/2,.16,apron-h,'#c9c2b6');
  flat(s*15.61,.043,apron,6.4,.17,'#c9c2b6');
  flat(s*1.48,.048,(walk+h)/2,.092,walk-h,lines755)
 }
}
function side755(s,h,ink,stripe){
 const cx=s*15.21,w=6.48;
 // Wheel stops sit against the outer edge, not across the door swing.
 const row=(first,count,paint)=>{
  flat(cx,.037,first+1.74*(count-1),w,count*3.48,'#444e56');
  for(let j=0;j<=count;j++)flat(cx,.046,first-1.74+j*3.48,w,.111,paint);
  for(let j=0;j<count;j++){
   const z=first+j*3.48;
   box(s*18.03,.043,z,.205,.097,1.89,'#c2b9a9');
   for(const dir of [-1,1])box(s*18.03,.14,z+dir*.64,.219,.012,.245,gold755);
   if(count===3)number755(s,z,j,paint)
  }
 };
 row(14.24,3,gold755);row(guest755[0],2,lines755);
 // Mounted on the outboard piers, with no signpost in front of a car.
 box(cx,1.76,h+.212,4.82,1.3,.124,ink);box(cx,1.76,h+.284,4.82,.083,.033,stripe);
 facadeType(cx,2.61,h+.303,s<0?'PICKUP A':'PICKUP B',4.14,.506,lines755,.58);
 facadeType(cx,2.094,h+.303,'7 DAYS  /  TOW AWAY',4.12,.241,'#ffdfaa',.44);
 flat(cx,.038,25.86,6.47,5.49,'#898b88');
 for(let n=-2;n<=2;n++)flat(cx+n*1.22,.043,25.86,.038,5.49,'#737775');
 for(let j=0;j<8;j++)flat(s*(2.21+j*1.3),.05,11.04,.71,1.39,lines755);
 for(let j=0;j<7;j++)flat(s*(2.45+j*1.47),.051,26.08,.66,1.57,'#d9d8cb');
 flat(s*8.71,.049,12.21,5.73,.196,lines755);
 paintArrow104((x,z)=>pt(8.75*s+x,.056,18.39-z),.84,lines755,.04);
 const x=s*3.11;
 for(let r of [-1,1])flat(x+r*1.32,.049,17.69,.11,10.48,gold755);
 for(let n=0;n<7;n++){
  const d=12.59+1.454*n;quad(pt(s*1.79,.051,d),pt(s*4.43,.051,d+1.41),pt(s*4.43,.051,d+1.54),pt(s*1.79,.051,d+.13),gold755)
 }
 flat(s*1.68,.051,17.69,.16,10.57,'#b74c44');
 // Put the sign on the verge, clear of the last parking space.
 box(cx,1.28,36.64,2.85,.76,.08,ink);box(cx,1.25,36.687,2.85,.069,.028,stripe);
 cylinder(cx,.03,36.64,.06,1.27,'#7a8284',6);propBounds(cx,36.64,.13,.13,2.04);
 facadeType(cx,1.67,36.709,'VISITOR',2.43,.386,lines755,.49)
}
function number755(s,z,i,c){
 // Stencil numbers face the driver on the aisle side of either row.
 const mark=(u,v,w,d)=>flat((12.78+v)*s,.055,z+s*u,d,w,c);
 if(!i)return mark(0,0,.104,.899);
 for(const v of [-.397,0,.397])mark(0,v,.54,.095);
 mark(.224,.208,.092,.349);mark(i===1?-.224:.224,-.208,.092,.349)
}
function mapLots755(g,x,z,d){
 g.save();
 for(const id of shops646){
  const b=L[id]?.bay701;if(!b||abs(b.x-x)>d*.86+60||abs(b.z-z)>d*.86+60)continue;
  g.save();g.translate(b.x,b.z);g.scale(b.face,b.face);
  g.fillStyle='#465463';g.fillRect(-18.87,9.5,37.74,26.44);
  for(const s of [-1,1]){
   g.fillStyle='#465463';g.fillRect(8.75*s-3.62,35.94,7.24,b.end755-35.94);
   for(const n of [14.24,17.72,21.2,...guest755]){
    g.fillStyle=n<23?'#e7b65e':'#d9e4e7';g.fillRect(15.21*s-3.21,n-1.62,6.42,3.24);
    g.fillStyle='#364556';g.fillRect(15.21*s-2.8,n-1.21,5.6,2.42)
   }
  }
  g.fillStyle='#b6ada1';g.fillRect(-1.46,9.5,2.92,b.end755-12.71);g.restore()
 }
 g.restore()
}
function courtMap755(g){
 g.save();g.translate(COURT553.x,COURT553.z);g.fillStyle='#394552';
 for(const s of [-1,1])for(let i=0;i<10;i++)g.fillRect(-19.74+i*4,22*s-3.11,3.48,6.22);
 g.fillStyle='#263344';g.fillRect(-32.6,-14.31,9.15,28.62);g.restore()
}
function curb741(c){
 if(!c||c.deck88||c.bay710||lightRide(c))return;
 for(const id of shops646){
  const b=L[id]?.bay701;if(!b)continue;
  const x=abs(c.x-b.x),z=(c.z-b.z)*b.face;if(x>18.92||z<9.54||z>b.end755+.2)continue;
  if(c.apron729?.id===id&&still729(c))return {zone755:'Pickup '+code729(c.apron729.n)+' · '+short227(Math.floor(c.apron729.since/24)+8)};
  if(x<1.82)return {reason:'Reception walkway · keep clear'};
  if(z>35.95) return abs(x-8.75)<4.07?{reason:'Keep the lot entrance clear'}:{reason:'Sidewalk'};
  if(x>=11.84&&z>=12.35&&z<=23.1)return {reason:'Reserved · workshop pickup only'};
  if(x>11.84&&z>28.61){
   const a=boundsFor(c),dx=abs(a.cs)*a.w+abs(a.sn)*a.l,dz=abs(a.cs)*a.l+abs(a.sn)*a.w;
   return abs(x-15.21)+dx<3.39&&guest755.some(v=>abs(v-z)+dz<1.8)?{zone755:'Visitor space · Free parking'}:{reason:'Park inside one space'}
  }
  return {reason:x>11.84&&z>23?'Reception walkway · keep clear':'Tow away · keep shop access clear'}
 }
}
function debug755(c){
 const v=checkCurb(c);
 return group371('Parking survey',esc(v.zone755||v.reason||(v.bay576?'Motor Court · '+v.bay576:v.l?v.l.n+' · '+v.bay.bay:'Outside a marked lot')),timeFact('Tow zone',towZone163(c,v)?'Yes':'No')+timeFact('Shop spaces','6 pickup · 4 visitor per site'))
}
// The old crossing cut straight through the two center stalls. Convert the
// unused north and south stubs to walks around the ends of the marked rows.
function plaza755(x,z,l){
 tr(x,z);const e=l.parking.half;
 for(const s of [-1,1]){
  flat(0,.027,28.94*s,2.9,35.22,'#aa9f90');
  flat(0,.032,12.51*s,2*e+6,2.77,'#b1a697');
  for(const j of [-1,1]){
   flat(j*(e+1.63),.031,7.63*s,2.78,7.02,'#ada594');
   flat(j*e*.5,.049,10.98*s,e,.138,'#dfd6bf')
  }
  if(l.id==='mileLot'){
   for(let j=-2;j<=2;j++)flat(s*(e+1.63),.075,1.36*j,2.75,.63,'#eee8d6');
   paintArrow104((u,t)=>pt(s*(e+11+t),.062,u+1.75*s),.73,lines755,.035)
  }
 }tr()
}
function bay755(l,b){
 const x=b.x-l.x,z=b.z-l.z,s=Math.sign(z),special=b.zone!=='general',c=stallTint[b.zone];
 flat(x,.059,z,3.6,6.14,'#404956');flat(x,.066,s*4.1,3.73,special?.215:.105,c);
 flat(x-1.86,.065,z,.1,6.24,lines755);if(b.bay%l.parking.count===0)flat(x+1.86,.065,z,.1,6.24,lines755);
 box(x,.066,s*9.95,2.18,.094,.237,'#c9bdae');
 if(!special)return;
 // Pavement symbols for accessible, short stay and EV, not three crosses.
 flat(x,.069,z,1.91,1.91,b.zone==='access'?'#3576b6':'#247373');
 const dot=(u,v,r,col=lines755,h=.074)=>disc(x+u*s,h,z+v*s,r,r,col,14);
 const line=(a,d,u,v,r=.065)=>{
  const l=Math.hypot(u-a,v-d)||1,dx=(d-v)*r/l,dz=(u-a)*r/l;
  const q=(i,j)=>pt(x+i*s,.083,z+j*s);
  quad(q(a+dx,d+dz),q(u+dx,v+dz),q(u-dx,v-dz),q(a-dx,d-dz),lines755)
 };
 if(b.zone==='short'){dot(0,0,.72);dot(0,0,.583,'#247373',.079);line(0,0,0,.41);line(0,0,-.36,-.2)}
 else if(b.zone==='access'){
  dot(.168,-.24,.485);dot(.168,-.24,.35,'#3576b6',.079);dot(.1,.618,.169);
  line(.11,.357,.08,-.084,.087);line(.12,.22,-.29,.22);line(.11,-.084,-.357,-.084,.083);line(-.36,-.07,-.567,-.483);line(-.567,-.483,-.752,-.421)
 }else{
  const q=(i,j)=>pt(x+i*s,.08,z+j*s);
  polygon([q(-.184,.769),q(.516,-.072),q(-.031,-.025)],lines755);
  polygon([q(.131,-.763),q(-.472,.085),q(.074,.046)],lines755)
 }
}
function rows755(x,z){
 for(const s of [-1,1]){
  for(const n of [18.86,25.17])flat(x,.012,z+s*n,40,.111,'#ded3b9');
  flat(x,-.011,z+s*26.64,43.36,2.65,'#958d86');
  flat(x-21.49,-.008,z+s*20.8,2.41,14.34,'#958d86');
  for(let j=0;j<5;j++)flat(x-21.52,.022,z+s*(14.62+j*.71),2.5,.307,lines755);
  paintArrow104((u,t)=>pt(x+14.45+t*s,.016,z+12.9*s+u),.735,lines755,.037)
 }
}
