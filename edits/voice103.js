// Each sample has a pitched nucleus between a shorter attack and release.
// Splice at whole pitch periods to lengthen the vowel without stretching
// the consonants or shifting their formants. The bank is decoded once.
let samples103=null,loading103=null,failed103=false;
const notes103=new Map();
function voices103(){
 if(samples103)return samples103;
 if(!loading103){failed103=false;loading103=fetch('/palmera-vox.mp3').then(r=>{if(!r.ok)throw Error('Voice instrument');return r.arrayBuffer()}).then(async raw=>{
   const ac=new OfflineAudioContext(1,1,24000),file=await ac.decodeAudioData(raw);
   if(file.duration<183)throw Error('Short voice bank');samples103=file.getChannelData(0);return samples103
  }).catch(()=>{loading103=null;failed103=true;return null})}
 return loading103
}
function soundWord103(ac,word,voice,hz,sec){
 const sr=24000,frames=Math.max(3600,Math.round(sr*sec)),key=word+'/'+voice+'/'+hz.toFixed(1)+'/'+frames;
 if(notes103.has(key))return notes103.get(key);
 const out=ac.createBuffer(1,frames,sr),wave=out.getChannelData(0),data=samples103;
 const start=syllables103[word][voice]+1105,period=sr/(440*2**(((voice?49:61)-69)/12));
 const length=13920,left=Math.min(2460,frames*.23),right=Math.min(2690,frames*.25);
 const scale=cl(hz*period/sr,.676,1.62),jump=period/scale,width=Math.round(Math.max(period,jump)*1.28);
 for(let center=0;center<frames+width;center+=jump){
  const x=center<left?center:center>=frames-right?length-frames+center:left+(center-left)/(frames-left-right)*(length-left-right);
  const src=Math.round(Math.round(x/period)*period),t=Math.round(center);
  const lo=Math.max(-width,-t,-src),hi=Math.min(width,frames-t,length-src);
  for(let j=lo;j<hi;j++)wave[t+j]+=data[start+src+j]*(.5+.5*cos(PI*j/width))*(jump/width)
 }
 if(notes103.size>=108)notes103.delete(notes103.keys().next().value);notes103.set(key,out);return out
}
function sing103(g,d,pos,r,at,mixIn){
 if(!samples103||!r.strike)return;
 const s=d.studio98.sing103,ac=g.ac,lead=d.sections[pos.part][0],chord=d.sections[pos.part][5];
 // Prefer a chord tone on the strong beats. On weak beats, answer the lead.
 let key=lead[pos.i];if(key<0||r.hook){for(let i=pos.i;i>=0;i--)if(chord[i]>=0){key=chord[i]+(r.hook?[2,4,2,0]:[0,2,0,4])[r.ix];break}}
 if(key<0)key=[0,2,4,2][r.ix];
 const amp=mixIn*s.mix*.00462*(r.hook?1.056:.989)*(r.ix%2?.958:1.042);
 const sing=(v,scale,gain,delay,pan)=>{
  const offset=mod(d.key+tone98(d,scale)+4,12)-4,hz=440*2**(((v?48:60)+offset-69)/12);
  const src=ac.createBufferSource(),env=ac.createGain(),stereo=ac.createStereoPanner(),send=ac.createGain();
  const t=at+delay,end=t+r.span;
  src.buffer=soundWord103(ac,r.word,v,hz,r.span);src.connect(env);env.connect(stereo);stereo.connect(g.main);stereo.connect(send);send.connect(g.echo);send.connect(g.short);send.gain.value=r.hook?.39:.247;stereo.pan.value=pan;
  const h=src.detune;h.setValueAtTime(-32,t);h.linearRampToValueAtTime(7,t+.052);h.linearRampToValueAtTime(0,t+.09);
  for(let j=.153;j<r.span-.037;j+=.042)h.linearRampToValueAtTime(13*sin(j*32.49),t+j);
  h.linearRampToValueAtTime(r.ix===r.words.length-1?-28:-9,end);
  env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(gain,t+.009);env.gain.setValueAtTime(gain,end-.028);env.gain.linearRampToValueAtTime(0,end);
  src.start(t);src.stop(end+.009)
 };
 sing(r.singer,key,amp,0,0);
 if(s.harmony===2||s.harmony===1&&r.hook)sing(1-r.singer,key+(r.singer?2:5),amp*.428,.021,r.singer?-.3:.3)
}
function band103(d,T=ctx?.currentTime){
 const g=liveBus98;if(g?.song!==d||!g?.times103)return null;
 for(let i=g.times103.length-1;i>=0;i--){const t=g.times103[i];if(t.at<=T)return {pos:t.pos,tick:t.tick,age:Math.min(.35,T-t.at)}}
 return null
}
function captionFrame103(d,T){
 const box=$('voxLine103'),stage=$('singing103');if(!box&&stage.hidden)return;
 const clock=band103(d,T);if(!clock)return;const m=measure103(d,0,clock);
 if(box)printLine103(box,m);
 if(!stage.hidden&&p.q[0]?.live?.gig49===d)printLine103(stage,m)
}