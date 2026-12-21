function patient201(v){
 const {q,c}=v;if(q.phase===3)return c;
 const store=localPoint(c,1.86,-1.24),u=q.phase===2?easeBody(q.age/5.6):q.phase===4?easeBody(q.age/4.45):0;
 const from=q.phase===4?store:q,to=q.phase===4?L.clinic.entry:store;
 return {x:mix(from.x,to.x,u),z:mix(from.z,to.z,u),a:angle(from,to)}
}
function rescueCamera201(v){
 const {q,c}=v,pt=patient201(v),drive=q.phase===3,up=drive?carLevel88(c)||lift126(c.x,c.z):walkHeight126(pt.x,pt.z);
 const high=camMode===2,angle=high?1.22:drive?.337:.425,base=drive?10.36:6.63;
 const yaw=camHold>0||freeLook?camYaw:drive?camYaw+(v.side?-.79:.12):pt.a+(v.side?.96:-1.03);
 const target={x:pt.x,z:pt.z,y:up+(drive?1.41:q.phase<2?.52:.88)};
 const lens=cl((high?19.12:base)*camZoom,4.69,26);
 if(high)return camera(target,yaw,angle,lens,1.78);
 if(drive&&camMode===1)return camera({...target,y:up+2.64},c.a,.15,.12,1.52);
 const pitch=camHold>0||freeLook?cl(camPitch,.14,.87):angle;
 let best=yaw,span=0;
 for(const delta of [0,.71,-.71,1.45,-1.45,PI]){
  let k=chaseClear87(target,yaw+delta,pitch,lens,drive?c:null);
  if(k>span){span=k;best=yaw+delta}if(span>=lens-.24)break
 }
 camera(target,best,pitch,Math.max(2.17,span),1.79)
}
function rescueMesh201(){
 for(const v of runs201.values()){
  const {q,c,a}=v;if(q.phase===3||a!==p&&dist(p,q)>86&&dist(p,c)>80)continue;
  const t=q.age,b=patient201(v),h=walkHeight126(b.x,b.z),f=a.f||a.driver||v.r.face||extra136(6);
  const raised=q.phase===1?easeBody((t-3.47)/1.94):q.phase>1?1:0;
  tr(b.x,b.z,b.a,h);
  if(raised>.025){
   const y=.57*raised;
   box(0,y,0,.69,.134,2.03,'#72a6b2');
   for(const side of [-1,1]){
    box(.337*side,y-.035,0,.051,.08,2.09,'#ebb349');
    for(const s of [-1,1]){cylinder(side*.264,0,s*.773,.024,y,'#afb6ba',6);oval(side*.264,.086,s*.773,.039,.081,.086,'#33313a',6)}
   }
  }
  const pose={tilt:-PI/2,roll:0,bend:0,drop:0,eyesShut:q.phase<1,u:.5,t,sit:1,action:'rest',ease:1};
  humanoid(f,b.x,b.z,b.a+PI,t*2.11,0,h+.244-.86*f.height+.702*raised,1,'rest',false,pose);
  if(q.phase===0)continue;
  for(let i=0;i<2;i++){
   const side=i?-1:1,x=extra136(20+i),uniform={...x,shades:false,look:16,pal:{...x.pal,shirt:'#21798b',pants:'#173950'}};
   const stand=localPoint(b,.797*side,i?.48:-.27),start=localPoint(c,1.848,i?1.27:-1.84),approach=q.phase===1?easeBody(t/3.38):1;
   const pos={x:mix(start.x,stand.x,approach),z:mix(start.z,stand.z,approach)};
   const heading=approach<.96?angle(pos,stand):angle(pos,b),walk=q.phase>1?.62:Math.sin(approach*PI)*.85;
   humanoid(uniform,pos.x,pos.z,heading,t*8+i,walk,walkHeight126(pos.x,pos.z),1,approach<.95?'':'reach',false,{bend:0,drop:0,roll:0,tilt:approach<.95?0:.51-.39*raised,u:.5,t,action:'reach',ease:1})
  }
 }
 tr()
}
function status201(v){
 const {q,c,trip,inbound,wait}=v;
 const subtitle=q.phase===1?q.age<3.35?'Crew approaching':'Checking vital signs':q.phase===2?'Boarding ambulance':q.phase===4?'Transferring to triage':wait>.8?'Waiting for a clear lane':usDistance44(Math.round((q.phase?trip:inbound).length-q.at))+' remaining';
 return stages201[q.phase]+' · '+subtitle
}
function goal201(v){
 const {q,c}=v;return {...coords(q.phase<1?c:q.phase<3?v.stop.here:L.clinic.entry),n:'Mercy EMS',label:stages201[q.phase],col:'#6ed7cb'}
}
function prompt201(v){return [['e','EMS details',()=>show('facility')],['r','Change view',()=>{v.side=!v.side;camHold=0;shot95=null}]]}
function dispatchView201(v){
 const {q,trip,inbound}=v,g=q.phase===0?inbound:trip;
 const b=civicHero('care','Mercy EMS',stages201[q.phase],district(q.x,q.z)+' → Mercy General','clinic')+bar('Transfer',Math.min(100,20*(q.phase+(q.phase===3||!q.phase?q.at/g.length:q.age/6.1))),'var(--green)')+`<div class="box">${stages201.map((n,i)=>timeFact(n,q.phase>i?'Complete':q.phase===i?'Now':'Upcoming')).join('')}</div><p>Care and billing begin at hospital handoff. Transport is $72 before coverage. Your check-in is excused today.</p>`;
 return panel('Emergency transfer',clock(G.h)+' · '+usDistance44(Math.round(trip.length))+' by road',b,btn('Save / Load',()=>show('saves',{load:false}),'',false,'save')+btn('Follow crew',closeAll,'primary'),'narrow','care')
}