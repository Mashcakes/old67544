// A single request per compressed bank. Decode only the current and next
// lines. The fallback speech path shares the script with the transcript.
let master204=null;
function clip81(take){
 const [who,line,offset,len,,bank]=take,key=(bank||0)+':'+(bank===2?who+line:offset);
 if(buffers81.has(key))return buffers81.get(key);
 const item={pending:true};if(buffers81.size>=12)buffers81.delete(buffers81.keys().next().value);buffers81.set(key,item);
 const unpack=async()=>{
  if(bank===2){
   const voice=who==='Nina'?4:1,b=Number(voice>=3),source=await local133(b);if(!source)return null;
   const t=tuning133({line,genre:'Local news',f:{name:who,register109:voice,pace132:99}});
   return splice133(source,units133(line,b),t)
  }
  const data=await (bank===1?(master204??=fetch('/palmera-cast.mp3').then(r=>{if(!r.ok)throw Error('Cast');return r.arrayBuffer()})):(payload81??=fetch('/palmera-fm.mp3').then(r=>{if(!r.ok)throw Error('FM');return r.arrayBuffer()})));
  return ctx.decodeAudioData(data.slice(offset,offset+len))
 };
 item.ready=unpack().then(audio=>{item.audio=audio;return audio},()=>{if(bank===1)master204=null;else if(!bank)payload81=null;buffers81.delete(key);return null}).finally(()=>item.pending=false);
 return item
}
function silence81(reset){
 const ch=channel81;
 if(ch?.node){ch.node.stop();ch.node.disconnect();ch.node=null}
 if(ch)ch.last=0;
 if(reset){channel81=null;radioIndex81=-1}
}
function announce81(info,show,t,bus){
 if(show||!station||station===9||!info.air&&!bus.hosts81){silence81(false);return 1}
 let ch=channel81;const key=station+':'+(info.air?info.idx:info.title);
 if(ch?.key!==key){
  silence81(true);
  const radio=info.air&&bus.air204;
  if(radio){radioIndex81=info.idx;onAir204(info)}
  const roll=mix69(G.seed,station,Math.floor(now()*2)),link=roll%4===1?cast204.studio.drive[(roll>>>3)%8]:takes81.ids[station-1+8*mod(Math.floor(now()*2)+station,2)];
  ch=channel81={key,clips:info.air||[link],step:radio?.step||0,at:radio?.at||(radio?-.27:-.61),last:t}
 }
 const dt=ch.last?cl(t-ch.last,0,.5):0;ch.last=t;
 const take=ch.clips[ch.step];
 if(!take){
  ch.at+=dt;if(info.air){print81(info,null);if(ch.at>1.6)next204(info)}return info.air?.67:1
 }
 const on=hear132('radio');
 if(!on&&ch.node){ch.node.stop();ch.node.disconnect();ch.node=null}
 const item=on?clip81(take):{};if(item.pending)return info.air?.31:.48;
 ch.at+=dt;
 const pace=take[5]?1:({Nina:.961,Dean:.921,Lenny:.977,Val:.923,Ana:.947,Luis:.966,Cara:.986,Sam:.955})[take[0]]||.952;
 const len=(item.audio?.duration||take[4])/pace;
 if(info.air){bus.air204.at=ch.at;bus.air204.step=ch.step}
 if(ch.at>=len+(take[1].endsWith('?')?.164:take[0]==='Dean'?.252:.196)){
  ch.step++;ch.at=0;ch.node=null;if(info.air){bus.air204.step=ch.step;bus.air204.at=0}return .15
 }
 if(ch.at<0)return !on?1:info.air?.44:.65;
 if(!ch.node&&ch.at<len&&item.audio){
  const node=ctx.createBufferSource(),gain=ctx.createGain();node.buffer=item.audio;
  if(info.air&&!['Nina','Dean'].includes(take[0])){
   const hp=ctx.createBiquadFilter(),lp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=223;lp.frequency.value=4210;node.connect(hp);hp.connect(lp);lp.connect(gain)
  }else node.connect(gain);
  gain.connect(musicIn80);gain.gain.value=bus.volume*.012*opt.voiceLevel132;
  node.playbackRate.value=pace;node.start(t,Math.max(0,ch.at-.026)*pace);ch.node=node;ch.gain=gain
 }
 if(ch.node)ch.gain.gain.setTargetAtTime(bus.volume*.012*opt.voiceLevel132,t,.024);
 if(info.air){print81(info,take);if(on&&ch.at>.16&&ch.clips[ch.step+1])clip81(ch.clips[ch.step+1])}
 return !on?1:info.air?.133:.22
}
