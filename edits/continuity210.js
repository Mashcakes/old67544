const cursor210=new WeakMap();
function lineTime210(v){
 const m=v.scope;
 if(v.record204)return m.spot208?.elapsed??v.offset208??0;
 return m.seconds191*Math.max(0,m.at-(m.clock192?.[v.slot]??v.slot/(m.beats69||1)))
}
function mark210(v,done){
 if(v.clock210==null||(v.scope.revision210||0)!==v.revision210)return;
 const t=v.play210,offset=t?t.offset+Math.max(0,ctx.currentTime-t.start)*t.speed:v.resume210;
 cursor210.set(v.scope,{line:v.line,slot:v.slot,rev:v.revision210,clock:lineTime210(v),offset,char:v.char210,done})
}
function beginClip210(v,start,speed){
 if(v.clock210==null)return 0;
 const offset=v.resume210??(v.clock210<.154?0:v.clock210*speed/(v.scope.speed191||1));
 v.play210={start,speed,offset};return offset
}
function word210(v,rate){
 if(v.clock210==null)return 0;
 if(v.char210!=null)return v.char210;
 const n=Math.floor(v.clock210*rate*2.69/(v.scope.speed191||1));
 return [...v.line.matchAll(/\S+/g)][n]?.index??v.line.length
}
// Take a short envelope from the actual PCM, not a permanent repeating
// open/closed animation. Muted playback uses the same cut and end cue.
function mouth210(m,c,duration){
 const v=utter133,clock=(m.at-m.clock192[c.beat])*m.seconds191;
 if(m.art209)return 0;
 if(held191()&&m.lip210!=null)return m.lip210;
 let value=clock>duration?0:(.44+.36*sin(clock*23)*cos(clock*7));
 if(v?.scope===m&&v.slot===c.beat&&v.play210&&v.source?.buffer){
  const {start,speed,offset}=v.play210,b=v.source.buffer,a=b.getChannelData(0);
  const at=(offset+(ctx.currentTime-start)*speed)*b.sampleRate;
  let sum=0;for(let i=0;i<64;i++)sum+=abs(a[Math.round(at+16*i)]||0);
  value=cl(sum*.22,0,.98)
 }else if(cursor210.get(m)?.slot===c.beat&&cursor210.get(m).done)value=0;
 return m.lip210=value
}
