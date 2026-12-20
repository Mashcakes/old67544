// Lazy compressed sprite. Keep only a few decoded takes, not a full show
// in PCM, and never start a clip after a listener has switched stations.
const buffers81=new Map();let payload81=null,channel81=null;
function clip81(take){
 const [,,offset,len]=take;if(buffers81.has(offset))return buffers81.get(offset);
 const item={pending:true};if(buffers81.size>=4)buffers81.delete(buffers81.keys().next().value);buffers81.set(offset,item);
 payload81??=fetch('/palmera-fm.mp3').then(r=>{if(!r.ok)throw Error('FM');return r.arrayBuffer()});
 payload81.then(raw=>ctx.decodeAudioData(raw.slice(offset,offset+len))).then(audio=>{item.audio=audio;item.pending=false}).catch(()=>{item.pending=false;payload81=null});
 return item
}
function silence81(reset){
 const ch=channel81;
 if(ch?.node){ch.node.stop();ch.node.disconnect();ch.node=null}
 if(ch)ch.last=0;
 if(reset){channel81=null;radioIndex81=-1}
}
function announce81(info,show,t,bus){
 if(show||!station||station===9){silence81(false);return 1}
 if(!info.air&&!bus.hosts81){silence81(false);return 1}
 let ch=channel81;
 const key=station+':'+info.title;
 if(ch?.key!==key){
  silence81(true);if(info.air)radioIndex81=info.idx;
  const clips=info.air||[takes81.ids[station-1+8*mod(Math.floor(now()*2)+station,2)]];
  ch=channel81={key,clips,step:0,at:info.air?-.36:-.61,last:t}
 }
 const dt=ch.last?cl(t-ch.last,0,.42):0;ch.last=t;
 const take=ch.clips[ch.step];
 if(!take){
  ch.at+=dt;
  if(info.air){print81(info,null);if(ch.at>3.25){radioIndex81=mod(info.idx+1,takes81.shows.length);hudTimer=0}}
  return info.air?.75:1
 }
 const item=clip81(take);if(item.pending)return info.air?.53:.62;
 ch.at+=dt;
 const len=item.audio?.duration||take[4];
 if(ch.at>=len+.19){ch.step++;ch.at=0;ch.node=null;return .15}
 if(ch.at<0)return info.air?.44:.65;
 if(!ch.node&&ch.at<len&&item.audio){
  const node=ctx.createBufferSource(),gain=ctx.createGain();node.buffer=item.audio;node.connect(gain);gain.connect(musicIn80);gain.gain.value=bus.volume*.012;
  node.start(t,Math.max(0,ch.at-.026));ch.node=node;ch.gain=gain
 }
 if(ch.node)ch.gain.gain.setTargetAtTime(bus.volume*.012,t,.024);
 if(info.air){print81(info,take);if(ch.at>.33&&ch.clips[ch.step+1])clip81(ch.clips[ch.step+1])}
 return info.air?.093:.22
}