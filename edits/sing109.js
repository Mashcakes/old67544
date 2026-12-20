 const profile=s.take109,{k,base,edge}=tuneLine109(d,pos,r),style=profile?s.delivery109:1;
 const accuracy=(profile?.control??67)*.01,stamina=(profile?.strength??85)*.01,tint=profile?.tone109??1;
 const seed=pos.bar*7+r.line*1.53+r.ix*2.584+base*.041;
 const amp=mixIn*s.mix*.00482*(r.hook?1.08:.986)*(r.ix%2?.971:1.04)*[.815,1,1.114,.943][style]*(.865+stamina*.169);
 const sing=(v,n,gain,delay,pan,back=false)=>{
  const hz=440*2**((n-69)/12),src=ac.createBufferSource(),env=ac.createGain(),stereo=ac.createStereoPanner(),send=ac.createGain();
  const t=at+delay,duration=Math.max(.116,r.span*[.968,1,.987,.774][style]),end=t+duration;
  const off=(1-accuracy)*(.66+.34*edge)*(style===2?1.31:1);
  const shade=ac.createBiquadFilter(),presence=ac.createBiquadFilter();
  shade.type='highshelf';shade.frequency.value=1930;shade.gain.value=[-4.9,0,-6.5,4.3,1.97][tint]+[-1.3,0,1.96,1.13][style]-(back?1:0);
  presence.type='peaking';presence.frequency.value=[421,1460,795,2410,3902][tint];presence.Q.value=.867;presence.gain.value=[3.6,1.65,3.84,2.441,3.24][tint];
  src.buffer=soundWord103(ac,r.word,v,hz,duration);src.connect(shade);shade.connect(presence);presence.connect(env);env.connect(stereo);stereo.connect(g.main);stereo.connect(send);send.connect(g.echo);send.connect(g.short);send.gain.value=(r.hook?.399:.22)*(back?1.41:1);stereo.pan.value=pan;
  const h=src.detune,cents=sin(seed+v*2)*off*21.6,drift=(profile?.vibrato109??43)*.31*(style===3?.27:style===2?1.27:1);
  const scoop=cl(duration*.28,.025,.097);
  h.setValueAtTime(cents-(back?10:22)-off*21+9*cos(seed),t);h.linearRampToValueAtTime(cents+4,t+scoop);
  const speed=TAU*(4.58+accuracy*.69+.229*cos(seed)+.005*(profile?.age||28));
  for(let j=scoop+.028;j<duration-.039;j+=.028)h.linearRampToValueAtTime(cents+drift*sin(j*speed)*cl((j-.098)*3.65,0,1)+off*9*cos(10*j+seed),t+j);
  h.linearRampToValueAtTime(cents-(r.ix===r.words.length-1?24:7)-edge*off*18,end);
  env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(gain,t+(style===0?.017:.008));env.gain.linearRampToValueAtTime(gain*(.99-stamina*.025-edge*.063),end-.034);env.gain.linearRampToValueAtTime(0,end);
  src.start(t);src.stop(end+.009);
  if(!back&&(!r.ix||tint===4||tint===2)){
   const puff=ac.createBufferSource(),air=ac.createBiquadFilter(),airLevel=ac.createGain();puff.buffer=g.noise;air.type='bandpass';air.frequency.value=tint===2?650:4620;air.Q.value=1.18;puff.connect(air);air.connect(airLevel);airLevel.connect(stereo);
   const start=Math.max(ac.currentTime,t-(!r.ix?.043:.008)),stop=Math.max(start+.021,t+Math.min(.286,duration*.76));
   airLevel.gain.setValueAtTime(0,start);airLevel.gain.linearRampToValueAtTime(gain*(tint===4?.042:tint===2?.033:.019),start+.013);airLevel.gain.linearRampToValueAtTime(0,stop);puff.start(start);puff.stop(stop)
  }
 };
 const leadVoice=profile?Number(base<53||profile.register109<3&&base<60):r.singer;
 sing(leadVoice,base,amp,0,0);
 if(s.harmony===2||s.harmony===1&&r.hook){
  const relative=base+tone98(d,k+(base>59?-2:2))-tone98(d,k),harmony=cl(relative,41,73);
  sing(Number(harmony<55),harmony,amp*.39,.019+.005*cos(seed),r.singer?-.33:.33,true)
 }
}
let checkVoice109=null;
async function sample109(f){
 init();if(opt.muted||!ctx)return toast('Unmute sound to hear your voice.');
 const source=current();if(!await voices103())return toast('The vocal samples could not load.');if(source!==current())return;
 if(checkVoice109)disconnect98(checkVoice109);
 const d=tune49(0,1);readProject98(d);d.bpm=95;d.studio98.sing103=readSong103({mode:1,theme:3,take109:instrument109(f),harmony:0,style:0});
 const g=checkVoice109=graph98(ctx,master,d);let t=ctx.currentTime+.04;
 for(let i=0;i<16;i++){
  const pos={part:0,i,bar:0},r=phrase103(d,pos);if(r?.strike)sing103(g,d,pos,r,t,1.05);t+=tickLength98(d,i)
 }
 setTimeout(()=>{if(g===checkVoice109){disconnect98(g);checkVoice109=null}},3360)
}