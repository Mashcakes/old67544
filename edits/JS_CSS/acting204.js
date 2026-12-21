function part204(v){
 if(v.record204)return v.record204;
 const name=v.f?.name;
 if(v.scope?.vault189==null||!own(cast204.dubs,name))return null;
 const clip=cast204.dubs[name][v.line];return Array.isArray(clip)?[name,v.line,...clip,1]:null
}
async function speak204(v,take,t){
 const clip=await clip81(take).ready;if(utter133!==v)return;
 if(!clip)return builtin133(v,t);
 const start=ctx.currentTime+.014,source=v.source=ctx.createBufferSource(),level=ctx.createGain();
 const pace=cl((v.scope?.speed191||1)*(t.low?.975:1),.73,1.51),duration=clip.duration/pace;
 source.buffer=clip;source.playbackRate.value=pace;source.connect(level);level.connect(master);
 level.gain.setValueAtTime(0,start);level.gain.linearRampToValueAtTime(t.level*1.18,start+.009);level.gain.setValueAtTime(t.level*1.18,start+Math.max(.01,duration-.028));level.gain.linearRampToValueAtTime(0,start+duration);
 source.onended=()=>{source.disconnect();level.disconnect();next133(v)};source.start(start);
 const m=v.scope;
 if(m?.vault189!=null&&typeof v.slot==='number'&&v.slot+1<m.beats69){
  const c=cue43(m,v.slot+1),part=part204({scope:m,line:c.line,f:m.actors[c.i]});if(part)clip81(part)
 }
}
