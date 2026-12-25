// Kerbside as an app screen: a live map of the request. The car, the valet
// on foot and the route still to drive are drawn where they are in the city
// and move while the screen is open. After the handover the valet is still a
// person: they walk back to the Kerbside desk at Coastline Motors by the
// pavements and crossings, however far that is, and can be followed on the
// map or in the street until they go in.
function scene503(){
 const v=valet483,gone=leaving483.find(w=>w.city===G)||null,pts=[{...outside(),k:'you'}];
 let route=[];
 if(v){
  const c=v.c,at=c.stored?entry214(homeLot()):c;pts.push({x:at.x,z:at.z,k:'car'});
  if(['fix','load','curb','hand'].includes(v.stage))pts.push({x:v.x.x,z:v.x.z,k:'valet'});
  if(v.g?.points){route=[{x:c.x,z:c.z},...v.g.points.filter(q=>(q.s??Infinity)>v.g.at+1).filter((q,i)=>i%2===0).map(q=>({x:q.x,z:q.z}))];if(route.length)pts.push({...route.at(-1),k:'kerb'})}
 }else if(gone){pts.push({x:gone.x.x,z:gone.x.z,k:'valet'});pts.push({x:gone.to.x,z:gone.to.z,k:'desk'})}
 return {v,gone,pts,route}
}
function map503(){
 const {pts,route}=scene503(),all=[...pts,...route];
 let x0=Math.min(...all.map(q=>q.x)),x1=Math.max(...all.map(q=>q.x)),z0=Math.min(...all.map(q=>q.z)),z1=Math.max(...all.map(q=>q.z));
 const pad=Math.max(45,(x1-x0)*.12,(z1-z0)*.12);x0-=pad;x1+=pad;z0-=pad;z1+=pad;
 // Keep the map's proportions: 16 by 10.
 const w=x1-x0,h=z1-z0;if(w/h<1.6){const d=(h*1.6-w)/2;x0-=d;x1+=d}else{const d=(w/1.6-h)/2;z0-=d;z1+=d}
 const X=x=>((x-x0)/(x1-x0)*320).toFixed(1),Z=z=>((z-z0)/(z1-z0)*200).toFixed(1);
 let s=`<rect width="320" height="200" fill="#1b2430"/>`;
 for(let i=EDGE;i<=9;i++){const r=road(i);if(r>x0&&r<x1)s+=`<path d="M${X(r)} 0V200" stroke="#3a4a5e" stroke-width="5"/>`;if(r>z0&&r<z1)s+=`<path d="M0 ${Z(r)}H320" stroke="#3a4a5e" stroke-width="5"/>`}
 if(route.length>1)s+=`<path d="M${route.map(q=>X(q.x)+' '+Z(q.z)).join('L')}" fill="none" stroke="#35c08a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
 for(const q of pts){
  const x=X(q.x),z=Z(q.z);
  s+=q.k==='you'?`<circle cx="${x}" cy="${z}" r="7" fill="#4aa3ff" stroke="#fff" stroke-width="2"/>`:q.k==='car'?`<rect x="${x-8}" y="${z-5}" width="16" height="10" rx="3" fill="#ffffff"/><rect x="${x-5}" y="${z-3}" width="10" height="6" rx="1.5" fill="#1b2430"/>`:q.k==='valet'?`<circle cx="${x}" cy="${z}" r="5.5" fill="#35c08a" stroke="#0e1620" stroke-width="2"/>`:q.k==='kerb'?`<circle cx="${x}" cy="${z}" r="4" fill="none" stroke="#35c08a" stroke-width="2"/>`:`<path d="M${x-6} ${+z+5}h12v-8l-6-5-6 5Z" fill="#f2c14e"/>`
 }
 return s
}
function status503(){
 const {v,gone}=scene503();
 if(v){const c=v.c,d=Math.round(dist(c.stored?entry214(homeLot()):c,outside()));return [stages483[v.stage],usDistance44(d)+' from you'+(v.stage==='drive'&&v.g?' · about '+Math.max(1,Math.round((v.g.length-v.g.at)/8/60*1.2))+' min':'')]}
 if(gone)return ['Delivered',gone.x.f.name+' is walking back to the Kerbside desk · '+usDistance44(Math.round(dist(gone.x,gone.to)))+' to go'];
 return ['No request in progress','Order a valet from a vehicle in My vehicles']
}
let seen503=0;
function tick503(){
 if(current()?.id!=='kerbside490'||worldTime-seen503<.3&&worldTime>=seen503)return;seen503=worldTime;
 const m=$('map503'),t=$('line503');if(!m)return;
 const stage=valet483?.stage||(leaving483.length?'gone':'none');
 if(m.dataset.stage!==stage)return redraw(true);
 m.innerHTML=map503();const [head,sub]=status503();if(t){t.firstElementChild.textContent=head;t.lastElementChild.textContent=sub}
}
