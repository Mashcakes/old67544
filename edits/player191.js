// A viewing session can outlive several menus. Only serializable viewing
// preferences and the actual playhead belong in a saved game.
const dock191=new WeakMap();
function stream191(){const m=isBroadcast43();return m&&!m.filming&&!m.air100?m:null}
function held191(){const m=p?.q?.[0]?.live?.beacon;return m&&(m.paused191||m.drag191||m.menu191)}
function prepare191(m,o){
 const root=ui.findLast(u=>u.id==='beacon'),device=ui.findLast(u=>u.id===({phone:'phone',pc:'computer',tv:'screen82'})[m.device]);
 if(root===current()&&root){root.scroll=$('panel').scrollTop;stash83(root)}
 dock191.set(m,{device,root,lot:p.lot});
 m.view191=0;m.speed191=1;m.seconds191=m.lines?m.beats69*5.15:m.series?31:35;
 m.last191=realTime;m.awake191=realTime+4;m.menu191='';m.paused191=false;
 if(o.again190)m.alternate=ending56(m,false)
}
function interrupt191(m){
 const trouble=m.device==='tv'?fault114('tv')||(!setWorks100(closestFixture(smart82))?'TV unavailable.':''):m.device==='pc'&&!canOpenPC()?'Computer unavailable.':m.device==='phone'&&handUnit().data.charge<1?'Phone out of power.':'';
 if(!trouble)return false;
 stopScreen56();toast(trouble+' Your place was saved.');return true
}
function return191(m,k,auto=false){
 if(G.over||p.ward||G.heat||G.accident||p.q.length||ui.length)return;
 const origin=dock191.get(m),prior=origin?.device;
 // Re-open the same window and rail, not an orphaned detail modal.
 if(prior&&p.lot===origin.lot){
  if(m.device==='pc'&&canOpenPC()&&prior.arg.device83===G.modern.pc)ui.push(prior);
  else if(m.device==='tv'&&setWorks100(roomFurniture()[prior.arg.index]))ui.push(prior);
  else if(m.device==='phone')ui.push(prior)
 }
 const root=origin?.root||{id:'beacon',arg:{device:m.device,tab:'home'},scroll:0};
 ui.push(root);const f=program43(k);
 const play=auto&&k!==m.key&&viewer189().auto189&&!locked189(f)&&!playRestriction43(m)&&!skipRisks(f.minutes/60).length&&progress189(f)<.999;
 show('program43',{device:m.device,key:k,up191:play?{title:details189(m)[0],seconds:7}:null})
}
function upNext191(o,f){
 return `<div id="up191"><span><b>Up next · <time>7</time>s</b> ${esc(details189(f)[0])}</span>${button190('Play now','play',()=>play190(o,f),'play190')}${button190('Cancel','',()=>{o.up191=null;redraw()})}</div>`
}
function countdown191(u){
 const el=$('up191'),o=u.arg,row=o.up191;
 if(!row)return;let last=performance.now();
 const stop=()=>{if(o.up191===row)o.up191=null;el.remove()};
 // A different menu, a hidden tab, or browsing details cannot silently
 // advance the world. Autoplay uses the very same gates as a manual Play.
 const tick=()=>{
  if(!el.isConnected||u!==current()||o.up191!==row){if(!el.isConnected&&o.up191===row&&!$('up191'))stop();return}
  if(document.hidden||!viewer189().auto189||G.over)return stop();
  const nowMs=performance.now();if(rate)row.seconds-=Math.min(.43,(nowMs-last)/1000);last=nowMs;
  el.querySelector('time').textContent=Math.max(0,Math.ceil(row.seconds));
  if(row.seconds>0)return setTimeout(tick,150);
  const f=program43(o.key);stop();if(!locked189(f)&&!playRestriction43(o)&&!skipRisks(f.minutes/60).length)play190(o,f)
 };
 setTimeout(tick,150)
}
$('panel').addEventListener('click',e=>{
 const o=current()?.arg;if(!o?.up191)return;
 o.up191=null;if(!e.target.closest('#up191'))$('up191')?.remove()
},true);
function steer191(m,at){
 if(m!==stream191())return;
 const q=p.q[0];settleTime56(q);
 if(m!==stream191()||G.over||p.ward||G.heat)return;
 // Settle the watched segment, then begin a new segment at the requested
 // frame. A seek itself never runs the clock, consumes power or gives fun.
 m.start=m.at=cl(at,0,.998);m.burn=0;m.lastFrame=undefined;m.zoom=undefined;
 q.live.passed=0;q.elapsed=1e-8;q.total=Math.max(.15,m.seconds191*(1-m.start));q.duration=m.minutes/60*(1-m.start);
 viewer189().progress[m.key]=m.at;saveTimer=38;hudTimer=0;Sound.refresh132();wake191(m);broadcastHUD43()
}
function wake191(m){if(!m)return;m.awake191=realTime+3.7;$('broadcast43').classList.remove('quiet191')}
// This drawer belongs to the active reel. Browsing seasons doesn't end a
// viewing session, advance the city, or move the queue to a different seat.
function episodes195(m){
 const s=m.season195,n=seasonCount189(m),rows=seasonList189(m,s);
 const nav=(dir,title,off)=>`<button aria-label="${title} season" data-key="${dir}195" ${off?'disabled':''}>${icon190(dir,17)}</button>`;
 return `<section class="menu191 series195" role="dialog" aria-label="Episodes"><div><h2>${esc(name189(m))}</h2><button aria-label="Close episodes" data-key="episodes191">${ic('close',19)}</button></div>
  <header>${n>1?nav('prev','Previous',!s):''}<b>Season ${s+1}</b>${n>1?nav('next','Next',s+1>=n):''}<small>${rows.length} episodes</small></header><section>${rows.map(f=>{
   const [name,info]=details189(f),here=m.key===f.key,ready=available189(f.key),pos=progress189(f);
   const status=here?'Now playing':!ready?'Day '+f.release:locked189(f)?'Beacon+':pos>=.999?'Watched':pos?Math.ceil(f.minutes*(1-pos))+'m left':f.minutes+'m';
   return `<button data-key="pick195_${f.ep}" ${ready?'':'disabled'} ${here?'aria-current="true"':''}><span>${art190(still190(f))}${icon190(!ready?'clock':here?'sound':locked189(f)?'lock':'play',16)}${meter190(f)}</span><div><b>${f.ep+1}. ${esc(name)}</b><small>${esc(info)}</small><em>${status}</em></div></button>`
  }).join('')}</section></section>`
}
function change195(m,k){
 if(!m.series||!available189(k)||k===m.key)return;
 const f=program43(k);stopScreen56();return191(m,k);
 if(current()?.id==='program43'&&current().arg.key===k&&!locked189(f))play190(current().arg,f)
}
function streamKey191(m,k){
 if(!m||m!==stream191()||ui.length)return true;
 wake191(m);const w=viewer189(),voice=m.series?'series':'film';
 if(k==='x'){
  stopScreen56();return191(m,m.key);return true
 }
 if(k==='episodes191'&&m.series){
  m.menu191=m.menu191==='episodes'?'':'episodes';m.season195=season189(m);broadcastHUD43();return true
 }
 if(m.menu191==='episodes'){
  if(k==='prev195'||k==='next195')m.season195=cl(m.season195+(k==='prev195'?-1:1),0,seasonCount189(m)-1);
  if(/^pick195_[0-4]$/.test(k)){
   const target=seasonList189(m,m.season195)[Number(k.at(-1))];
   if(target&&target.key!==m.key){change195(m,target.key);return true}
   m.menu191=''
  }
  broadcastHUD43();return true
 }
 if(k===' '){m.finish191=true;skipStep();return true}
 if(k==='next191'){change195(m,next69(m));return true}
 if(k==='pause191'||k==='k'){
  if(!rate){rate=1;m.paused191=false}else m.paused191=!m.paused191;
  m.menu191=''
 }
 if(k==='arrowleft'||k==='arrowright'){
  const n=m.beats69||6,at=Math.floor(m.at*n)+(k==='arrowleft'?-1:1);
  steer191(m,cl(at,0,n-1)/n);return true
 }
 if(k==='speed191'){const steps=[.8,1,1.25,1.5];m.speed191=steps[(steps.indexOf(m.speed191)+1)%steps.length]}
 if(k==='v'||k==='c'){m.angle=!m.angle;m.zoom=undefined}
 if(k==='e'){w.subtitles=!w.subtitles;saveTimer=38}
 if(k==='options191')m.menu191=m.menu191?'':'options';
 if(k==='voice191')toggle132(voice,!opt.voices132[voice]);
 if(k==='large191'){w.large189=!w.large189;w.subtitles=true;saveTimer=38}
 if(k==='score191'){w.score189=!w.score189;saveTimer=38}
 if(k==='auto191'){w.auto189=!w.auto189;saveTimer=38}
 if(k==='r'&&m.at<cutAt69(m)){m.alternate=!m.alternate;w.endings[m.key]=m.alternate;saveTimer=38}
 hudTimer=0;broadcastHUD43();return true
}
function duration191(seconds){const t=Math.max(0,Math.floor(seconds)),mins=Math.floor(t/60);return (mins>=60?Math.floor(mins/60)+':'+String(mins%60).padStart(2,'0'):mins)+':'+String(t%60).padStart(2,'0')}
function menu191(m,voice){
 const w=viewer189(),row=(id,label,on)=>`<button data-key="${id}" role="switch" aria-checked="${on}">${label}<i>${on?ic('check',16):''}</i></button>`;
 return `<div class="menu191"><div><b>Playback</b><button aria-label="Done" data-key="options191">${ic('close',19)}</button></div>${row('voice191','English voices',opt.voices132[voice])}${opt.muted||!opt.volume||!opt.voiceLevel132?'<small>Game sound or voice volume muted</small>':''}${row('e','English subtitles',w.subtitles)}${row('large191','Large subtitles',w.large189)}${row('score191','Original score',w.score189)}${m.series?row('auto191','Autoplay next episode',w.auto189):''}<small>Voice changes apply to all ${m.series?'series':'movies'}.</small></div>`
}
function player191(el,m){
 const c=cue43(m),w=viewer189(),voice=m.series?'series':'film',paused=m.paused191||!rate,still=held191()||!rate,choose=m.at<cutAt69(m);
 const hash=['vod',m.key,m.angle,m.alternate,choose,m.speed191,m.menu191,m.season195,w.subtitles,w.large189,w.auto189,w.score189,!!opt.voices132[voice],paused].join('/');el.hidden=false;
 if(el.last!==hash&&!m.drag191){
  const active=el.contains(document.activeElement)?document.activeElement.dataset.key:null;
  el.last=hash;el.className='vod191';
  const tool=(key,icon,title,label='',extra='')=>`<button type="button" data-key="${key}" title="${esc(title)}" aria-label="${esc(title)}" ${extra}>${icon?icon190(icon,21):''}${label?`<span>${esc(label)}</span>`:''}</button>`;
  const ep=m.series?`${sequence189(m)} · ${details189(m)[0]}`:m.d[1],next=m.series?next69(m):m.key;
  const out=tool('x','prev','Leave'),headline=`<div class="now191"><b>${esc(name189(m))}</b><small>${esc(ep)}</small></div>`;
  el.innerHTML=`<div class="top191">${out}${symbol190(24)}${headline}${m.series?tool('episodes191','stack','Episodes','Episodes'):''}${tool('options191','gear','Playback settings')}</div>
   <div class="middle191">${tool('arrowleft','prev','Previous line')}${tool('pause191',paused?'play':'pause',paused?'Play':'Pause')}${tool('arrowright','next','Next line')}</div>
   <div class="low191"><div class="sub191${w.large189?' big191':''}"${!w.subtitles?' hidden':''}><span><b></b> <em></em></span></div>
    <div class="deck191"><div class="seek191"><time></time><input aria-label="Playback position" type="range" min="0" max="1000" value="${Math.round(1000*m.at)}" step="1"><span>${duration191(m.minutes*60)}</span></div>
     <div class="buttons191">${tool('e','cc','Subtitles','',`aria-pressed="${w.subtitles}"`)}${tool('speed191','','Playback speed',m.speed191+'×')}${tool('v','camera',m.angle?'Director view':'Close-up',m.angle?'Director':'Close-up')}${choose?tool('r','','Change ending','Ending '+(m.alternate?'B':'A')):''}<i></i>${tool(' ','','Finish','Finish')}${next!==m.key?tool('next191','next','Next episode','Next'):''}</div>
    </div></div>${m.menu191==='episodes'?episodes195(m):m.menu191?menu191(m,voice):''}`;
  const menu=el.querySelector('.menu191');
  for(const node of el.querySelectorAll('.top191,.low191,.middle191'))node.inert=!!menu;
  if(menu){
   const choice=menu.querySelector('button[aria-current]')||menu.querySelector('button[data-key^="pick195_"]:not(:disabled)')||menu.querySelector('button');
   if(active)choice.focus({preventScroll:true});choice.scrollIntoView({block:'nearest'})
  }else if(active)(el.querySelector(`[data-key="${active}"]`)||el.querySelector('[data-key="episodes191"]'))?.focus({preventScroll:true});
  const range=el.querySelector('input');
  range.onpointerdown=()=>{m.drag191=true;wake191(m)};
  range.oninput=()=>{m.drag191=true;set191(el,m,range.value/1000)};
  range.onchange=()=>{m.drag191=false;steer191(m,range.value/1000)};
  range.onpointercancel=range.onblur=()=>{m.drag191=false};
  range.onpointerup=()=>{if(m.drag191)range.onchange()}
 }
 const line=el.querySelector('.sub191');if(!line)return;
 const actor=m.actors[c.i].name.split(' ')[0];if(line.querySelector('em').textContent!==c.line){line.querySelector('em').textContent=c.line;line.querySelector('b').textContent=actor}
 if(!m.drag191)set191(el,m,m.at);
 el.classList.toggle('hold191',!!paused);el.classList.toggle('quiet191',!still&&m.awake191<realTime&&!el.matches(':has(:focus-visible)'));
}
function set191(el,m,at){
 const bar=el.querySelector('input'),pos=duration191(m.minutes*60*at);if(!bar)return;
 if(!m.drag191)bar.value=Math.round(at*1000);bar.style.setProperty('--at',at*100+'%');bar.setAttribute('aria-valuetext',pos);el.querySelector('time').textContent=pos
}
$('broadcast43').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')wake191(stream191())});
$('broadcast43').addEventListener('click',e=>{
 const m=stream191();if(!m||ui.length||e.target.closest('button,input,.menu191'))return;
 if(m.menu191)return streamKey191(m,m.menu191==='episodes'?'episodes191':'options191');
 if($('broadcast43').classList.contains('quiet191')||held191())wake191(m);else{m.awake191=0;broadcastHUD43()}
});
document.addEventListener('keydown',e=>{
 if(!playing||ui.length||e.ctrlKey||e.metaKey||e.altKey)return;
 const m=stream191();if(!m)return;wake191(m);
 if(m.menu191){
  const drawer=m.menu191==='episodes',buttons=[...$('broadcast43').querySelectorAll('.menu191 button:not(:disabled)')];
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();return streamKey191(m,drawer?'episodes191':'options191')}
  if(['ArrowUp','ArrowDown','Tab'].includes(e.key)){
   e.preventDefault();e.stopImmediatePropagation();const dir=e.key==='ArrowUp'||e.shiftKey?-1:1;
   buttons[mod(buttons.indexOf(document.activeElement)+dir,buttons.length)]?.focus();return
  }
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();e.stopImmediatePropagation();if(drawer&&!e.repeat)streamKey191(m,e.key==='ArrowLeft'?'prev195':'next195');return
  }
  if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat&&buttons.includes(e.target))e.target.click();return}
 }
 if(e.key==='Enter'&&e.target.closest('button')){e.stopImmediatePropagation();return}
 if(e.key==='Enter'||e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)streamKey191(m,e.key==='Enter'?'pause191':e.key.toLowerCase())
 }
},true);
