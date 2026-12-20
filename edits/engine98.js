// Web Audio renderer. A bus is shared by its eight instruments for the
// duration of a song; one-shots have explicit stop times. Never accumulate
// feedback nodes or keep old songs connected after a station change.
let liveBus98=null,previewBus98=null,bouncing98=false;
function graph98(ac,sink,song){
 const gain=n=>{const q=ac.createGain();q.gain.value=n;return q},main=gain(.84),compressor=ac.createDynamicsCompressor();
 compressor.threshold.value=-14;compressor.knee.value=12;compressor.ratio.value=4;compressor.attack.value=.006;compressor.release.value=.142;
 main.connect(compressor);compressor.connect(sink);
 const echo=ac.createDelay(1.3),short=ac.createDelay(.2),wash=gain(.2),tail=gain(.13),feedback=gain(.25),dark=ac.createBiquadFilter();
 dark.frequency.value=4100;echo.delayTime.value=45/song.bpm;short.delayTime.value=.037;
 echo.connect(dark);dark.connect(feedback);feedback.connect(echo);dark.connect(wash);wash.connect(main);short.connect(tail);tail.connect(main);
 const lanes=ticks98(8,()=>{const f=ac.createBiquadFilter(),p=ac.createStereoPanner(),send=gain(.2);p.connect(main);p.connect(send);send.connect(echo);send.connect(short);f.connect(p);f.Q.value=.64;return {f,p,send}});
 const noise=ac.createBuffer(1,Math.floor(ac.sampleRate*.8),ac.sampleRate),data=noise.getChannelData(0),r=rng(482917);for(let i=0;i<data.length;i++)data[i]=r(-1,1);
 return {ac,main,compressor,lanes,echo,short,wash,feedback,noise,tail,song}
}
function disconnect98(g){if(!g)return;g.feedback.disconnect();g.compressor.disconnect();g.main.disconnect();for(const t of g.lanes){t.p.disconnect();t.send.disconnect()}}
function stopGraph98(){if(liveBus98){disconnect98(liveBus98);liveBus98=null}}
function seek98(n){stopGraph98();beat=Math.max(0,Math.floor(n));next=0;nowTitle=artist49().draft.title;source='player'}
function sound98(g,k,time,vol,key,span,d,i){
 if(!(vol>.00004)||!Number.isFinite(key))return;
 const ac=g.ac,v=d.studio98,track=g.lanes[k],hz=pitched98(k)?pitch98(d,key,k):0;
 const auto=(param,n)=>{if(Math.abs(param.value-n)>.0001)param.value=n};
 auto(track.f.frequency,cl(250*(74**(v.filter[k]*.01)),120,ac.sampleRate*.46));auto(track.p.pan,v.pan[k]*.01);auto(track.send.gain,v.send[k]*.01);
 auto(g.echo.delayTime,45/d.bpm);auto(g.wash.gain,v.swingFX*.01);auto(g.tail.gain,v.room*.011);auto(g.main.gain,v.volume*.01);
 const amp=(node,start,loud,len,attack=.004)=>{const e=ac.createGain();e.gain.setValueAtTime(.00001,start);e.gain.linearRampToValueAtTime(Math.max(.0001,loud*vol),start+Math.min(attack,len*.4));e.gain.exponentialRampToValueAtTime(.00001,start+len);node.connect(e);e.connect(track.f)};
 const wave=(f,loud,len,shape='sine',shift=0,end=f,attack=.004)=>{
  const start=time+shift,osc=ac.createOscillator();osc.type=shape;osc.frequency.setValueAtTime(cl(f,15,9800),start);
  if(end!==f)osc.frequency.exponentialRampToValueAtTime(cl(end,15,9800),start+Math.min(.118,len*.83));
  amp(osc,start,loud,len,attack);osc.start(start);osc.stop(start+len+.01)
 };
 const noise=(f,gain,len,dt=0,Q=.68)=>{
  const src=ac.createBufferSource(),bp=ac.createBiquadFilter(),t=time+dt;bp.type='bandpass';bp.frequency.value=f;bp.Q.value=Q;src.buffer=g.noise;src.connect(bp);amp(bp,t,gain,len);src.start(t,mod(i*17,53)*.003);src.stop(t+len+.01)
 };
 if(!pitched98(k)){
  const kit=v.kit,down=key===2,hand=kit===5,lofi=kit===6,jazz=kit===2,clap=kit===3||kit===7;
  if(k===2){
   const low=[47,34,58,43,52,69,48,38][kit],len=[.33,.67,.21,.43,.26,.21,.32,.58][kit];
   wave(low*3.47,1.84,len,'sine',0,low);wave(low*4.6,.41,.108,'triangle',0,low*1.37);noise(kit===3?4700:2100,hand?.28:.68,.041);
   if(kit===1||kit===7)wave(low*1.08,.63,len,'triangle',.038,low*.98)
  }else if(k===3){
   if(hand){wave(348,1.07,.18,'triangle',0,201);noise(1740,.91,.135);wave(706,.29,.114);return}
   if(clap)for(const delay of [0,.011,.021,.037])noise(kit===3?1320:1750,1.64,.092,delay,.93);
   else{wave(jazz?265:219,.91,.155,'sine',0,164);wave(337,.46,.09,'triangle',0,290)}
   noise(lofi?1540:jazz?5300:3270,jazz?1.36:2.22,kit===4?.19:.24);noise(6720,.72,jazz?.324:.115,.01);if(kit===4)noise(1870,1.01,.12,.029)
  }else if(k===4){
   const t=down||i===14?.212:.077;noise(lofi?4410:8630,1.57,t);noise(jazz?6240:7120,.76,t*.73,.004);
   if(kit===7&&down)for(const delay of [.035,.072])noise(8750,1.12,.052,delay);
   if(!lofi)wave(5903,.165,t*.8,'sine',0,6314)
  }else{
   const f=(hand?361:kit===4?612:259)*(down?1.44:1);
   if(kit===7||kit===3){noise(7140,1.4,.117);noise(5730,.92,.071,.038);return}
   wave(f*1.14,1.1,.195,'sine',0,f);wave(f*1.77,.48,.127,'triangle',0,f*1.51);noise(5023,.41,.091)
  }
  return
 }
 const voice=k===0?v.lead:k===1?['round','pick','wood','fm','reese','analog'][v.bass]:k===5?v.chord:v.counter;
 const strike=(f,offset=0)=>{
  const play=(ratio,loud,decay=1,shape='sine',attack=.008,bend=1)=>wave(f*ratio*bend,loud,Math.min(3.95,Math.max(.055,decay*span)),shape,offset,f*ratio,attack);
  switch(voice){
   case 'nylon':case 'pluck':play(1,.92,1.73,'triangle',.002,1.008);play(2.004,.38,.66);play(3,.19,.42);noise(2011,.14,.04,offset);break;
   case 'felt':play(1,.93,2.27);play(1.004,.32,1.53);play(2,.225,1.26);play(3.01,.19,.73);break;
   case 'tine':play(1,.84,2.75);play(2,.32,.724);play(3.999,.21,.45);play(1.006,.36,2.13);break;
   case 'organ':play(.5,.44,2);play(1,.74,2.31,'sine',.031);play(1.5,.29,1.41);play(2,.32,1.83);break;
   case 'marimba':case 'bell':play(1,1.13,1.6);play(voice==='bell'?2.77:4.04,.38,.92);play(4.12,.24,.52);break;
   case 'reed':play(1,1.13,2.11,'sine',.027,.975);play(2,.18,1.86);noise(3300,.09,.21,offset);break;
   case 'horn':play(1,.73,2.31,'triangle',.046,.91);play(2,.43,1.73,'triangle',.06);play(.996,.17,2.18,'sawtooth',.06,.958);break;
   case 'velvet':case 'bow':play(.996,.38,3.06,'triangle',.128);play(1.005,.46,2.82,'sine',.125);play(2.009,.133,2.72,voice==='bow'?'sawtooth':'sine',.117);break;
   case 'round':case 'fm':play(1,1.39,1.57,'sine',.009,1.04);play(2,voice==='fm'?.67:.27,.96);if(voice==='fm')play(3,.32,.63);break;
   case 'pick':case 'wood':play(1,1.22,1.48,'triangle',.007,1.023);play(2,.28,.93);noise(voice==='pick'?1910:662,.16,.062,offset);break;
   case 'reese':case 'analog':play(.995,.58,1.47,'triangle');play(1.005,.47,1.22,voice==='analog'?'sine':'sawtooth');play(1,.56,1.24);break;
   case 'pulse':play(1,.37,1.43,'square');play(2.014,.43,1.1,'triangle');break;
   default:play(1,voice==='square'||voice==='sawtooth'?.52:1.12,1.85,voice)
  }
 };
 if(k===5){for(const j of [0,2,4])strike(pitch98(d,key+j,k),j*.008)}else strike(hz)
}
function schedule98(g,d,pos,at,gain,o){
 const {i,part,bar,soloClip}=pos,sec=15/d.bpm,v=d.studio98,meters=[];
 for(let k=0;k<8;k++){
  const hit=d.sections[part][k][i];
  if(!hit98(k,hit)||!audible98(d,k,soloClip?-1:bar)){meters.push(0);continue}
  const tweak=v.edits[ident98(part,k,i)],velocity=(tweak?.[0]??(pitched98(k)?96:hit===1?83:121))/100;
  const stretch=tweak?.[1]??(k===5?5:k===1?3:k===6?3:d.sections[part][k][i+1]===-1?2.75:1.82);
  const natural=v.human*.01,amp=velocity*d.levels[k]*.01*(1+natural*(.109*sin(73*i+k*33+bar)+(i%4?-0.07:.14)));
  sound98(g,k,at+natural*((1+sin(i*9.21+k*3.48+bar))*.005+(k===3?.004:0)),amp*gain*[.124,.135,.199,.139,.046,.061,.103,.081][k],hit,sec*stretch,d,i);
  meters.push(amp)
 }
 if(o?.click98&&i%4===0)sound98(g,7,at,.074,i===0?2:1,.06,d,i);
 return meters
}
function audition98(d,k,key){
 init();if(!ctx||opt.muted||!d?.studio98||key<0)return;
 if(previewBus98?.song!==d){disconnect98(previewBus98);previewBus98=graph98(ctx,master,d)}
 sound98(previewBus98,k,ctx.currentTime,k===5?.052:.112,key,.32,d,0)
}
function wav98(buffer){
 const frames=buffer.length,hz=buffer.sampleRate,bytes=new ArrayBuffer(44+frames*4),dv=new DataView(bytes);
 const word=(i,s)=>{for(let j=0;j<s.length;j++)dv.setUint8(i+j,s.charCodeAt(j))},short=(i,n)=>dv.setUint16(i,n,true),long=(i,n)=>dv.setUint32(i,n,true);
 word(0,'RIFF');long(4,36+frames*4);word(8,'WAVEfmt ');long(16,16);short(20,1);short(22,2);long(24,hz);long(28,hz*4);short(32,4);short(34,16);word(36,'data');long(40,frames*4);
 for(let c=0;c<2;c++){const channel=buffer.getChannelData(c);for(let i=0;i<frames;i++)dv.setInt16(44+4*i+2*c,Math.round(cl(channel[i],-1,1)*32767),true)}
 return new Blob([bytes],{type:'audio/wav'})
}
async function bounce98(draft){
 if(bouncing98)return;bouncing98=true;
 const label=$('bounce98');if(label){label.disabled=true;label.textContent='Rendering…'}
 try{
  const d=readTune49(draft),n=d.studio98.seq.length*16,hz=32000,offline=new OfflineAudioContext(2,Math.ceil(hz*(n*15/d.bpm+2.3)),hz);
  const g=graph98(offline,offline.destination,d);let t=.032;
  for(let i=0;i<n;i++){schedule98(g,d,position98(d,i),t,.97);t+=tickLength98(d,i%16)}
  const out=await offline.startRendering();disconnect98(g);saveFile98(wav98(out),d.title,'wav');toast('Stereo WAV exported.');return out.length
 }catch{toast('Could not render this project. Try a shorter arrangement.')}finally{bouncing98=false;if(label){label.disabled=false;label.textContent='Export WAV'}}
}