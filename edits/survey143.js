// Old radial rights of way. A station is a distance along the chord from
// the west junction; lateral measurements are positive toward the right.
const pikes143=new Map(),meet143=new Map(),span143=SPAN*Math.SQRT2,unit143=Math.SQRT1_2;
const oldRoutes143=[
 ['Founders Pike',-8,-8,1,25,[.8,-.6,-3.85,2.4,1.27,-2.83,4.68,-1.46]],
 ['Quarry Road',1,-8,1,25,[-1.84,1.74,0,-3.32,4.02,.45,-4.68]],
 ['Monarch Way',-8,-1,-1,20,[3.57,3.22,-2.88,-4.35]],
 ['Bluff Drive',3,4,-1,25,[0,.86,-4.58,4.14]],
 ['Harbor Cut',-8,4,1,20,[4.05,-1.67,-2.41,4.63]],
 ['Tamarind Rd',5,-1,-1,20,[-4.05,2.87]],
 ['Vista Lane',0,-1,-1,20,[3.45,-4.21]]
];
for(const [name,X,Z,s,mph,bows] of oldRoutes143)for(let n=0;n<bows.length;n++){
 const i=X+n,j=Z+s*n,x=center(i),z=center(j),k=j+(s<0?1:0),a=PI*(s>0?.75:.25);
 const v={x,z,i,j,a,s,name,n,bow:bows[n],mph,limit:1.609344*mph,edges:[],urban:zoneCode(i,j)!=='R'};
 pikes143.set(i*32+j,v);
 for(const side of [1,-1]){
  const back=Number(side<0),ii=i+back,jj=k+back*s,dir=(s>0?1.5:.5)+2*back;
  const e={cut143:v,side,x:road(ii),z:road(jj),i:ii,j:jj,I:ii+side,J:jj+side*s,dx:side*unit143,dz:s*side*unit143,d:dir,a:dir*PI/2,key:ii+':'+jj+':'+dir};
  v.edges.push(e);const key=ii*64+jj,edges=meet143.get(key)||[];edges.push(e);meet143.set(key,edges)
 }
}
function bow143(v,t){
 if(t<=17||t>=span143-17)return 0;
 const u=(t-17)/(span143-34),s=sin(PI*u);
 return v.bow*s*s*(1+.32*sin(TAU*u+v.n))
}
function point143(v,u,w=0){
 const t=u-span143*.5,b=w+bow143(v,u);
 return {x:v.x+(t-v.s*b)*unit143,z:v.z+(t*v.s+b)*unit143}
}
function travel143(e,u,w=1.81){
 const v=e.cut143,t=e.side>0?u:span143-u,q=point143(v,t,e.side*w);
 q.a=e.a+Math.atan(bow143(v,t+.5)-bow143(v,t-.5));q.cap=v.limit/3.6;return q
}
function onPike143(q,reach=4.3){
 if(!q||q.deck88||q.lot)return null;
 const v=pikes143.get(idx(q.x)*32+idx(q.z));if(!v)return null;
 const dx=q.x-v.x,dz=q.z-v.z,t=span143*.5+unit143*(dx+v.s*dz);
 if(t<8.6||t>span143-8.6)return null;
 const off=(dz-v.s*dx)*unit143-bow143(v,t);
 return abs(off)<reach?{v,t,off}:null
}
function frame143(c){
 const r=onPike143(c,5.22);if(!r)return null;
 const e=r.v.edges[cos(c.a-r.v.a)>0?0:1];
 return {d:e.side===1?1:3,a:e.a+Math.atan(bow143(r.v,r.t+.5)-bow143(r.v,r.t-.5)),offset:e.side*r.off,along:Math.min(r.t,span143-r.t),cut143:e}
}
function front143(l,face,w,d){
 const r=pikes143.get(l.i*32+l.j),sign=-face*r.s,outer=(l.bounds.x-r.x)*sign>0;
 // Two independent front doors in each wedge. The narrower end of the
 // remnant parcel gets a shallow shop or house and a deeper front yard.
 const t=mod(l.seq*5+r.n,7),x=r.x+sign*(outer?24.25+.46*t:.64+.35*t);
 w=Math.min(w,outer?21.9-t*.36:16.72-t*.36);d=Math.min(d,outer?21.2-t*.65:14.69+t*.26);
 const z=r.z+face*(outer?18.3+.9*t:37.1+.32*t-d*.5);
 l.bounds={x,z,w,d};l.entry={x,z:z+face*(d*.5+1.68)};Object.assign(l,l.entry);l.cross143=r.name;
 return l.bounds
}
function moveTree143(x,z){
 const a=onPike143({x,z},7.2);if(!a)return null;
 const side=a.off<0?-1:1;
 return point143(a.v,cl(a.t,40,span143-40),side*8.63)
}
const carCuts143=new WeakMap();
function takeCut143(c){
 const last=carCuts143.get(c),exits=meet143.get(c.ix*64+c.iz);
 if(last)carCuts143.delete(c);
 if(!exits||c.deck88||circle89(c.ix,c.iz)||c.booking||c.hire71||c.serviceRide||c.pilot||c.pursuit)return false;
 const angle=last?.a??(c.d*PI/2);
 const e=exits.find(v=>!circle89(v.I,v.J)&&abs(ad(angle,v.a))<1.1&&!junctions88.has(v.I*64+v.J));
 if(e&&Math.random()<(last?.79:.41)){
  const d0=Math.floor(e.d),d1=Math.ceil(e.d)%4;
  const d=roadLeg(e.I,e.J,d0)?d0:roadLeg(e.I,e.J,d1)?d1:-1;if(d===-1)return false;
  const turn=ad(angle,e.a);if(abs(turn)>.1)setTurn(c,Math.sign(turn));
  c.d=d;c.ix=e.I;c.iz=e.J;c.taking88=null;c.turnTo=travel143(e,10.9);carCuts143.set(c,e);return true
 }
 if(last){
  const l=roadLeg(c.ix,c.iz,c.d);if(!l)return false;
  setTurn(c,Math.sign(ad(last.a,l.a)));c.turnTo=lanePoint(l,11);c.ix=l.I;c.iz=l.J;return true
 }
 return false
}
function resumeCuts143(){
 for(const c of G.cars)if(c.ai&&!c.removed){
  const r=onPike143(c,5.69);if(!r)continue;
  const e=r.v.edges.find(a=>a.I===c.ix&&a.J===c.iz&&cos(c.a-a.a)>.71);
  if(e)carCuts143.set(c,e)
 }
 const pin=G.pin,l=L[pin?.id];if(l?.cross143)Object.assign(pin,coords(l.entry))
}
