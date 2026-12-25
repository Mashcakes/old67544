// Power units by model, after the cars these clone names stand in for.
// [layout, idle rpm, redline rpm, flags]  d diesel · t turbo · h hybrid, belt drive
// Layout sets the firing order heard at the tailpipe (see orders470).
const plants469={
 0:['I4',700,6600],1:['I4',720,6700],2:['I4',720,6500,'t'],3:['V6',680,6400],4:['V8',620,5800],5:['V8',600,5700],
 6:['H4',700,6200],7:['V6',680,6400],8:['V6',700,6500],9:['I4',700,6200],10:['V6',800,7100,'t'],11:['V8',680,4000,'d'],
 12:['I4',760,4300,'dt'],13:['F6',880,8400],14:['I6',660,7000,'t'],16:['V8',720,6200],17:['V8',680,3800,'d'],
 18:['I6',700,2500,'dt'],19:['I4',850,7500],20:['P2',1300,10200],21:['V2',1000,6000],29:['V8',600,5700],
 30:['V8',720,7400],31:['V6',680,6400],32:['I4',950,5200,'h'],33:['I4',750,6500,'t'],34:['V8',620,6200],
 35:['V8',800,7200],37:['I4',720,6200],38:['I4',760,6600,'t'],39:['V8',760,6500],40:['V8',640,5400],
 41:['V8',620,5000],42:['V6',680,6800],44:['I4',850,7000,'t'],45:['F6',820,7500,'t'],46:['V8',620,6000],
 47:['H4',720,6300,'t'],48:['I6',700,6800],49:['V6',680,6600]
};
const cylinders469={I4:4,H4:4,V6:6,I6:6,F6:6,V8:8,P2:2,V2:2};
const plantCache469=new Map();
function plant469(c){
 let s=plantCache469.get(c.type);if(s)return s;
 const row=plants469[c.type]||['I4',720,6400],flags=row[3]||'',cycle=motorCycle(c);
 s={layout:row[0],cyl:cylinders469[row[0]],idle:row[1]/60,red:row[2]/60,diesel:flags.includes('d'),turbo:flags.includes('t'),hybrid:flags.includes('h'),
  ev:electric(c),manual:footPowered(c),cycle,
  // Converter stall, or the clutch take-up on a motorcycle.
  stall:(cycle?3000:flags.includes('d')?1700:row[0]==='V8'?2000:2200)/60};
 plantCache469.set(c.type,s);return s
}
// The same six ratios and final drives the sound model has always used.
const ratios469=[0,13.68,9.27,6.82,5.28,4.08,3.21];
const final469=c=>motorCycle(c)?1.68:trail44(c)||CAR[c.type].h>1.9?.917:sport44(c)?1.16:1;
const radius469=c=>isOpenRide(c)?c.type===25?.14:motorCycle(c)?.304:.336:layout434(c).r;
const coupled469=(c,g,v)=>v/(TAU*radius469(c))*ratios469[g]*final469(c);
// Shift points move with the pedal like an automatic: early and quiet on a
// light foot, held towards the redline with the pedal down, kickdown when it
// is pressed at low revs. Both thresholds scale with the engine's own range.
const up469=(s,load)=>(23+54*load**1.3)*s.red/93;
const down469=(s,load)=>(14+41*load*load)*s.red/93;
function shift469(c,d,dt,pedal){
 const s=plant469(c);
 if(s.ev||s.manual||s.hybrid)return 1;
 const v=abs(c.s);let g=cl(d.gearNum||1,1,6);
 d.load469=mix(d.load469||0,cl(pedal,0,1),1-Math.exp(-dt/.22));
 d.dwell469=Math.max(0,(d.dwell469||0)-dt);
 if(v<1.2)return 1;
 if(d.dwell469>0)return g;
 const load=d.load469,r=coupled469(c,g,v),up=up469(s,load);
 if(g<6&&r>=up){d.dwell469=.42;return g+1}
 if(g>1&&r<down469(s,load)&&coupled469(c,g-1,v)<Math.min(s.red*.9,up*.8)){d.dwell469=.2;return g-1}
 return g
}
// A car with no driver record (a cab ride, a tow) takes the gear a light foot would hold.
function gearFor469(c,v,load=.2){
 const s=plant469(c),up=up469(s,load);
 for(let g=1;g<6;g++)if(coupled469(c,g,v)<up)return g;
 return 6
}
// Crankshaft speed in turns per second. One source for the dial and the sound.
function revs469(c,d,load=0){
 const s=plant469(c),v=abs(c.s);
 if(s.ev||s.manual)return 0;
 if(d&&(d.off||d.gear==='neutral'||d.gear==='park'))return s.idle;
 if(s.hybrid)return cl(s.idle+(s.red*.82-s.idle)*Math.max(load**.85,cl(v/CAR[c.type].max,0,1)*.3),s.idle,s.red);
 const reverse=c.s<-.12||d?.gear==='reverse',g=reverse?1:cl(d?.gearNum||gearFor469(c,v,load),1,6);
 const turn=coupled469(c,g,v);
 return cl(Math.max(s.idle,turn,s.idle+load*(s.stall-s.idle)*cl(1.15-turn/s.stall,0,1)),s.idle*.75,s.red)
}
function tach469(c){
 const s=plant469(c),d=driving?.id===c.id?driving:null,pedal=pedals439.get(c);
 const open=pedal&&worldTime-pedal.t<.2?pedal.open:0;
 return cl(revs469(c,d,open)/s.red,0,1)
}
