let musicIn80,treble80,bottom80,fader80,mode80='',dock80=null,hold80=null,stage80=null,ears80='',quiet80=0,click80=-1;
function monitorBus80(){
 musicIn80=ctx.createGain();musicIn80.channelCount=1;musicIn80.channelCountMode='explicit';
 bottom80=ctx.createBiquadFilter();bottom80.type='highpass';bottom80.Q.value=.78;
 treble80=ctx.createBiquadFilter();treble80.type='lowpass';treble80.Q.value=.67;
 fader80=ctx.createGain();fader80.gain.value=0;
 musicIn80.connect(bottom80);bottom80.connect(treble80);treble80.connect(fader80);fader80.connect(master)
}
const tone80=(f,end,len,voice,amp,delay)=>note(f,end,len,voice,amp,delay,musicIn80);
function mixOutput80(output){
 if(!ctx||mode80===output)return;mode80=output;
 const t=ctx.currentTime,small=output==='phone';
 bottom80.frequency.setTargetAtTime(small?475:22,t,.012);treble80.frequency.setTargetAtTime(small?3390:17600,t,.014);
 fader80.gain.setTargetAtTime(!output?0:small?.51:output==='dash'?.91:1,t,.014)
}
function motor80(c,t,active){
 const on=active&&c&&c.hp>0&&c.fuel>0&&!footPowered(c)&&!(driving?.id===c.id&&driving.off),s=abs(c?.s||0),ev=on&&electric(c),gear=driving?.id===c?.id&&driving?.gearNum||Math.max(1,Math.floor(s/6));
 const freq=ev?88+s*5.4:(c&&motorCycle(c)?77:42+(c?.type||0)%6*1.8)+s*6.3/Math.max(1,gear*.68);
 const type=ev?'sine':'sawtooth';if(engine.type!==type)engine.type=type;
 eg.gain.setTargetAtTime(on?(ev?.009+.0007*s:.046+.0014*s):0,t,.075);engine.frequency.setTargetAtTime(freq,t,.082);
 const signal=active&&c&&(c.hazards||blinking(c));if(!signal){click80=-1;return}
 const pulse=Number(mod(realTime,.8)<.44);if(pulse===click80)return;click80=pulse;
 note(pulse?1120:815,pulse?607:507,.047,'triangle',.042);noise(.033,.042,1750)
}
function switchSource(c){
 const b=music49(),last=station,prev=ride,changed=driver!==p;
 ride=c?.id||0;driver=p;const gear=wornAudio80();
 if(changed){dock80=null;ears80=gear;stage80=hold80=null}
 if(ride){dock80=null;if(!prev&&b.paused80==='Left vehicle')b.paused80=''}
 station=ride&&!b.link?b.presets[ride]||0:b.station;
 if(!changed&&prev&&!ride&&station&&!gear&&!b.paused80){b.paused80='Left vehicle';toast('Music paused · left vehicle')}
 if(changed||last!==station){personal=station===9&&b.owner80===p.id?artist49().cuts.find(t=>t.id===b.record80)||null:null;next=beat=0;nowTitle=''}
 hudTimer=0
}
function setMusic(n,cut=null){
 if(!G?.modern?.audio||!p)return;const b=music49(),c=car();if(driver!==p||ride!==(c?.id||0))switchSource(c);
 dock80=n&&!ride?deviceDock80():null;
 if(n&&!ride&&!dock80&&handUnit().data.charge<1)return toast('Charge your phone first.');
 if(n&&!ctx)init();station=n;personal=cut;b.paused80='';ears80=wornAudio80();
 if(ride&&n!==9)b.presets[ride]=n;
 if(!ride||b.link||n===9){b.station=n;b.record80=cut?.id||0;b.owner80=p.id}
 net36().mixOn=n===9;beat=next=0;liveStep=-1;nowTitle='';saveTimer=38;hudTimer=0;quiet80=0;
 if(!station&&!stage80)mixOutput80('')
}
function pause80(on){
 const b=music49();if(!station)return;
 const pause=on??!b.paused80;
 if(!pause&&!ride&&!dock80&&handUnit().data.charge<1)return toast('Charge your phone first.');
 b.paused80=pause?'Paused':'';if(!pause){init();ears80=wornAudio80();if(!ride)dock80=deviceDock80()}
 if(pause&&!stage80)mixOutput80('');hudTimer=0;saveTimer=38
}
// A stage, stereo or TV is never a saved FM preset. Capture the playhead
// once, not on every frame; an interrupted set exits via this same path.
function poll80(c){
 if(driver!==p||ride!==(c?.id||0))switchSource(c);
 const b=music49(),gear=wornAudio80(),q=p.q[0],v=q?.live;
 if(dock80&&dock80.lot!==p.lot){dock80=null;if(station&&!gear&&!ride&&!b.paused80)b.paused80='Left room'}
 const portable=!ride&&!dock80;
 if(ears80&&!gear&&portable&&station&&!b.paused80){b.paused80='Disconnected';toast('Music paused · headphones off');hudTimer=0;saveTimer=38}
 ears80=gear;
 if(station&&portable&&handUnit().data.charge<1&&!b.paused80)b.paused80='Out of power';
 const live=v?.gig49||v?.fm80&&broadcast49(v.fm80).song||G.party?.theme==='music'&&p.lot===homeId()&&!dialogue&&broadcast49(4).song||null;
 if(stage80!==live){
  if(!stage80)hold80={beat,source,title:nowTitle,station,personal};
  if(!live&&hold80&&station===hold80.station&&personal===hold80.personal){beat=hold80.beat;source=hold80.source;nowTitle=hold80.title}
  else{beat=0;source=nowTitle=''}
  if(!live)hold80=null;next=0;stage80=live;hudTimer=0
 }
 const busy=dialogue||currentHands()==='dial'||q?.partner||v?.remote&&!v?.waitingPlan||v?.chaptersLive?'In conversation':v?.job||v?.category==='shift'||v?.category==='floorWork'?'At work':v?.beacon||v?.fixturePlay||q?.kind==='tv'?'Watching':v?.category==='practicum'||v?.category==='lesson'?'In class':'';
 const pause=live?(v?.gig49?'':busy):station&&(b.paused80||busy)||'';
 return {pause,portable,stage:live,out:live?'stage':ride?'dash':dock80?.out||gear||'phone'}
}