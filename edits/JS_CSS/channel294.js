// Never interrupt a line to change its volume. The two gain stages sit
// downstream of the speech envelopes and upstream of the game master.
let tvBus294=null;
function bus294(){
 if(!tvBus294){
  const dialog=ctx.createGain(),bed=ctx.createGain();
  dialog.connect(master);bed.connect(master);tvBus294={dialog,bed,score:1}
 }return tvBus294
}
function applyMix294(active){
 const m=active&&rate&&isBroadcast43();
 if(!m?.air100&&!tvBus294)return;
 const b=bus294(),v=m?.air100?levels294(readMix294(m),!!m.spot208):{dialog:0,bed:0};
 if(v.dialog!==b.lastVoice){b.lastVoice=v.dialog;b.dialog.gain.setTargetAtTime(v.dialog,ctx.currentTime,.018)}
 if(v.bed!==b.lastBed){b.lastBed=v.bed;b.bed.gain.setTargetAtTime(v.bed,ctx.currentTime,.022)}
 b.score=v.bed
}
