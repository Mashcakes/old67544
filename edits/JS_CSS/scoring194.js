// Title, tonic, eighth-note duration and a short motif. Roots follow the
// scene; the answer to the motif changes with the selected ending.
const cues194=[
 ['Farebox',55,.43,[0,4,7,9,4,2]],['Three Flashes',50,.49,[0,7,12,1,5,3]],['One More Plate',60,.31,[7,11,9,4,2,0]],['County Line',52,.32,[0,5,3,10,7,2]],
 ['One More Song',53,.34,[7,5,4,9,2,0]],['Overtime',57,.36,[0,7,12,4,9,7]],['Customs',49,.39,[0,4,9,11,7,2]],['House Lights',58,.42,[12,9,5,4,9,7]],
 ['Pinch of Salt',60,.26,[4,9,4,7,2,0]],['Turn the Key',48,.54,[3,0,7,8,3,2]],['The Quiet Car',51,.47,[7,10,3,5,2,0]],['Check Out Sunday',58,.34,[2,7,5,4,9,7]],
 ['Gull Street',49,.46,[0,7,2,3,10,7]],['Low Tide',55,.47,[7,9,4,2,0,4]],['Poolside',60,.316,[4,11,9,7,4,2]],['Eleven Minutes',50,.53,[0,7,12,14,9,4]]
];
let cueBed194=null;
function music194(active,t){
 const m=active&&rate&&!opt.muted&&opt.volume&&stream191();
 const audible=m&&!m.score99&&viewer189().score189;
 if(cueBed194&&(!audible||cueBed194.m!==m)){
  const old=cueBed194.gain;old.gain.setTargetAtTime(0,t,.018);cueBed194=null;
  setTimeout(()=>old.disconnect(),185)
 }
 if(!audible)return;
 if(!cueBed194){
  const gain=ctx.createGain();gain.connect(master);gain.gain.value=.03;
  cueBed194={m,gain,pulse:-1,scene:-1}
 }
 const bed=cueBed194,i=picture189(m),[,key,period,theme]=cues194[i];
 const pulse=Math.floor(m.at*m.seconds191/period),scene=m.at>=m.clock192[m.cut189[1]]?2:m.at>=m.clock192[m.cut189[0]]?1:0;
 const enter=scene!==bed.scene;
 if(bed.pulse===pulse&&!enter)return;
 bed.pulse=pulse;bed.scene=scene;
 const on=utter133?.scope===m,fade=cl((1-m.at)*23,0,1);
 bed.gain.gain.setTargetAtTime((on?.14:.245)*fade,t,.08);
 const step=pulse%16,phrase=Math.floor(pulse/16),comic=[2,7,8,11,14].includes(i),minor=[1,3,9,10,12].includes(i);
 const root=key+[0,minor?-4:-5,m.alternate?5:0][scene]+(phrase%2?5:0);
 const pitch=n=>440*Math.pow(2,(n+root-69)/12);
 const play=(n,span,amp,tone='sine',delay=0)=>note(pitch(n),pitch(n),period*span, tone,amp,delay,bed.gain);
 if(!step||enter){
  play(-12,comic?3.6:6.8,.156);play(7,comic?2.8:5.1,.071,'sine',.07);
  if(!comic)play(minor?3:4,5,.05,'triangle',.04)
 }
 const rhythm=comic?[0,3,6,8,11,14]:[0,4,7,10,12];
 const pos=rhythm.indexOf(step);
 if(pos>=0){
  const n=theme[mod(pos+phrase+(m.root??m.seed)%3+scene,theme.length)];
  play(n+12,comic?1.25:3.65,comic?.115:.069,comic?'triangle':'sine');
  if(!comic)play(n+24,1.4,.02,'sine',.018)
 }
 // Story-specific sounds: a studio phone, lobby bell or relay handshake.
 if(enter&&i===12&&scene===1){play(19,.66,.116);play(22,.66,.103,'sine',.18)}
 if(enter&&i===14&&scene===2){play(23,3.5,.13);play(35,1.82,.046)}
 if(enter&&i===15){play(24,.47,.092);play(31,.55,.081,'sine',.14)}
}
