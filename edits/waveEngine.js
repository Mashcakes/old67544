if(!playing||!G?.modern?.audio||!p||document.hidden)return;
const bus=music49(),inCar=car(),view=current()?.id,show=p.q[0]?.live?.gig49;
if(driver!==p||ride!==(inCar?.id||0))switchSource(inCar);
if(!station&&!show||(!active&&!['wavePlayer','mixRoom','artist49','musicCut49'].includes(view))||isBroadcast43()||opt.muted||!bus.volume)return;
if(!show&&station===9&&personal&&!artist49().cuts.includes(personal)){listen(0);return}
const mode=show?'stage':station===9?'player':'radio';
if(source!==mode){beat=next=0;source=mode}
const info=show?{song:show,title:show.title}:currentSong();if(!info)return;
const d=info.song;
if(nowTitle!==info.title){nowTitle=info.title;beat=next=0;hudTimer=0}
// Look a fraction ahead on the audio clock, so frame rate and simulation
// speed changes do not detune or double the rhythm. Discard missed beats.
if(next<T-.18)next=T;
while(next<T+.063){
 const i=beat%16,part=Math.floor(beat/16)%4>=2?1:0;
 const sec=15/d.bpm,at=Math.max(0,next-T),volume=bus.volume*.01;
 const rows=d.sections[part],pit=rows[0][i],bass=rows[1][i],gain=(k,v)=>v*volume*d.levels[k]*.01;
 const wave=(v,register,dur,voice,amp,off=0)=>{const f=frequency49(v,d)*register;if(!amp)return;
  if(voice==='pluck'){note(f*1.01,f,dur,'triangle',amp,at+off);note(f*2,f*2,dur*.47,'sine',amp*.37,at+off)}
  else note(f,f,dur,voice,amp*(['square','sawtooth'].includes(voice)?.47:1),at+off)
 };
 if(pit>=0)wave(pit,1,sec*(rows[0][i+1]===-1?3.2:1.84),d.voice,gain(0,.138));
 if(bass>=0){wave(bass,.25,sec*3.8,'triangle',gain(1,.162));if(!(i%4))for(const h of [0,2,4])wave((bass+h)%7,.5,sec*5,'sine',gain(1,.031),h*.006)}
 if(rows[2][i])note(151,36,.18,'sine',gain(2,.237),at);
 if(rows[3][i]){rattle(at,.095,gain(3,.132),1480);note(198,126,.107,'triangle',gain(3,.083),at)}
 if(rows[4][i])rattle(at,i===14?.1:.047,gain(4,.081),7500);
 liveStep=i;livePart=part;beat++;next+=sec*(1+(i%2?-1:1)*d.swing*.01)
}
refreshWave49(info,liveStep,livePart)
}
let hiss=null,driver=null,ride=0,personal=null,source='',nowTitle='',liveStep=-1,livePart=0;
function rattle(delay,d,v,f){
 if(!v)return;if(!hiss){hiss=ctx.createBuffer(1,Math.round(ctx.sampleRate*.156),ctx.sampleRate);const a=hiss.getChannelData(0),r=rng(9139);for(let i=0;i<a.length;i++)a[i]=r()*2-1}
 let o=ctx.createBufferSource(),g=ctx.createGain(),q=ctx.createBiquadFilter(),t=ctx.currentTime+delay;
 q.type='bandpass';q.frequency.value=f;o.buffer=hiss;o.connect(q);q.connect(g);g.connect(master);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.00001,t+d);o.start(t);o.stop(t+d+.02)
}
function switchSource(c){
 const b=music49(),last=station;ride=c?.id||0;driver=p;station=ride&&!b.link?b.presets[ride]||0:b.station;
 if(last!==station){personal=null;next=beat=0}
}
function setMusic(n,cut=null){
 if(!G?.modern?.audio)return;const b=music49();if(driver!==p||ride!==(car()?.id||0))switchSource(car());
 station=n;personal=cut;if(ride&&n!==9)b.presets[ride]=n;if(!ride||b.link||n===9)b.station=n;
 net36().mixOn=n===9;beat=next=0;liveStep=-1;nowTitle='';saveTimer=38;hudTimer=0
}
function listen(n){setMusic(int(n,0,0,8))}
function currentSong(){
 if(!station||!p)return null;
 if(station===9){const d=personal?.song||artist49().draft;return {title:d.title,song:d,by:artistName49(p),label:personal?'My recordings':'Roomtone',art:d.genre}}
 return broadcast49(station)
}
const name=()=>station===9?personal?'My recordings':'Roomtone':names[station];
return {init,volume,play,tick,names,listen,sample(n){note(n,n,.24,'triangle',.135)},cycle(delta=1){listen(mod((station===9?0:station)+delta,names.length));return name()},name,station:()=>station,cut:()=>personal,now:currentSong,mix(cut){setMusic(9,cut)},sync(){switchSource(car())},reset(){personal=driver=null;station=next=beat=ride=0;nowTitle=source='';switchSource(car())}};
