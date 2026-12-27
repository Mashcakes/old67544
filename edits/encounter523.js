// Short-range speech only. Nothing here broadcasts a pending statement,
// a location fix, a dispatch decision or a clock to the resident.
let voice523=null;
const notices523=new WeakMap();
function ambient523(s,priority,family,now){
 if(!playing||!p||ui.length||priority||family||/\$|[−+]\d|receipt|saved|order #|payment|purchased|refund|ticket|delivered|collected|due |\bpaid\b|\bPIN\b|press |tap |\bcall\b/i.test(s))return null;
 let recent=notices523.get(p);
 if(!recent){recent=new Map();notices523.set(p,recent)}
 return recent.has(s)&&now-recent.get(s)<9500?true:recent
}
const lines523={
 stop:['Police','Stop. Let me see your hands.'],
 lower:['Police','Lower your hands. Step back.'],
 put:['Police','Put that down. Keep your hands visible.'],
 wait:['Officer','Stay right there, please.'],
 check:['Officer','Hold on. I’m checking the report.'],
 out:['Officer','Please step out of the vehicle.'],
 arrest:['Officer','You’re under arrest. Hands behind your back.'],
 down:['Officer','Stay down. Show me your hands.'],
 clear:['Officer','You’re free to go.']
};
const heard523=()=>voice523?.owner===p&&voice523.city===G&&voice523.lot===p.lot&&worldTime<=voice523.until&&worldTime>=voice523.at?voice523.code:'';
function say523(code,duration=.16){
 const active=heard523();
 // One speaker at a time. A second officer cannot talk over an identity
 // check, nor trigger another alert each time the lead officer turns.
 if(active&&active!=='clear'&&linesRank523[active]>linesRank523[code])return;
 if(active!==code){voice523={owner:p,city:G,lot:p.lot,code,at:worldTime};hudTimer=0}
 voice523.until=worldTime+duration
}
const linesRank523={stop:1,wait:1,lower:2,put:2,check:3,out:4,arrest:5,down:6,clear:7};
function caption523(){
 const code=heard523();if(!code)return '';
 const [title,line]=lines523[code];
 return `<span class="spoken523 ${code}" role="status" aria-atomic="true"><i aria-hidden="true">${ic('shield',18)}</i><span><small>${title}</small><b>${esc(line)}</b></span></span>`
}
function hands523(){
 if(!G.heat||exchange||abs(car()?.s||0)>.4||held339())return;
 if(p.armed)toggleHolster();
 p.armed=false;strike515=null;G.surrender=true;walkTarget=null;runAnim=0;
 resetKeys();cruiseOff();forgetHello();hudTimer=0;saveTimer=38;
 if(G.officerOrdered&&!car())say523('wait')
}
function undo523(){
 if(!G.surrender||held339()||caught>0)return;
 G.surrender=false;delete G.wait384;voice523=null;hudTimer=0;saveTimer=38;
 updateSearch()
}
function actions523(){
 if(!G?.heat||!p||exchange||playerStop()||dialogue||live134()||live128()||liveMatch()||inFacility())return null;
 if(held339())return [];
 const line=heard523();
 if(line==='out'&&car()&&abs(car().s)<.45)return [['f','Step out',()=>leaveCar(true)]];
 if(G.surrender)return caught>0||line==='check'||line==='arrest'?[]:[['e','Cancel surrender',undo523]];
 if(car()||!G.officerOrdered||!line||G.accident||p.q.length||swimming()||jump>0)return null;
 if(line==='arrest')return [];
 return [['e',p.armed?'Lower hands & comply':'Comply',hands523],...(p.armed?[['h','Holster',()=>toggleHolster()]]:[])]
}
function pad523(){
 const a=actions523();if(!a)return null;
 return [...a.map(([k,n])=>[k,k==='e'?(G.surrender?'Cancel':'Comply'):k==='f'?'Exit':n]),['c','Cam'],['escape','Pause']]
}
// One officer's own continuous observation. A jog animation is also used
// when walking. Measure actual travel after an order, not keys or intent.
function contact523(o,d,dt){
 if(held339()){
  const held=tackle339(o,d);if(held){G.officerOrdered=true;say523('down')}return held||1
 }
 if(o.fall339>worldTime){o.motion=0;return 1}
 if(d>13||!G.local.trail||G.surrender&&!aware(o,p,p.lot,14)){
  o.warn523=null;return 0
 }
 let s=o.warn523;const t=G.local.trail;
 if(!s||s.id!==t.id||s.lot!==p.lot||worldTime-s.last>dt+.04){
  s=o.warn523={id:t.id,lot:p.lot,last:worldTime,x:p.x,z:p.z,elapsed:0,away:0,travel:0,held:0};
  const e=G.local.log.find(v=>v.id===t.id);
  s.risk=!!(e?.reported&&!e.citation&&e.level>=2&&(e.fled338||e.victimKey||e.level>=4))
 }
 const dx=p.x-s.x,dz=p.z-s.z,walk=Math.hypot(dx,dz),speed=walk/dt;
 const forward=((p.x-o.x)*dx+(p.z-o.z)*dz)/Math.max(.001,d*walk);
 s.x=p.x;s.z=p.z;s.last=worldTime;s.elapsed+=dt;
 G.officerOrdered=true;
 const raised=p.armed&&!G.surrender&&d<8;
 say523(G.surrender?'wait':raised?(armedWeapon()==='fists'?'lower':'put'):'stop');
 if(d<3.65&&raised){
  s.held+=dt;
  if(s.held<(armedWeapon()==='fists'?.86:1.62)||strike515&&!strike515.done){
   o.motion=0;o.a=angle(o,p);return 1
  }
 }
 // Continued flight after a clear order, a supported identity and a
 // serious reported incident are all required. A bulletin level alone,
 // a passenger's clothing, a hidden inventory item or turning isn't enough.
 if(!G.surrender&&speed>2.9&&speed<12&&forward>.15){s.away+=dt;s.travel+=walk}
 else{s.away=s.travel=0}
 if(!G.surrender&&s.risk&&t.person===p.id&&s.elapsed>=.8&&s.away>=.48&&s.travel>=1.85&&d<=2.45){
  if(!clear520(o,p,[...people(),...walkers,...G.officers].filter(a=>a!==o&&a!==p&&!a.ride&&!a.gone&&sceneLot(a)===p.lot),.55))return 0;
  return tackle339(o,d)
 }
 return 0
}
