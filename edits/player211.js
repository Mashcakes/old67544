const label211=()=>!Sound.station()?'Tune in':Sound.output().manual?'Resume':'Pause';
function command211(key){
 const n=Sound.station(),s=Sound.output();
 if(key==='stop')Sound.listen(0);
 else if(key==='toggle'||key==='play'||key==='pause'){
  if(n)Sound.pause(key==='toggle'?undefined:key==='pause');else if(key!=='pause')Sound.listen(music49().liked[0]||1)
 }else if(n===9){
  const list=artist49().cuts,i=list.indexOf(Sound.cut());
  if(!list.length||key===-1&&Sound.position211()>.14)Sound.transport211(0);
  else Sound.mix(list[mod(i<0?(key<0?-1:0):i+key,list.length)])
 }else{
  const order=dial81.slice(1);Sound.listen(order[mod((n?order.indexOf(n):key===1?-1:0)+key,order.length)])
 }
 if(s.busy&&key==='toggle'&&Sound.station()&&!Sound.output().manual)toast('Playback will resume after this activity.');
 if(ui.length)redraw(true);hudTimer=0
}
function stamp211(d){
 const el=$('progress211');if(!el||document.activeElement===el&&el.matches(':active'))return;
 const f=Sound.position211(),duration=(d.studio98?.seq.length||4)*240/d.bpm;
 el.value=Math.round(f*1000);$('time211').textContent=duration191(f*duration);
 el.setAttribute('aria-valuetext',duration191(f*duration)+' of '+duration191(duration))
}
function mini211(){
 const n=Sound.station();if(!n)return '';
 const info=Sound.now(),o=Sound.output(),status=o.busy||o.pause||audioNames80[o.out],label=label211();
 return `<div class="mini211"><button ${action(()=>show('wavePlayer',{phone:true}))}>${waveArt49(info.art)}<span><b id="track211">${esc(info.title)}</b><small>${esc(status)}</small></span></button><button aria-label="${label}" ${action(()=>command211('toggle'))}>${ic(label==='Pause'?'pause':'play',19)}</button><button aria-label="Next ${n===9?'recording':'station'}" ${action(()=>command211(1))}>${icon190('next',20)}</button></div>`
}
function musicRecord49(o){
 const state=Sound.output(),n=Sound.station(),info=Sound.now(),i=info?.art||0,b=i===8?talkBand81:fm49[i],t=info?.song;
 const radio=n&&n!==9,paused=state.manual,label=label211(),noPower=deadPhone80(o)&&!state.stage&&!state.out.match(/stereo|tv|pc|booth/),device=audioNames80[state.out];
 const step=dir=>`<button type="button" class="skip211" aria-label="${dir<0?'Previous':'Next'} ${n===9?'recording':'station'}" ${action(()=>command211(dir))} ${noPower?'disabled':''}>${icon190(dir<0?'prev':'next',22)}</button>`;
 const f=Sound.position211(),duration=t?(t.studio98?.seq.length||4)*240/t.bpm:0;
 const progress=n===9?`<div class="progress211"><span id="time211">${duration191(f*duration)}</span><input id="progress211" aria-label="Playback position" type="range" min="0" max="1000" value="${Math.round(f*1000)}" ${change(v=>Sound.transport211(v*.001))}><span>${duration191(duration)}</span></div>`:'';
 const flag=paused||state.busy||(n===9?'Loop':n===10?'On air':n?'Live FM':'Off');
 const vol=music49().volume;
 return `<div class="disc211" style="--album:${n?b[4]:'#a08bc3'}"><div class="station211"><span>${ic(radio?'radio':'music',15)} ${radio?b[1]+' · '+b[0]:n?info.label:'Soundwave FM'}</span><b class="${n&&!state.pause?'on211':''}">${esc(flag)}</b></div>
 <div class="wave-hero49">${waveArt49(i)}<div class="wave-name49"><strong>${esc(info?.title||'Choose a station')}</strong><span>${esc(info?.by||'Music & talk in Palmera')}</span><div id="waveMeter49">${Array.from({length:16},(_,k)=>`<i data-beat="${k}" style="height:${t?5+((t.sections[0][0][k]+3)*13)%21:4}px"></i>`).join('')}</div></div></div>
 ${progress}<div class="controls211">${step(-1)}<button class="start211" ${action(()=>command211('toggle'))} ${noPower&&label!=='Pause'?'disabled':''}>${ic(label==='Pause'?'pause':'play',19)}${label}</button>${step(1)}</div>
 <div class="level211"><button aria-label="${vol?'Mute music':'Unmute music'}" ${action(()=>{const w=music49();if(vol)o.previous211=vol;w.volume=vol?0:o.previous211||70;saveTimer=38;redraw(true)})}>${ic('sound',18)}${vol?'':'×'}</button>${range('Volume',vol,0,100,1,v=>{music49().volume=v;saveTimer=38})}</div></div>`+
 (opt.muted||!opt.volume?btn('Unmute audio',()=>{opt.muted=false;opt.volume||=.48;Sound.init();Sound.volume();putSettings();redraw(true)},'fill small',false,'music'):'')+
 (state.busy?`<p class="next49">${esc(device)} · ${esc(state.busy)}. ${paused?'Paused by you.':'Resumes automatically.'}</p>`:'')+(radio?nowOnAir81(n):'')
}
document.addEventListener('keydown',e=>{
 const k={MediaPlayPause:'toggle',MediaPlay:'play',MediaPause:'pause',MediaTrackNext:1,MediaTrackPrevious:-1,MediaStop:'stop'}[e.key];
 if(!k||!playing||G?.over||!p||e.repeat||isBroadcast43()||royalGate.open)return;
 e.preventDefault();Sound.init();command211(k)
});
