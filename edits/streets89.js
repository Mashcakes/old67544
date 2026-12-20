const circles89=[[-5,-5],[-6,-4],[-2,-2],[-1,1],[3,0],[5,1],[-6,6]];
const islands89=new Map(circles89.map(([i,j],id)=>[i*64+j,{x:road(i),z:road(j),id}]));
const circle89=(i,j)=>islands89.get(i*64+j),circleRuns89=new WeakMap();
function curve89(from,to,i,j,d,D){
 const arc=circle89(i,j),turn=mod(D-d+2,4)-2;
 if(turn>0)return guideCurve(from,to,4.66,false,.428);
 const t=d*PI/2+PI-1.082,end=(d+turn)*PI/2+1.082;
 const pt=a=>({x:arc.x+sin(a)*5.19,z:arc.z-cos(a)*5.19,a:a-PI/2,cap:4.79});
 const path=guideCurve(from,pt(t),4.83,false,.374),n=Math.ceil((t-end)*9);
 for(let k=1;k<=n;k++)path.push(pt(mix(t,end,k/n)));
 return [...path,...guideCurve(path.at(-1),to,5.01,false,.374)]
}
function circleYield89(c,i,j){
 const x=road(i),z=road(j);if(Math.hypot(x-c.x,z-c.z)<10.2)return false;
 for(const fleet of [G.cars,police])for(const b of fleet){
  if(b===c||b.removed||b.deck88||abs(x-b.x)>12||abs(z-b.z)>12)continue;
  if(Math.hypot(x-b.x,z-b.z)<9.82)return true
 }return false
}
const avenues89={x:{'-7':'Mission Blvd','-3':'Railway Ave',2:'Grand Blvd',6:'Coast Ave'},z:{'-5':'Orange Ave','-2':'Paseo Grande',2:'Liberty Ave',5:'Market Blvd'}};
function streetType89(i,j,vertical){
 if(frontage88.has(i+':'+j+':'+(vertical?2:1)))return 'front';
 if((vertical?avenues89.x[i]:avenues89.z[j]))return 'avenue';
 const k=zoneCode(i,j);
 return k==='R'?'local':k==='I'?'freight':k==='P'||k==='B'?'green':'cross'
}
function streetLimit89(c){
 const i=street(c.x),j=street(c.z),x=abs(c.x-road(i)),z=abs(c.z-road(j));
 if(x<14&&z<14&&circle89(i,j))return 24;
 if(Math.min(x,z)>8.76||Math.max(x,z)<9||c.x<road(EDGE)||c.z<road(EDGE)||c.x>road(9)||c.z>road(9))return 0;
 const vertical=x<z,I=vertical?i:idx(c.x),J=vertical?idx(c.z):j;
 if(I>8||J>8||I<EDGE||J<EDGE)return 0;
 const type=streetType89(I,J,vertical);
 return type==='front'?40:type==='avenue'?56:type==='local'?32:type==='green'?40:0
}
function roadLabel89(c){
 const i=street(c.x),j=street(c.z),v=abs(cos(c.a))>.7;
 if(circle89(i,j)&&dist(circle89(i,j),c)<42)return 'Traffic circle · yield';
 if(on74(c)||c.lot||roadTrip())return '';
 const at=junctions88.get(i*64+j)?.find(e=>{const s=at88(e,c.x,c.z);return abs(acrossLeg(e,c))<7.62&&cos(c.a-e.a)>.85&&s<=9&&s>-45});
 if(at&&!lightRide(c))return 'SR '+at.sr+' left · local right';
 if(rampCurb88(c))return 'Frontage road';
 return abs(v?c.x-road(i):c.z-road(j))<7.95?(v?avenues89.x[i]:avenues89.z[j]):''
}
function mapCircles89(ctx,s,big){
 ctx.save();ctx.lineCap='round';
 if(big&&s>.88){ctx.strokeStyle='#dad4bc4a';ctx.lineWidth=7;
  for(const [key,name] of Object.entries(avenues89))for(const id of Object.keys(name)){
   const vertical=key==='x',n=road(Number(id));ctx.beginPath();ctx.moveTo(vertical?n:road(EDGE),vertical?road(EDGE):n);ctx.lineTo(vertical?n:road(9),vertical?road(9):n);ctx.stroke()
  }
 }
 for(const q of islands89.values()){
  const r=Math.max(5.29,(big?5.52:3.42)/s);ctx.beginPath();ctx.arc(q.x,q.z,r,0,TAU);ctx.fillStyle='#3e7464';ctx.fill();ctx.strokeStyle='#d4d6ae';ctx.lineWidth=Math.max(1.74,2.29/s);ctx.stroke()
 }ctx.restore()
}