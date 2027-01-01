// Road limits are km/h; the engine reports m/s. Only the adjustment step
// is in the driver's preferred units. A speed ceiling isn't a throttle.
const top674=c=>Math.floor(CAR[c.type].max*.88*3.6);
const panic674=g=>g?.mode==='focus'&&g.kind==='gps'&&g.limit>72&&g.at<g.phase;
function paceLimit674(value,mode,kind,c){
 if(mode!=='focus'||kind!=='gps')return cl(value,8,56);
 if(value<=72)return cl(value,8,72);
 const max=top674(c);return max<108?72:cl(value,108,max)
}
function select674(){
 const c=car();return paceLimit674(Math.max(108,Math.round(abs(c.s)*3.6)),'focus','gps',c)
}
function adjust674(value,n){
 const k=speedUnit()==='mph'?1.609344:1;
 return cl((speedNumber(value)+n)*k,108,top674(car()))
}
// Smooth response to measured speed, including braking, waiting and rain.
// 100 mph is full-scale. The ceiling still comes from the selected vehicle.
const strain674=s=>cl(abs(s)*3.6/160.9344,0,1);
const level674=c=>Math.round(strain674(c.s)*100);
const load674=s=>.63+.85*strain674(s);
function bend674(cap,speed,limit){
 if(cap===30)return limit/3.6;
 const v=strain674(speed);
 if(cap===12.5)return cap+11.5*v;
 return cap<9?cap*(1+.38*v):cap
}
function readout674(c){
 const v=level674(c);
 return `<section class="pulse674"><div>${ic('speed',15)}<b>Now ${speedText(abs(c.s)*3.6)}</b><span>Panic ${v}%</span></div><div role="meter" aria-label="Panic level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}"><i style="width:${v}%"></i></div><small>Min ${speedText(108)}</small><small>Max ${speedText(top674(c))}</small></section>`
}
function delay674(g,event){
 const q=roadSample(g,event.start+3);if(q.deck88)return 0;
 let near=0,inBlock=0;
 for(const a of walkers){
  if(a.down||a.gone||a.ride||a.lot||abs(a.x-q.x)>110||abs(a.z-q.z)>110)continue;
  const d=dist(a,q);if(d>=110)continue;
  // New arrivals disperse into the street together. Once underway,
  // don't charge another full crossing for everyone on a sidewalk.
  const approach=a.path?.some(t=>t.cross&&dist(t,q)<30);
  const moving=a.motion!=null||a.path!=null||a.pause||a.arrivedAt<worldTime;
  const weight=!moving||approach?1:crossers.has(a)&&d<39?.65:.23;
  inBlock+=weight;if(d<39)near+=weight
 }
 // Wait and acceleration loss, in street seconds. No foot traffic: zero.
 return Math.min(4.3,Math.min(3.2,inBlock*.44)+near*.38)
}
