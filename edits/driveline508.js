// Forward gear × axle, not a list of road speeds. Selected US model/trim
// references and the limits of the approximations are in release-39.md.
const box508=(drive,...gears)=>[0,...gears.map(x=>x*drive)];
const truck508=[4.696,2.985,2.146,1.769,1.52,1.275,1,.854,.689,.636];
const eight508=[4.71,3.14,2.11,1.67,1.28,1,.84,.67];
const camara508=box508(3.63,3.30,1.90,1.42,1,.71,.61);
const reductions508={
 0:camara508,2:[0,14.05,8.32,5.28,3.66,2.87,2.37],
 3:box508(3.25,4.71,2.84,1.91,1.38,1,.81,.70,.58,.48),
 4:box508(3.55,...truck508),5:box508(3.23,...truck508),
 7:box508(3.45,5.13,2.63,1.53,1,.81,.72),
 8:box508(3.16,4.48,2.87,1.84,1.41,1,.74),9:camara508,
 10:box508(3.70,4.056,2.301,1.595,1.248,1.001,.796),
 11:box508(3.73,3.97,2.32,1.52,1.15,.86,.67),
 12:box508(3.923,5.35,3.24,2.25,1.64,1.21,1,.86,.72,.60),
 13:box508(3.62,3.91,2.29,1.65,1.30,1.08,.88,.62),
 14:box508(3.08,5.25,3.36,2.17,1.72,1.32,1,.82,.64),
 16:box508(2.62,...eight508),17:box508(4.10,3.10,1.81,1.41,1,.71,.61),
 18:box508(4.58,3.49,1.86,1.41,1,.75,.65),
 19:box508(3.45,3.54,2.06,1.40,1,.71,.58),
 20:box508(1.925*2.688,2.846,2.125,1.632,1.30,1.091,.964),
 21:[0,10.41,7.44,5.53,4.58,3.93],
 29:box508(3.23,...truck508),30:box508(3.15,...truck508),
 31:box508(3.45,...eight508),33:box508(3.075,5.25,3.03,1.95,1.46,1.22,1,.81,.67),
 34:box508(2.85,...truck508),35:box508(4.89,2.91,1.76,1.22,.88,.65,.51,.40,.33),
 37:box508(3.94,2.81,1.55,1,.71),38:box508(4.4,3.23,2.11,1.46,1.11,.85),
 39:box508(3.25,2.46,1.46,1),40:box508(3.55,2.4,1.47,1,.67),
 41:box508(3.08,2.74,1.57,1,.67),44:box508(3.84,3.62,2.12,1.53,1.12,.91,.73),
 45:box508(3.39,4.89,3.17,2.15,1.56,1.18,.94,.76,.61),
 46:box508(3.08,2.84,1.55,1,.70),47:box508(3.27,3.54,2.26,1.47,1,.83),48:box508(3.73,2.48,1.48,1,.73)
};
const belt508=c=>c.type===1||c.type===6||c.type===49;
const stick508=c=>motorCycle(c)||c.type===7||c.type===38||c.type===44;
const twin508=c=>c.type===2||c.type===10||c.type===13||c.type===35||c.type===45;
const reverse508={0:4.15*3.63,3:3.81*3.25,4:4.87*3.55,9:4.15*3.63,10:3.38*3.70,14:3.71*3.08,16:3.29*2.62,44:3.76*3.84};
const top508=c=>reductions508[c.type]?.length-1||1;
// Loaded rolling radii. The coarse wheel mesh is not necessarily the
// correct calibration for a pickup or for a performance car on 20s.
const wheels508={2:.312,3:.36,4:.389,5:.392,7:.387,8:.345,10:.346,11:.375,12:.366,14:.354,16:.356,18:.481,19:.298,20:.303,21:.307,29:.39,30:.34,31:.376,34:.335,35:.345,38:.286,44:.326,45:.35,49:.36};
const radius469=c=>wheels508[c.type]||(isOpenRide(c)?c.type===25?.14:.336:layout434(c).r);
const coupled469=(c,g,v)=>v/(TAU*radius469(c))*(reductions508[c.type]?.[g]||1);
// The taller gear must be able to pull right after engagement. This is
// especially important on a widely spaced first-to-second change.
const rpm508={0:2240,2:2300,3:2340,4:2660,5:2420,7:2500,8:2340,9:2240,10:2390,11:1810,12:2160,13:2560,14:2580,16:2150,17:1860,18:1580,19:2350,20:3830,21:2660,29:2420,30:2720,31:2630,33:2310,34:2510,35:2390,37:2110,38:3020,39:2100,40:2030,41:1920,44:2500,45:2750,46:2010,47:2290,48:2250};
function range508(c,load,corner){
 const s=plant469(c),f=feel502(c),bias=f.hold?.65*f.hold*f.hold:(f.ease-1)*.24;
 const rolling=(rpm508[c.type]||2220)/60*(1+bias+.135*corner);
 const power=cl(load,0,1)**3.3;
 return mix(rolling,s.red*.931,power)
}
function mayShift508(c,g,v,up){
 const s=plant469(c);
 // Settle into overdrive on an unloaded cruise. Keep the normal kickdown
 // margin and the full-load shift; a tall top gear isn't a town gear.
 const economy=g>=4&&g===top508(c)-1&&up<s.red*.45?.95:1;
 return coupled469(c,g,v)>=up*economy&&coupled469(c,g+1,v)>=s.idle*(stick508(c)?1.46:1.25)
}
function gearFor469(c,v,load=.2){
 const top=top508(c);if(top===1)return 1;
 const up=range508(c,load,0);
 for(let g=1;g<top;g++)if(!mayShift508(c,g,v,up))return g;
 return top
}
// One gearbox and one human shift model. The only inputs are the actual
// pedal, vehicle state and the manufacturer's program. Lifting for a turn
// cannot trigger several upshifts just because the throttle went quiet.
function shift469(c,d,dt,pedal){
 const top=top508(c);if(top===1)return 1;
 const s=plant469(c),v=abs(c.s),g=cl(d.gearNum||1,1,top);
 if(v<.95||d.gear==='reverse'||c.s<-.12){d.dwell469=d.load469=d.turn508=0;return 1}
 const bend=cl((abs(c.steer||0)*v*v/Math.max(1.3,CAR[c.type].l*.59)-1.45)/3,0,1);
 d.turn508=Math.max(bend,(d.turn508||0)-dt*1.6);
 d.load469=mix(d.load469||0,cl(pedal,0,1),1-Math.exp(-dt/.21));
 d.dwell469=Math.max(0,(d.dwell469||0)-dt);
 const load=d.load469,r=coupled469(c,g,v),up=range508(c,load,d.turn508);
 if(d.dwell469>0&&r>s.idle*1.16&&r<s.red*.97)return g;
 const over=r>s.red*.96;
 if(g<top&&(over||pedal>.012&&(d.turn508<.28||r>up*1.2)&&mayShift508(c,g,v,up))){
  d.dwell469=stick508(c)?.56:twin508(c)?.33:.46;
  // A light-load multi-step upshift must clear the *same* boundary as a
  // pair of consecutive shifts. Never skip into an immediate kickdown.
  if(top>=8&&g+2<=top&&load<.43&&mayShift508(c,g+1,v,up*1.025))return g+2;
  return g+1
 }
 if(g>1){
  // Retain more wheel torque when slowing through the middle gears, so
  // reapplying light throttle after a bend doesn't cause a second shift.
  // Leave wider hysteresis around the closely spaced overdrives.
  const threshold=up*(g<=4?.946+.024*d.turn508:.9+.035*d.turn508);
  let next=g;
  while(next>1&&coupled469(c,next-1,v)<threshold){
   // Rolling turns: leave second engaged while it can still pull. A
   // heavy kickdown or almost coming to rest can still call for first.
   if(next===2&&load<.56&&coupled469(c,2,v)>s.idle*(stick508(c)?1.57:1.36))break;
   next--
  }
  if(next!==g){d.dwell469=.25;return motorCycle(c)?g-1:next}
 }
 return g
}
function engage508(c,d,next,fw,dt){
 const manual=stick508(c),v=abs(c.s),top=top508(c);
 if(d.gearNum!==next){
  d.gearNum=next;d.coast=top===1?0:manual?(motorCycle(c)?.15:.29):twin508(c)?.082:.145;
  d.shift508=d.coast
 }
 const phase=d.coast/Math.max(.001,d.shift508||0);
 d.coast=Math.max(0,d.coast-dt);
 if(top===1)return 1;
 // The character feathers a clutch on manual models, including with raw
 // input. No gear command or extra control binding is needed for an auto.
 const first=next===1&&fw>0?cl(v/(motorCycle(c)?5:3.5),0,1):1;
 const clutch=manual?Math.min(.68+.32*first,1-phase*.79):1;
 d.clutch508=clutch;
 const transfer=manual?clutch:1-phase*(twin508(c)?.12:.31);
 const ratios=reductions508[c.type];
 return transfer*(.74+.26*Math.sqrt(ratios[next]/ratios[1]))
}
// Preserve full rated output and the road-load opening. The accelerator
// curve changes the response *between* those endpoints, not the speed cap.
function mapPedal508(c,x){
 if(footPowered(c)||lightRide(c)||x<=0||x>=1)return x;
 const f=feel502(c),shape=cl((.2-f.T)*2.05,-.45,.3);
 return x+shape*x*(1-x)
}
function gliding508(c,v,load){
 if(c.charging508||(c.cell508??.64)<=.12)return false;
 return mode502(c)==='ev'?v<11&&load<.60:v<5.5&&load<.32
}
function recover508(c,v,old,dt){
 const load=pedals439.get(c)?.open||0,ev=gliding508(c,v,load);
 const delta=old-v>dt*13?0:Math.max(0,old*old-v*v);
 let soc=c.cell508??.64;
 if(ev)soc-=dt*(.00035+.00045*v+.012*load);
 else if(soc<.64&&c.hp>0&&c.fuel>0)soc+=dt*(.0016+load*.002);
 c.cell508=cl(soc+.00014*delta,0,1);
 // Avoid starting/stopping the engine every other tick at the reserve.
 if(c.cell508<=.12)c.charging508=true;
 else if(c.cell508>=.32)c.charging508=false
}
// Crankshaft turns per second, shared between the tachometer and audio.
function revs469(c,d,load=0){
 const s=plant469(c),v=abs(c.s);
 if(s.ev||s.manual||d?.off||c.hp===0||c.fuel===0||c.flooded)return 0;
 if(d&&(d.gear==='neutral'||d.gear==='park'))return s.hybrid&&gliding508(c,v,0)?0:s.idle;
 if(s.hybrid||belt508(c)){
  if(s.hybrid&&gliding508(c,v,load))return 0;
  const bias=feel502(c).hold,shaft=v/(TAU*radius469(c));
  const demand=s.idle+(s.red*.91-s.idle)*cl(load,0,1)**1.26;
  const target=Math.max(demand,shaft*(c.type===49?.36*5.68:2.12),s.idle+v*.68)+bias*cl(v/6,0,1)*17;
  // A belt has an actual short end. Allow converter slip on launch, not
  // an unbounded demand for revs. A power-split hybrid has no such belt.
  const ceiling=belt508(c)?Math.max(s.stall,shaft*(c.type===49?2.95*5.68:16.5)):s.red;
  return cl(target,s.idle,Math.min(ceiling,s.red*.96))
 }
 const reverse=c.s<-.12||d?.gear==='reverse',g=reverse?1:cl(d?.gearNum||gearFor469(c,v,load),1,top508(c));
 const turn=reverse&&reverse508[c.type]?v*reverse508[c.type]/(TAU*radius469(c)):coupled469(c,g,v);
 const launch=s.idle+load*(s.stall-s.idle)*cl(1.15-turn/s.stall,0,1);
 const free=stick508(c)?1-(d?.clutch508??1):0;
 return cl(Math.max(s.idle,turn,launch)+(s.stall-s.idle)*free*.34*load,s.idle,s.red)
}
