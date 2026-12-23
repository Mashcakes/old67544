// A bounded bank of continuous voices, not an oscillator per frame. The
// noise beds are read at different offsets from the existing seeded buffer.
let motorRack439=null;
function group439(){
 const out=ctx.createGain();out.gain.value=0;out.connect(master);
 return {out,nodes:[],next:-1}
}
function fade439(g,target,t,lag=.044){g.setTargetAtTime(target,t,lag)}
function dispose439(bank){
 if(!ctx||!bank||bank.stopped)return;
 const now=ctx.currentTime;bank.stopped=true;
 fade439(bank.out.gain,0,now,.015);
 for(const src of bank.nodes)src.stop(now+.102);
 setTimeout(()=>bank.out.disconnect(),164)
}
function tone439(bank,kind,pan=0,offset=0){
 const level=ctx.createGain(),noise=typeof kind==='number',src=noise?ctx.createBufferSource():ctx.createOscillator();
 level.gain.value=0;let freq;
 if(noise){
  src.buffer=kitFor221().buffer;src.loop=true;
  const eq=ctx.createBiquadFilter();eq.type='bandpass';eq.Q.value=kind;eq.frequency.value=440;
  src.connect(eq);eq.connect(level);freq=eq.frequency
 }else{
  if(typeof kind==='string')src.type=kind;else src.setPeriodicWave(kind);
  src.connect(level);freq=src.frequency
 }
 const stereo=ctx.createStereoPanner?.();
 if(stereo){stereo.pan.value=pan;level.connect(stereo);stereo.connect(bank.out)}else level.connect(bank.out);
 if(noise)src.start(ctx.currentTime,offset);else src.start();bank.nodes.push(src);
 return {src,freq,gain:level.gain,pan:stereo?.pan}
}
function aim439(part,t,f,volume,pan,duration=.054){
 const valid=Number.isFinite(f+volume);
 if(valid&&volume>.00001)fade439(part.freq,cl(f,12,12500),t,duration);
 fade439(part.gain,valid?cl(volume,0,.69):0,t,duration);
 if(part.pan&&pan!=null&&Number.isFinite(pan))fade439(part.pan,cl(pan,-.96,.96),t,duration)
}
function release439(){dispose439(motorRack439);motorRack439=null;click80=-1}
function createMotor439(c,t){
 const bank=group439(),s=motorSpec439(c);
 Object.assign(bank,{spec:s,c,speed:abs(c.s),load:0,at:t,geo:worldTime,ticks:-1});
 if(!s.manual){
  const harmonics=s.ev?[0,1,.078,0,.032]:s.cycle?[0,1,.56,.17,.29,.05,.21,.03,.11,.05]:s.heavy?[0,1,.24,.32,.18,.07,.04,.037,.016]:s.sport?[0,1,.34,.23,.17,.11,.091,.07,.047,.032]:[0,1,.29,.214,.106,.086,.044,.032];
  const wave=ctx.createPeriodicWave(new Float32Array(harmonics.length),Float32Array.from(harmonics));
  bank.exhaust=tone439(bank,wave,-.086);
  bank.block=tone439(bank,s.ev?'sine':'triangle',.073);
  bank.intake=tone439(bank,1.05,-.095,.28);
  bank.drive=tone439(bank,'sine',.158)
 }
 bank.contact=tone439(bank,.85,-.28,.79);bank.road=tone439(bank,.71,.284,1.21);
 bank.wind=tone439(bank,.73,0,1.78);bank.skid=tone439(bank,4.3,.036,2.07);
 return bank
}
function motor439(c,t,active){
 const live=!!(active&&playing&&rate&&c&&p&&G&&!opt.muted&&opt.volume&&opt.vehicle439&&!document.hidden&&!live134()&&!liveMatch()&&!isBroadcast43());
 let rack=motorRack439;
 if(!live){
  if(!rack)return;
  if(!rack.hush){rack.hush=t+.875;fade439(rack.out.gain,0,t,.023);click80=-1}
  if(!c||rack.c!==c||t>=rack.hush)release439();return
 }
 if(!rack||rack.c!==c){release439();motorRack439=rack=createMotor439(c,t)}
 if(t<rack.next&&!rack.hush)return;
 const reset=!!rack.hush,dt=cl(t-rack.at,.003,.17),s=rack.spec;
 rack.at=t;rack.next=t+.023;rack.hush=0;
 const d=driving?.id===c.id?driving:null,cabin=!s.open&&camMode===1;
 const road=gripSound439(c,s,cabin),v=road.v,pedal=pedals439.get(c);
 const input=pedal&&worldTime>=pedal.t&&worldTime-pedal.t<.13?pedal.open:0;
 const inferred=cl((v-rack.speed)/(dt*4.8)+road.speed*.21,0,1);
 const load=c.braking?0:Math.max(input,inferred);
 rack.load=mix(rack.load,load,1-Math.exp(-dt*(load>rack.load?17:9)));rack.speed=v;
 const a=voice439(c,s,d,t,rack.load),gain=opt.vehicle439*(utter133||dialogue?.48:1);
 fade439(rack.out.gain,gain,t,.028);
 if(!s.manual){
  const factor=cabin?.67:1,pressure=a.gain*factor;
  const metallic=a.running?cl(.72-(c.service??100)*.006-c.hp*.003,0,1):0;
  const drag=road.braking&&s.ev&&c.build?.recovery!=='coast';
  aim439(rack.exhaust,t,a.fire,pressure,undefined,a.shift?.025:.067);
  aim439(rack.block,t,s.ev?a.fire*.516:a.fire*(s.cycle?1.5:.5),pressure*(s.ev?.43:.45+metallic*.16),undefined,.06);
  aim439(rack.intake,t,(s.ev?2130:214+a.fire*2.8)*(cabin?.65:1),pressure*(s.ev?.61:1.12+a.effort+.84*metallic));
  aim439(rack.drive,t,(s.ev?230:135)+a.wheel*(a.reverse?71:43),a.running?cl(v/4,0,1)*(a.reverse?.018:drag?.012:.0017+metallic*.008):0)
 }
 const rumble=road.rough?201:road.surface==='deck'?302:373;
 aim439(rack.contact,t,rumble+v*9,road.roll*(cabin?1.28:1),road.side*.41-.15);
 aim439(rack.road,t,(road.rough?1348:821)+v*31+road.wet*1115,road.hiss);
 aim439(rack.wind,t,275+road.speed*346+sin(t*3.1)*37,road.wind);
 aim439(rack.skid,t,1142+212*road.worn+v*11.3+41*sin(t*33),road.scrub*(road.rough?.035:.183)*(1-road.wet*.51)*(cabin?.55:1),cl((c.slip||0)*2.5,-.7,.7),.03);
 if(!reset&&rack.gear&&a.gear!==rack.gear&&a.running&&!s.ev&&!s.manual&&v>2){
  brush221(253,.054,.118,-.08,0,69,.82,rack.out);brush221(553,.096,.13,.12,.02,0,.87,rack.out)
 }
 rack.gear=a.gear;
 const signal=c.hazards||blinking(c),pulse=Number(mod(realTime,.8)<.44);
 if(!signal)click80=-1;
 else if(pulse!==click80){
  const pan=c.hazards?0:blinking(c)*.26;click80=pulse;
  brush221(pulse?1220:836,.053,.067,pan,0,pulse?607:426,.82,rack.out);
  brush221(2013,.112,.042,pan,.012,0,.85,rack.out)
 }
 rack.geo=worldTime
}