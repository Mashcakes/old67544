// Announcers keep their own registers and delivery. Only the default accent
// and the speech path are shared with the player's speaking-voice preview.
function host789(name){
 const register109=({Nina:4,Dean:1,Val:3,Lenny:2,Ana:5,Luis:1,Cara:4,Sam:0,Maya:4,Jo:3,Ellis:1,Oscar:0})[name];
 return {name,register109,dialect167:1,pace132:99}
}
const joined789=new WeakSet();
async function render789(line,t){
 const file=await local133(t.bank);if(!file)return null;
 const parts=units133(line,t.bank),clip=splice133(file,parts,t);
 if(clip&&parts.length>1)joined789.add(clip);
 return clip
}
const rate789=t=>cl((t.rate*.72+.28)*2**(t.pitch/23),.828,1.15);
function tone789(src,out,{tone}){
 const tint=ctx.createBiquadFilter(),shelf=ctx.createBiquadFilter();
 src.connect(tint);tint.connect(shelf);shelf.connect(out);
 tint.type='peaking';tint.frequency.value=[455,1410,835,2520,4113][tone];tint.gain.value=[3,2.4,3.5,2,2.1][tone]*.72;tint.Q.value=1.11;
 shelf.type='highshelf';shelf.frequency.value=2450;shelf.gain.value=[-1.1,.8,-1.3,1.45,1.1][tone]
}
function curve789(src,t,tempo,start,end){
 src.playbackRate.setValueAtTime(tempo,start);
 if(!joined789.has(src.buffer)||end<=start+.04)return;
 const span=end-start,tail=Math.min(.47,span*.36),contour=low167(t),n=Math.min(14,Math.floor((span-tail)/.34));
 for(let i=1;i<n;i++)src.playbackRate.linearRampToValueAtTime(tempo*(1+contour(i/n)),start+(span-tail)*i/n);
 src.playbackRate.linearRampToValueAtTime(tempo,end-tail);
 src.playbackRate.linearRampToValueAtTime(tempo*(1+t.inflection*(t.question?.075:t.low?-.087:-.041)),end)
}
// Keep the speaker's pitch when a generated line is longer than its original
// cut. Splice overlapping, locally aligned windows, not a faster playback rate.
function fit789(clip,seconds){
 if(!(seconds>.1)||clip.duration<=seconds)return clip;
 const hz=clip.sampleRate,hop=Math.round(hz*.02),samples=clip.getChannelData(0);
 const n=Math.max(3,Math.floor(seconds*hz/hop)),out=ctx.createBuffer(1,n*hop,hz),v=out.getChannelData(0);
 const last=samples.length-2*hop,range=Math.floor(hop*.39);
 v.set(samples.subarray(0,hop*2));
 for(let i=1;i<n-1;i++){
  const to=i*hop,at=Math.round(last*i/(n-2));let best=at,score=-Infinity;
  if(at<last)for(let start=at-range;start<=Math.min(last,at+range);start+=2){
   let dot=0,power=1e-7;
   for(let j=0;j<hop;j+=5){const a=samples[start+j];dot+=v[to+j]*a;power+=a*a}
   const match=dot/Math.sqrt(power)-Math.abs(start-at)*.0001;
   if(match>score){best=start;score=match}
  }
  for(let j=0;j<hop;j++)v[to+j]=mix(v[to+j],samples[best+j],j/hop);
  v.set(samples.subarray(best+hop,best+2*hop),to+hop)
 }
 if(joined789.has(clip))joined789.add(out);
 return out
}
async function builtin133(v,t){
 const take=part204(v),raw=await (take?clip81(take,t).ready:render789(v.line,t));
 if(v!==utter133)return;
 if(!raw){if(v.manual)toast('Voice bank unavailable.');return next133(v)}
 const m=v.scope,pace=rate789(t),tempo=pace*(take&&m?.speed191||1);
 const span=m?.spot208?.length||(m?.out569?.[v.slot]-m?.in569?.[v.slot])*m?.seconds191||take?.[4];
 const clip=fit789(raw,(span-.055)*pace),start=ctx.currentTime+.022;
 const offset=beginClip210(v,start,tempo),end=start+(clip.duration-offset)/tempo;
 if(end<=start+.04)return next133(v);
 const src=v.source=ctx.createBufferSource(),amp=ctx.createGain();src.buffer=clip;
 tone789(src,amp,t);amp.connect(m?.air100?bus294().dialog:master);
 amp.gain.setValueAtTime(0,start);amp.gain.linearRampToValueAtTime(t.level*1.12,start+.008);
 amp.gain.setValueAtTime(t.level*1.12,end-.022);amp.gain.linearRampToValueAtTime(0,end);
 curve789(src,t,tempo,start,end);
 src.onended=()=>{src.disconnect();amp.disconnect();next133(v)};src.start(start,offset);
 if(take&&m?.vault189!=null&&typeof v.slot==='number'&&v.slot+1<m.beats69){
  const c=cue43(m,v.slot+1),cue={scope:m,line:c.line,f:m.actors[c.i],genre:v.genre,emotion:c.emotion},next=part204(cue);
  if(next)clip81(next,tuning133(cue))
 }
}
