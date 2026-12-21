// Regrade selected legs of the existing graph. Vertical stationing is
// south-positive, horizontal stationing east-positive, in metres. Both
// directions share the same signed offset, pavement and sidewalks.
const runs94=new Map(),courts94=new Map(),malls94=new Map();
for(const [i,j,name] of [[-4,-6,'Printers Court'],[6,-6,'Wren Walk'],[7,-4,'Laurel Green'],[-1,-4,'The Common'],[-3,-3,'Bell Gardens'],[1,-2,'Vista Green'],[1,1,'Cedar Walk'],[5,3,'Exchange Plaza']])malls94.set(i*32+j,{i,j,x:road(i),z:center(j),name});
function onWalk94(q){const l=malls94.get(street(q.x)*32+idx(q.z));return l&&abs(q.x-l.x)<7.95&&abs(q.z-l.z)<SPAN*.5-10?l:null}
function bendsOnMap94(line,a,b){
 const path=[],motor=!!(p?.ride||a.type!=null||a.ride);
 for(let j=0;j<line.length;j++){
  const q=line[j],t=line[j-1];
  if(t&&dist(t,q)>20){
   const v=abs(q.x-t.x)<.08,from=v?t.z:t.x,end=v?q.z:q.x,side=v?t.x:t.z,sign=Math.sign(end-from);
   if(sign&&abs(side-road(street(side)))<.11){
    let prev=null;
    for(let s=from+5*sign;(end-s)*sign>1;s+=6*sign){
     const i=v?street(side):idx(s),k=v?idx(s):street(side),r=run94(i,k,v),m=!!(v&&motor&&malls94.has(i*32+k));
     if(m&&k!==prev){
      const left=road(i+(b.x<side?-1:1)),z=road(k+Number(sign<0));
      path.push({x:side,z},{x:left,z},{x:left,z:z+SPAN*sign},{x:side,z:z+SPAN*sign});prev=k
     }else if(r){const shift=shift94(r,s-road(v?k:i));path.push(v?{x:side+shift,z:s}:{x:s,z:side+shift})}
    }
   }
  }
  path.push(q)
 }
 return path
}
const key94=(i,j,v)=>(i*32+j)*2+Number(v);
const run94=(i,j,v)=>runs94.get(key94(i,j,v));
const plot94=(i,j,side,end)=>mod(i*17-j*7+side*(3-i)+end*(j+4),7);
for(const [name,v,start,main,spans] of [
 ['Mariposa Drive',1,-5,false,[[-6,8.6,.39],[-5,-9.1,.57],[-4,-5.2,.39],[-2,6.55,.54]]],
 ['Mission Blvd',1,-7,true,[[-6,-6.24,.46],[-4,4.21,.55],[4,6.37,.41]]],
 ['Juniper Lane',1,-6,false,[[-6,8.6,.47],[-5,6.7,.59],[-4,-8.6,.54],[-2,8.2,.44],[4,-7.7,.58]]],
 ['Redwood Terrace',1,-8,false,[[4,8.1,.6],[7,-6.83,.47]]],
 ['Valley Drive',1,-4,false,[[-4,-8.26,.62],[-2,-7.3,.43]]],
 ['Vista Way',1,-1,false,[[-1,9.07,.45],[1,-5.79,.57]]],
 ['Orchard Walk',1,1,false,[[3,7.51,.57]]],
 ['Grand Blvd',1,2,true,[[2,-4.39,.57],[3,-5.57,.48]]],
 ['Tamarind Road',1,4,false,[[-5,-8.39,.53],[-1,4.27,.61],[4,-5.56,.56]]],
 ['Cypress Place',1,5,false,[[2,-8.73,.57]]],
 ['Coast Ave',1,6,true,[[-2,7.21,.43],[-1,-5.88,.56],[1,-7.93,.51],[2,7.85,.59]]],
 ['Coral Rise',1,7,false,[[-2,-7.93,.49],[1,9.36,.56],[2,7.72,.41]]],
 ['Orchard Row',0,-6,false,[[2,4.24,.47],[7,-3.12,.46]]],
 ['Orange Ave',0,-5,true,[[-4,3.44,.59],[-3,-4.12,.55],[1,3.95,.49]]],
 ['Laurel Street',0,-4,false,[[-7,3.65,.41],[5,-3.65,.6]]],
 ['Paseo Grande',0,-2,true,[[-8,4.1,.43],[5,-4.36,.52]]],
 ['Civic Promenade',0,4,false,[[3,3.02,.52],[4,-4.12,.6]]],
 ['Market Blvd',0,5,true,[[6,-4.1,.48]]],
 ['Merchant Street',0,6,false,[[2,-3.6,.49],[4,3.53,.57],[5,3.08,.44],[7,-3.24,.53]]]
])for(const [k,offset,apex] of spans){
 const i=v?start:k,j=v?k:start;
 runs94.set(key94(i,j,v),{name,v,i,j,x:road(i),z:road(j),main,offset,apex})
}
const roadRun94=l=>l&&!l.span88?run94(Math.min(l.i,l.I),Math.min(l.j,l.J),!l.dx):null;
function shift94(r,s){
 if(!r||s<12||s>SPAN-12)return 0;
 const u=(s-12)/(SPAN-24),v=u<r.apex?u/r.apex:(1-u)/(1-r.apex);
 return r.offset*easeBody(v)
}
function lane94(l,t,r,run){
 const s=l.d===0||l.d===3?SPAN-t:t,b=shift94(run,s),slope=shift94(run,s+.5)-shift94(run,s-.5);
 const w=easeBody(portion(Math.min(s,SPAN-s),10,34));
 const lane=r===travelLane?r-w*(run.main?1.08:.68):r;
 const x=l.x+t*l.dx-lane*l.dz+(run.v?b:0),z=l.z+t*l.dz+lane*l.dx+(run.v?0:b);
 return {x,z,a:l.a+Math.atan(slope)*(run.v?-1:1),cap:run.main?13.32:8.94}
}
function trace94(l,a,to,add){
 const r=roadRun94(l);if(!r)return;
 for(let t=alongLeg(l,a)+3.23;t<to-1;t+=3.23)add(lane94(l,t,travelLane,r))
}
function frame94(q){
 const v=abs(cos(q.a||0))>.7071,i=v?street(q.x):idx(q.x),j=v?idx(q.z):street(q.z),r=run94(i,j,v);if(!r)return null;
 const s=v?q.z-r.z:q.x-r.x;if(s<10||s>SPAN-10)return null;
 const cross=(v?q.x-r.x:q.z-r.z)-shift94(r,s);if(abs(cross)>11.5)return null;
 const d=v?cos(q.a)>0?0:2:sin(q.a)>0?1:3,dir=d===0||d===1?1:-1;
 return {a:d*PI/2+Math.atan(shift94(r,s+.5)-shift94(r,s-.5))*(v?-1:1),d,offset:dir*cross,curve:r,along:Math.min(s,SPAN-s)}
}
function steer94(c,d){
 const v=roadAxes[d],i=c.ix-v[0],j=c.iz-v[1],r=run94(Math.min(i,c.ix),Math.min(j,c.iz),!v[0]);if(!r)return;
 const l=roadLeg(i,j,d);if(!l)return;
 const s=cl(alongLeg(l,c)+cl(abs(c.s)*.62,4.55,8.64),0,SPAN);
 return lane94(l,s,travelLane,r)
}
function footOffset94(h,base,t){
 const r=h?run94(idx(t),street(base),0):run94(street(base),idx(t),1);
 return r&&abs(base-(h?r.z:r.x))<11.4?shift94(r,t-(h?r.x:r.z)):0
}
function footTrack94(a,t){return a.base+footOffset94(a.horizontal,a.base,t)}
function walkArcs94(path){
 const out=[];
 for(const q of path){
  const u=out.at(-1);if(u&&!q.cross){
   const horizontal=abs(u.z-q.z)<.15,vertical=abs(u.x-q.x)<.15;
   if((horizontal||vertical)&&dist(q,u)>33){
    const along=horizontal?'x':'z',side=horizontal?'z':'x',d=dist(q,u),base=u[side];
    for(let t=5;t<d-3;t+=5){const v=mix(u[along],q[along],t/d),off=footOffset94(horizontal,base,v);if(abs(off)>.1)out.push({[along]:v,[side]:base+off})}
   }
  }
  out.push(q)
 }
 return out
}
// Existing gaps between blocks become short, unmarked rear access lanes.
for(const [name,i,j,v] of [['Mercer Mews',-7,-6,0],['Printworks Alley',-7,-4,1],['Courtyard Lane',-6,-4,0],['Olive Lane',-6,4,0],['Banyan Mews',-5,-2,1],['Fig Tree Lane',-4,1,0],['Exchange Alley',-4,4,1],['Service Row',-3,-6,1],['Salt Alley',-2,3,1],['Dock Lane',-1,2,1]])courts94.set(i*32+j,{name,i,j,v,x:center(i),z:center(j)});
function serviceWay94(c){
 const a=courts94.get(idx(c.x)*32+idx(c.z));if(!a)return null;
 return abs(a.v?c.x-a.x:c.z-a.z)<3.4&&abs(a.v?c.z-a.z:c.x-a.x)<SPAN/2-7?a:null
}