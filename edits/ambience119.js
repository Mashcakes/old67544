// Two filtered channels share a short noise bed. Smooth transitions leave
// room for the score and dialogue; never start a loop for each world prop.
let air119=null;
function environment119(active,T){
 const tour=!playing&&!opt.classic&&!ui.length&&!reel.hold&&reel.town?.people?.me;
 const live=!!((active&&p&&G||tour)&&!opt.muted&&!document.hidden);
 if(!air119){
  if(!live)return;
  const n=ctx.sampleRate*3,b=ctx.createBuffer(1,n,ctx.sampleRate),data=b.getChannelData(0),r=rng(11844);
  for(let i=0;i<n;i++)data[i]=r(-1,1);
  const a=ctx.createBufferSource();a.buffer=b;a.loop=true;
  const layer=f=>{const filter=ctx.createBiquadFilter(),out=ctx.createGain();out.gain.value=0;filter.frequency.value=f;filter.type='bandpass';filter.Q.value=.66;a.connect(filter);filter.connect(out);out.connect(master);return {f:filter.frequency,g:out.gain}};
  air119={wave:layer(278),wash:layer(1581),tick:-1,bubble:0};a.start()
 }
 const a=air119;if(T-a.tick<.077&&a.live===live)return;a.tick=T;a.live=live;
 const dry=!live||tour||p.lot||isBroadcast43()||liveMatch(),inside=live&&p?.lot,task=inside?p.q?.[0]:null;
 const u=task?.elapsed/task?.total;
 const water=task?.elapsed&&(['washer'].includes(task.kind)||u>.157&&u<(task.kind==='shower2'?.405:.79)&&['shower','shower2','sink'].includes(task.kind));
 const depth=dry?0:surf?.depth||0,bay=tour&&live?.64*cl((seaward(tour)-381)/65,0,1):dry?0:cl((seaward(p)-381)/65,0,1),rain=!dry&&G.weather==='Rain';
 const wash=.5+.5*sin(worldTime*1.16+sin(worldTime*.52)),doors=p?.ride?.38:1;
 const tune=(track,f,g)=>{track.f.setTargetAtTime(f,T,.26);track.g.setTargetAtTime(g,T,.24)};
 tune(a.wave,depth?113:197+wash*151,depth?.12:doors*bay*(.088+.104*wash));
 tune(a.wash,water?2240:rain?2750:1520+wash*870,depth?0:water?.048:doors*((rain?.029:0)+bay*(.012+.037*wash)));
 if(depth>.66&&T>a.bubble){a.bubble=T+1.47+.27*sin(T*8);noise(.53,.051,644);note(262,373,.17,'sine',.026);note(342,536,.19,'sine',.013,.07)}
}
function foley119(k){
 if(k==='shutter'){noise(.076,.221,2483);note(669,236,.062,'triangle',.16);note(520,173,.062,'triangle',.099,.076)}
 else if(k==='countdown')note(1129,1054,.093,'sine',.082);
 else if(k==='flush123'){noise(.92,.116,402);noise(.527,.071,1036);note(157,62,.45,'sine',.074);note(86,114,.296,'sine',.047,.47)}
 else if(k==='tap123'){noise(.052,.074,2287);note(1234,830,.048,'triangle',.046);note(770,441,.063,'sine',.037,.099)}
 else if(k==='jar123'){note(719,448,.063,'triangle',.08);noise(.07,.041,1022)}
 else if(k==='cloth123'){noise(.319,.071,1721);noise(.154,.079,961)}
 else if(k==='step'&&p&&!p.ride){
  const scale=runAnim>.75?1.18:.94,heel=heelGain(p.f)>2,wood=!p.lot&&onPier(p),beach=!p.lot&&!wood&&seaward(p)>sandLine;
  const alt=1+.084*sin(walkPhase+worldTime*.19);
  if(beach){if(seaDistance(p)>.14){noise(.35,.126,1038*alt);noise(.2,.097,311)}else noise(.148,.088,725*alt)}
  else if(wood){noise(.14,.099,797*alt);note(142*alt,91,.114,'sine',.047*scale)}
  else{noise(heel?.067:.096,(heel?.092:.069)*scale,(heel?1738:p.lot?693:467)*alt);note((heel?208:117)*alt,59,.074,'sine',.034*scale);if(!p.lot&&G.weather==='Rain')noise(.123,.052,1097*alt)}
 }
 else if(k==='wash119'){noise(.58,.32,634);noise(.304,.182,2102);note(211,66,.18,'sine',.15)}
 else return false;return true
}