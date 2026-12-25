// Engine voices built from how each layout fires. One 720° cycle is the
// fundamental; every cylinder adds a pulse at its crank angle, so the order
// spectrum (the burble of a cross-plane V8, the lope of a 45° twin, the even
// hum of a straight six) comes out of the firing order instead of a fixed
// list of harmonics. Level follows revs and load over roughly 18 dB: an idle
// is quiet and low, and only an open throttle at speed is loud.
// [crank angle, weight] per pulse. Weights and small offsets stand for bank
// and header differences that reach the tailpipe.
const firing470={
 I4:[[0,1],[180,.94],[360,1.03],[540,.96]],
 H4:[[0,1],[218,.8],[360,1],[578,.8]],
 I6:[[0,1],[120,.97],[240,1.02],[360,.98],[480,1],[600,.97]],
 V6:[[0,1],[120,.8],[240,1],[360,.8],[480,1],[600,.8]],
 F6:[[0,1],[120,.88],[240,1],[360,.88],[480,1],[600,.88]],
 V8:[[0,1],[102,.72],[192,.72],[270,1],[372,.72],[450,1],[540,1],[642,.72]],
 V2:[[0,1],[315,.92]],
 P2:[[0,1],[270,.95]]
};
// A pulse train is peaky; this restores the level lost to normalising and the silencer.
const trim470=1;
const waves470=new Map();
function wave470(c){
 const e=plant469(c),sharp=motorCycle(c)||sport44(c)?1.5:e.diesel?1.25:CAR[c.type].used?.9:1,key=e.layout+sharp;
 let wave=waves470.get(key);if(wave&&wave.ctx470===ctx)return wave;
 const n=97,real=new Float32Array(n),imag=new Float32Array(n),knee=e.cyl*2.2*sharp;
 for(let k=1;k<n;k++){
  const shape=1/(1+(k/knee)**1.15);
  for(const [deg,w] of firing470[e.layout]){const a=k*deg*PI/360;real[k]+=w*shape*cos(a);imag[k]+=w*shape*sin(a)}
 }
 wave=ctx.createPeriodicWave(real,imag);wave.ctx470=ctx;waves470.set(key,wave);return wave
}
// Exhaust pulses are sharp at the port and dulled by a fixed length of pipe
// and silencer, so the tone is set by the car and does not slide with revs.
function pipe470(bank,c){
 const e=plant469(c),src=ctx.createOscillator(),muffler=ctx.createBiquadFilter(),level=ctx.createGain();
 const cut=motorCycle(c)?1250:sport44(c)?900:e.diesel?560:e.layout==='V8'?520:CAR[c.type].used?500:430;
 src.setPeriodicWave(wave470(c));muffler.type='lowpass';muffler.Q.value=.8;muffler.frequency.value=cut;level.gain.value=0;
 src.connect(muffler);muffler.connect(level);
 const stereo=ctx.createStereoPanner?.();
 if(stereo){stereo.pan.value=-.086;level.connect(stereo);stereo.connect(bank.out)}else level.connect(bank.out);
 src.start();bank.nodes.push(src);
 return {src,freq:src.frequency,gain:level.gain,pan:stereo?.pan,cut:muffler.frequency,base:cut}
}
function tune470(part,t,f,volume,pan,lag=.054){
 const valid=Number.isFinite(f+volume);
 if(valid&&f>0)fade439(part.freq,cl(f,2.5,400),t,lag);
 fade439(part.gain,valid?cl(volume,0,.69):0,t,lag);
 if(part.pan&&pan!=null&&Number.isFinite(pan))fade439(part.pan,cl(pan,-.96,.96),t,lag)
}
function voice439(c,spec,d,T,load,rack){
 const {manual,ev,r}=spec,e=plant469(c);
 const running=!manual&&c.hp>0&&c.fuel>0&&!c.flooded&&!d?.off;
 const v=abs(c.s),reverse=c.s<-.12||d?.gear==='reverse',wheel=v/(TAU*r);
 if(ev||manual){
  const rpm=wheel*8.74,effort=.38+.62*load;
  return {gear:1,shift:false,running,fire:81+rpm*3.7,cycle:0,rpm,spin:0,load,gain:running&&ev?cl(v*.09,0,1)*(.008+.014*effort):0,wheel,effort,reverse}
 }
 const gear=reverse?1:cl(d?.gearNum||gearFor469(c,v,load),1,6);
 const shift=!!(d&&d.coast>0&&d.gear!=='neutral'&&d.gear!=='park');
 const effort=shift?load*.25:load,target=revs469(c,d,effort);
 // The crank has inertia: revs climb faster than they fall.
 const was=rack?.rev470||target,step=rack?cl(T-(rack.revAt470??T),0,.2):0;
 let rpm=mix(was,target,step?1-Math.exp(-step/(target>was?.07:.16)):1);
 if(rack){rack.rev470=rpm;rack.revAt470=T}
 const near=cl(1.5-rpm/e.idle,0,1),rough=.012+(spec.old?.02:0)+cl(.47-c.hp*.005,0,.44)*.14;
 rpm*=1+near*rough*(sin(T*14.7)+.42*sin(T*23.31));
 const spin=cl((rpm-e.idle)/(e.red-e.idle),0,1);
 // A hybrid shuts its engine off at a stop and creeps on the motor.
 const asleep=e.hybrid&&v<5.5&&load<.32;
 const loud=(spec.cycle?1.3:e.layout==='V8'?1.12:spec.sport?1.15:1)*(e.diesel?1.08:1)*(e.hybrid?.82:1);
 const gain=!running||asleep?0:loud*(.06+.15*spin+.09*effort*(.6+.4*spin));
 return {gear,shift,running,fire:rpm*e.cyl*.5,cycle:rpm*.5,rpm,spin,load:effort,gain,wheel,effort,reverse}
}
function power470(rack,road,a,cab,cabin,t,reset){
 const {c,spec:s}=rack;
 if(s.ev)return power461(rack,road,a,cab,cabin,t,reset);
 const e=plant469(c),v=road.v,load=a.load,live=a.gain>0,seat=cabin?.74:1;
 const metal=cl(.84-(c.service??100)*.006-c.hp*.0025,0,1);
 const lift=load<.06&&v>7&&!a.reverse,lag=a.shift?.03:.055;
 const pulse=1+(.02+metal*.05)*sin(t*12.27+c.id)+.011*cos(t*27.9);
 tune470(rack.exhaust,t,a.cycle,a.gain*trim470*seat*pulse*(lift?.8:1),cab.tail,lag);
 fade439(rack.exhaust.cut,rack.exhaust.base*(cabin?.62:1)*(1+.7*load),t,.09);
 // The body booms at the firing frequency in step with torque.
 aim439(rack.block,t,a.fire,live?a.gain*seat*(.16+.5*load)*(e.layout==='V8'||e.diesel?1.15:1):0,cab.front*.76,lag);
 // Induction noise follows airflow: throttle opening times revs. Near silent at idle.
 const flow=load*(.25+.75*a.spin);
 aim439(rack.intake,t,(210+a.fire*1.9+load*150)*(cabin?.7:1),live?(.004+.1*flow+metal*.014)*(cabin?.5:1)*(e.turbo?.8:1):0,cab.front,.06);
 // Valvetrain, and on a diesel the injection clatter, follow revs.
 const head=live?((e.diesel?.02:.0035)+.03*a.spin**1.3+metal*.04)*(cabin?.55:1):0;
 aim439(rack.head461,t,((e.diesel?1500:s.heavy?560:s.cycle?900:700)+(e.diesel?2.2:4.2)*a.fire)*(cabin?.6:1),head,cab.front*.73,.07);
 if(rack.knock470){
  fade439(rack.knock470.freq,cl(a.fire,3,400),t,lag);
  fade439(rack.knock470.depth,head*.68*cl(1.25-a.spin,0,1),t,.07)
 }
 if(rack.spool470){
  const boost=rack.boost470=mix(rack.boost470||0,load*cl(a.spin*2.4,0,1),.074);
  aim439(rack.spool470,t,2400+6200*boost,live?.011*boost*(cabin?.6:1):0,cab.front*.8,.09)
 }
 if(!reset&&!a.shift&&a.running&&v>6&&load>.68)rack.pulled461=true;
 if(rack.pulled461&&(reset||!a.running||load<.21)){
  if(!reset&&live&&v>4&&t>(rack.release461||0)){
   const level=(cabin?.47:1)*(e.turbo?1.25:.7);
   brush221(e.turbo?1180:644,.05*level,.224,cab.front,0,0,.66,rack.out);
   brush221(156,.014*level,.187,cab.tail,.048,69,.8,rack.out);
   rack.release461=t+.46
  }
  rack.pulled461=false
 }
 const whine=cl(v/4,0,1)*(a.reverse?.011:.0016+metal*.005);
 aim439(rack.drive,t,133+a.wheel*(a.reverse?61:39),a.running?whine:0,cab.front*.6,.066)
}
