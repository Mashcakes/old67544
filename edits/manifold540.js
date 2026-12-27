// Fixed acoustic modes in Hz, not RPM or claims about measured cars.
// Bell of the exhaust, intake runner, closed muffler knee, pulse strength.
// A touring V8, a truck and a short, high-revving coupe share a firing
// order but not the same pipe lengths, damping or throttle response.
const tunings540={
 0:[147,468,358,.72],1:[166,538,410,.75],2:[142,482,430,.78],3:[124,390,386,.74],
 4:[99,311,396,.94],5:[91,327,363,.87],6:[121,404,454,.86],7:[131,382,481,.88],
 8:[134,441,466,.86],9:[143,425,340,.69],10:[151,528,738,1],11:[85,247,464,1.07],
 12:[109,334,425,.92],13:[185,674,804,1.04],14:[120,418,364,.72],16:[93,397,581,1.05],
 17:[79,258,498,1.05],18:[74,236,381,1],19:[177,588,631,.95],20:[226,795,1101,1.07],
 21:[102,412,805,1.14],29:[88,297,410,.95],30:[114,487,724,1.03],31:[122,391,435,.83],
 32:[159,444,316,.61],33:[132,462,344,.67],34:[101,335,357,.76],35:[129,550,842,1.04],
 37:[144,442,322,.68],38:[164,527,568,.88],39:[111,411,655,1.02],40:[86,308,413,.89],
 41:[85,287,400,.83],42:[148,481,364,.68],44:[174,598,658,.96],45:[169,582,746,.99],
 46:[90,306,382,.84],47:[125,463,480,.84],48:[155,528,590,.94],49:[162,496,405,.76]
};
const fit540=c=>c.type*64+8*(c.mods?.engine||0)+(c.tune||0);
const modes540=c=>tunings540[c.type]||tunings540[0];
const waves470=new Map();
// Four consecutive 720-degree cycles. Each cylinder has a persistent
// strength, the burn varies slightly on every stroke. Header travel changes
// the arrival at the exhaust, not the angle at the crank. All partials stay
// phase-locked through a shift. Web Audio band-limits at playback speed.
function wave470(c,intake=false){
 const code=c.type*2+Number(intake),cached=waves470.get(code);
 if(cached?.ctx===ctx)return cached.wave;
 const e=plant469(c),pulses=firing470[e.layout],random=rng(65031+811*c.type);
 const off=e.diesel?.14:CAR[c.type].used?.095:.058;
 const points=[];
 for(let i=0;i<pulses.length;i++){
  const [angle,strength]=pulses[i],crank=e.cycle?angle:i*720/e.cyl;
  const bend=intake?0:(angle-crank)*(e.turbo?.63:1);
  const gain=(intake?1:strength)*(1+random(-off,off));
  for(let pass=0;pass<4;pass++)points.push([
   (pass+(crank+bend+random(-1.55,1.55))/720)*TAU/4,
   gain*(1+random(-.074,.074))
  ])
 }
 const n=385,real=new Float32Array(n),imag=new Float32Array(n);
 const roll=e.cyl*(intake?1.6:e.diesel?3.61:sport44(c)?3.34:2.31);
 for(let k=1;k<n;k++){
  const order=k*.25,ratio=order/roll,x=order/e.cyl;
  // Finite rise and decay, followed by the negative pressure lobe.
  const amp=(.4+.6*x/Math.hypot(.5,x))/(1+ratio**1.68);
  const lag=Math.atan(2*ratio)+(intake?.68*x:.15*x);
  let re=0,im=0;
  for(const [angle,weight] of points){const a=k*angle+lag;re+=weight*cos(a);im+=weight*sin(a)}
  real[k]=amp*re;imag[k]=amp*im
 }
 const wave=ctx.createPeriodicWave(real,imag);waves470.set(code,{wave,ctx});return wave
}
function filter540(input,type,hz,q,gain=0){
 const eq=ctx.createBiquadFilter();eq.type=type;eq.frequency.value=hz;eq.Q.value=q;eq.gain.value=gain;
 input.connect(eq);return eq
}
function pipe470(bank,c,intake){
 const [bell,runner,knee]=modes540(c),e=plant469(c),osc=ctx.createOscillator();
 osc.setPeriodicWave(wave470(c,intake));osc.frequency.value=e.idle/8;
 const port=filter540(osc,'highpass',intake?bell*.72:31,.48);
 const cavity=filter540(port,'peaking',intake?runner:bell,intake?1.47:1.12,intake?5.4:4.35);
 const base=intake?runner*1.54:knee;
 const tip=filter540(cavity,'lowpass',base,.46),amp=ctx.createGain();amp.gain.value=0;
 tip.connect(amp);const stereo=ctx.createStereoPanner?.();
 if(stereo){amp.connect(stereo);stereo.connect(bank.out)}else amp.connect(bank.out);
 osc.start(bank.start540);bank.nodes.push(osc);
 return {src:osc,freq:osc.frequency,cut:tip.frequency,base,pan:stereo?.pan,gain:amp.gain}
}
function build540(bank,c){
 const unit=plant469(c),kit=induction526(c);
 bank.start540=ctx.currentTime+.004;
 bank.kit540=kit;bank.exhaust=pipe470(bank,c,false);bank.block=pipe470(bank,c,true);
 bank.head461=tone439(bank,unit.diesel?1.82:.93,0,1.973);
 if(unit.turbo||kit.boost)bank.spool470=tone439(bank,7.1,.05,.164);
 // Broadband valve train and injection noise gated by the very same
 // pulses that excite the runners. Never an unrelated metronome.
 const depth=ctx.createGain();depth.gain.value=0;
 bank.block.src.connect(depth);depth.connect(bank.head461.gain);bank.tick540=depth.gain
}
function tune470(part,t,cycle,volume,pan,open,lag){
 if(cycle>0&&Number.isFinite(cycle)){
  const frequency=cl(cycle*.25,.36,36);
  if(part.freq.aim472===undefined)part.freq.setValueAtTime(frequency,t);
  fade439(part.freq,frequency,t,lag)
 }
 fade439(part.cut,cl(part.base*open,124,5400),t,.062);
 fade439(part.gain,cl(volume,0,.62),t,lag);
 if(part.pan)fade439(part.pan,cl(pan,-.95,.95),t,.049)
}
