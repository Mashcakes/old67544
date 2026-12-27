// Overall reductions in forward order. The default is the existing 6-speed;
// regular sedan, pickup and GT get separate axle and transmission references.
// The vintage models retain their own period spreads (game approximations).
const ratios469=[0,13.68,8.2,5.6,4.1,3,2.45];
const box508=(drive,...gears)=>[0,...gears.map(x=>x*drive)];
const truck508=[4.696,2.985,2.146,1.769,1.52,1.275,1,.85,.69,.64];
const reductions508={
 0:box508(3.63,3.30,1.90,1.42,1,.71,.61),
 4:box508(3.55,...truck508),10:box508(3.70,4.056,2.301,1.595,1.248,1.001,.796),
 18:box508(4.58,3.49,1.86,1.41,1,.75,.65),30:box508(3.15,...truck508),
 37:box508(3.94,2.81,1.55,1,.71),38:box508(4.4,3.23,2.11,1.46,1.11,.85),
 39:box508(3.25,2.46,1.46,1),40:box508(3.55,2.4,1.47,1,.67),
 41:box508(3.08,2.74,1.57,1,.67),46:box508(3.08,2.84,1.55,1,.70),
 47:box508(3.27,3.54,2.26,1.47,1,.83),48:box508(3.73,2.48,1.48,1,.73)
};
const belt508=c=>c.type===1||c.type===6||c.type===49;
const top508=c=>{const s=plant469(c);return s.ev||s.manual||s.hybrid||belt508(c)?1:(reductions508[c.type]||ratios469).length-1};
const final469=c=>motorCycle(c)?1.68:trail44(c)||CAR[c.type].h>1.9?.917:sport44(c)?1.16:1;
const radius469=c=>isOpenRide(c)?c.type===25?.14:motorCycle(c)?.304:.336:layout434(c).r;
const coupled469=(c,g,v)=>v/(TAU*radius469(c))*(reductions508[c.type]?.[g]??ratios469[g]*final469(c));
// Load, engine speed and the redline govern both directions. Different shift
// thresholds on lift and pickup avoid hunting at the same speed on level roads.
const up469=(s,load)=>Math.max(s.idle*1.84,s.red*((s.diesel?.342:.265)+(s.diesel?.59:.67)*load**2.28));
const down469=(s,load)=>Math.max(s.idle*1.19,s.red*((s.diesel?.23:.198)+.436*load*load));
function shift469(c,d,dt,pedal){
 const top=top508(c);if(top===1)return 1;
 const s=plant469(c),v=abs(c.s),g=cl(d.gearNum||1,1,top),input=cl(pedal,0,1);
 d.load469=mix(d.load469||0,isOpenRide(c)?input:shift502(c,input),1-Math.exp(-dt/.22));
 d.dwell469=Math.max(0,(d.dwell469||0)-dt);
 if(v<1.2||d.gear==='reverse'||c.s<-.12){d.dwell469=0;return 1}
 const load=d.load469,r=coupled469(c,g,v),up=up469(s,load);
 if(d.dwell469>0&&r<s.red*.985)return g;
 if(g<top&&r>=up){
  d.dwell469=.45;
  // Only skip a ratio if the taller gear will pull above its downshift
  // threshold. Idle alone let the pickup skip, kick down and skip again.
  if(top===10&&g+2<=top&&load<.43&&coupled469(c,g+2,v)>Math.max(s.idle*1.65,down469(s,load)*1.12))return g+2;
  return g+1
 }
 if(g>1&&r<down469(s,load)&&coupled469(c,g-1,v)<Math.min(s.red*.9,up*.936)){d.dwell469=.22;return g-1}
 return g
}
function gearFor469(c,v,load=.2){
 const top=top508(c),s=plant469(c),up=up469(s,isOpenRide(c)?load:shift502(c,load));
 for(let g=1;g<top;g++)if(coupled469(c,g,v)<up)return g;
 return top
}