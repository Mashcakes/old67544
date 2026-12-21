// Coordinates are relative to the centre line of the last two streets. Both
// sides use the same profile: traffic, a parking strip, a walk, then sand.
const lastStreet=road(9),curbStart=7.5,bayCenter=9,footway=12.3,sandLine=lastStreet+14.1;
const bayLength=7.4,bayOffset=i=>8.6+bayLength*i;
function drawSeafront(east,index){
 const q=toSea(east,center(index),lastStreet);
 tr(q.x,q.z,east?-PI/2:0);
 flat(0,-.078,5.34,SPAN,10.68,'#414351');
 for(const side of [-1,1]){
  flat(0,-.045,side*.18,SPAN-17,.085,'#e8bd70');
  flat(0,-.042,side*6.65,SPAN-16,.13,'#e4dbbf');
  for(let i=0;i<5;i++){
   const u=side*bayOffset(i);
   flat(u,-.049,bayCenter,bayLength,3,'#535766');
   flat(u-side*bayLength*.5,-.024,bayCenter,.1,2.98,'#f4eada');
   flat(u,-.024,curbStart,bayLength-.46,.107,'#f4eada')
  }
  flat(side*bayOffset(4.5),-.024,bayCenter,.1,2.98,'#f4eada')
 }
 for(let i=-4;i<=4;i++)flat(0,-.023,i*1.6,3.3,.77,'#e3ded4');
 flat(0,-.02,footway,SPAN,3.6,'#bdb6a7');
 flat(0,-.012,10.61,SPAN,.23,'#f2e4ce');flat(0,-.011,13.92,SPAN,.35,'#c59473');
 for(let i=-12;i<=12;i++)flat(i*4.56,-.009,footway,.035,3.13,'#9b958d');
 if(index===8){
  // One continuous pavement square where the two walks turn the corner.
  const s=east?-1:1,cap=east?10.5:sandLine-lastStreet;
  if(!east)flat(SPAN*.5+5.25,-.078,5.25,10.5,10.5,'#414351');
  flat(s*(SPAN+cap)*.5,-.02,footway,cap,3.6,'#bdb6a7');
  flat(s*(SPAN*.5+5.25),-.014,10.61,10.5,.23,'#f2e4ce');
  flat(s*(SPAN*.5+7.05),-.011,13.92,14.1,.35,'#c59473')
 }
 tr()
}
function shoreCars(add,r,fleet){
 for(const east of [true,false])for(let i=EDGE;i<9;i++){
  const mid=center(i),offset=(i%2?1:-1)*bayOffset((i-EDGE)%5),q=toSea(east,mid+offset,lastStreet+bayCenter);
  if(!east){
   // Move any cars rolled by the original south curb generator into marked bays.
   const spare=[0,1,2,3,4].flatMap(k=>[bayOffset(k),-bayOffset(k)]).filter(d=>d!==offset);
   for(const c of fleet)if(!c.ai&&abs(c.z-lastStreet-6)<.01&&abs(c.x-mid)<SPAN*.5&&spare.length){
    spare.sort((a,b)=>abs(mid+a-c.x)-abs(mid+b-c.x));c.x=mid+spare.shift();c.z=q.z
   }
  }
  add(pickSeed(r,[0,1,2,4,5,6,15,19]),q.x,q.z,east?0:PI/2,pickSeed(r,paints))
 }
}
function perimeterWalk(a){
 const k=a.wid-306,i=EDGE+Math.floor(k/6),v=k%6,east=v%2===0,horizontal=!east;
 const base=v<4?lastStreet+footway+(v>=2?.55:-.55):road(EDGE)+9.57;
 const lo=road(i)+10.7,hi=road(i+1)-10.7;
 const along=center(i)+(v%4<2?-1:1)*(2.7+mod(G.seed+a.wid*7,12));
 Object.assign(a,freeFoot(toSea(east,along,base)),{base,lo,hi,horizontal,dir:v%4<2?1:-1,a:horizontal?PI/2:PI})
}
