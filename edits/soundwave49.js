const rotation49=new Map();
function resetRadio49(){rotation49.clear();Sound.reset()}
function broadcast49(n,off=0){
 const slot=Math.floor(now()*2)+off,key=n+':'+slot;
 if(rotation49.has(key))return rotation49.get(key);
 const index=n-1,b=fm49[index],take=mod(slot+G.seed+n,3);
 let info={song:tune49(index,take),label:b[0],by:b[3],title:b[14][take],art:index};
 if(mod(slot,3)===0){for(const id of G.house){
  const hit=artist49(id).cuts.find(t=>t.released&&t.fm===n&&t.until>=G.day);if(!hit||!G.people[id])continue;
  info={song:hit.song,label:b[0],by:artistName49(G.people[id]),title:hit.song.title,art:hit.song.genre};break
 }}
 if(rotation49.size>=32)rotation49.clear();rotation49.set(key,info);return info
}
function nowPlaying49(){const t=Sound.now();return t?t.label+' · '+t.title:'Radio off'}
function waveArt49(i,cut=0){
 const [,,g,,color]=fm49[i],uid=mod(i+cut,7);const x=18+uid*6,y=21+mod(2*uid,5)*5;
 return `<svg class="sleeve49" viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="90" height="90" fill="${color}"/><circle cx="${x}" cy="${y}" r="20" fill="#ffe7a8"/><path d="M-2 58 L19 30 L49 55 L73 32 L94 49 V94 H-2" fill="#23203b" opacity=".76"/><path d="M-1 66 Q29 58 52 42 T96 61 V92 H-1" fill="#171629"/>${Array.from({length:8},(_,k)=>`<path d="M0 ${68+k*3.7} Q29 ${60+k*3} 52 ${44+k*4} T95 ${63+k*4}" fill="none" stroke="${color}" stroke-width=".8"/>`).join('')}<text x="6" y="85" fill="#ffeac3" style="font:bold 7px monospace;letter-spacing:1px">${g.toUpperCase()}</text></svg>`
}
function refreshWave49(t,i,j){
 if(!['mixRoom','wavePlayer'].includes(current()?.id))return;
 const display=$('waveMeter49');if(!display||display.dataset.time===i+'_'+j)return;
 display.dataset.time=i+'_'+j;display.style.setProperty('--play',i);
 for(const v of display.querySelectorAll('.here49'))v.classList.remove('here49');
 if(display.dataset.block==null||+display.dataset.block===j)for(const v of display.querySelectorAll('[data-beat="'+i+'"]'))v.classList.add('here49');
 const tag=$('playing49');if(tag)tag.textContent=j?'Hook':'Verse'
}
function bindTransport49(){
 const el=$('trackTitle49');if(el)el.oninput=()=>{artist49().draft.title=el.value.slice(0,34);saveTimer=38};
 const alias=$('alias49');if(alias)alias.oninput=()=>{artist49().alias=alias.value.trim().slice(0,32);rotation49.clear();saveTimer=38}
}
function musicRecord49(o){
 const n=Sound.station(),info=Sound.now(),i=info?.art||0,b=fm49[i],t=info?.song;
 const tick=step=>{Sound.cycle(step);redraw(true)};
 const radio=n>0&&n!==9,active=!!n;
 return `<div class="wave-hero49" style="--album:${active?b[4]:'#838baf'}">${waveArt49(i)}<div class="wave-name49"><small>${radio?'FM '+b[1]+' · '+b[0]:active?info.label:'Soundwave FM'}</small><strong>${esc(info?.title||'Choose a station')}</strong><span>${esc(info?.by||'Live from Palmera City')}</span><div id="waveMeter49">${Array.from({length:16},(_,k)=>`<i data-beat="${k}" style="height:${t?5+((t.sections[0][0][k]+3)*13)%21:4}px"></i>`).join('')}</div></div></div><div class="wave-tools49">${btn('‹',()=>tick(-1),'small')}${btn(active?'Stop':'Tune in',()=>{Sound.listen(active?0:music49().liked[0]||1);redraw(true)},'primary grow',false,active?'pause':'music')}${btn('›',()=>tick(1),'small')}${range('Volume',music49().volume,0,100,1,v=>music49().volume=v)}</div>`+(opt.muted?btn('Unmute audio',()=>{opt.muted=false;Sound.init();Sound.volume();putSettings();redraw(true)},'fill small',false,'music'):'')+(radio?`<p class="next49">Up next at ${usClock44(mod(Math.floor(now()*2+1)/2,24))} · ${esc(broadcast49(n,1).title)}</p>`:'')
}
function musicSource49(o){return o.dash&&car()?CAR[car().type].n+' · Dash audio':o.pc?handUnit(true).model.n:o.stereo?'Stereo · '+L[p.lot].n:o.booth?'Palm FM · Studio A':handUnit().model.n+' · '+Math.floor(handUnit().data.charge)+'% battery'}
function studioRoute49(){
 if(atBooth49())return show('mixRoom',{booth:true});
 if(pcMusic49())return show('mixRoom');
 if(planOn('studio')&&handUnit().data.charge>=2)return show('mixRoom',{mobile:true});
 show('studioWhere49')
}
V.studioWhere49=()=>panel('Roomtone','Get studio access',`<div class="stack">${tile('pin','Palm FM · Free','Drop in during studio hours, 7 AM to 11 PM',()=>openMap('airwave'))}${tile('desktop','Computer · Roomtone','Install from Software on a home PC or a laptop',()=>canOpenPC()?show('computer',{shop:true}):openMap(homeId()))}${tile('phone','Wave Plus','Phone editor · $6 per city week. Record on a PC or at Palm FM.',()=>show('mobileExtras',{tab:'plans'}))}</div>`,btn('Back',back,'fill'),'narrow','music');
V.wavePlayer=o=>{
 const w=music49(),tab=o.tab||'tune',u=handUnit(),dash=o.dash&&car(),noPower=!dash&&!o.pc&&!o.stereo&&!o.booth&&u.data.charge<1;
 let b=musicRecord49(o);
 if(dash||car())b+=toggle('Link phone & car audio',w.link,v=>{if(v){w.station=Sound.station()}else if(Sound.station()<9)w.presets[car().id]=Sound.station();w.link=v;Sound.sync();redraw(true)})+`<p class="next49">${w.link?'The same music follows you on foot.':'Each car remembers its own station.'}</p>`;
 if(noPower)b+='<p>Charge the phone to listen.</p>';
 b+=tabs({tune:'Stations',stars:'Favorites',tracks:'Recordings'},tab,v=>{o.tab=v;redraw()});
 if(tab==='tracks')b+=myCuts49();else{
  b+='<div class="stations49">';let count=0;
  for(let n=1;n<=fm49.length;n++){
   const [name,mhz,style,by,col]=fm49[n-1],fav=w.liked.includes(n),s=broadcast49(n);if(tab==='stars'&&!fav)continue;count++;
   b+=`<div class="station49 ${Sound.station()===n?'active':''}" style="--fm:${col}"><button ${action(()=>{Sound.listen(n);redraw(true)})} ${noPower?'disabled':''}><i>${mhz}</i><span><strong>${name}</strong><small>${style} · ${esc(s.title)}</small></span></button><button aria-label="${fav?'Unfavorite':'Favorite'} ${name}" aria-pressed="${fav}" ${action(()=>mark43(w.liked,n,8))}>${ic('star',18)}</button></div>`
  }
  b+='</div>';if(!count)b+='<p>Tap a star in Stations to save a favorite.</p>'
 }
 return panel('Soundwave',esc(musicSource49(o)),b,btn('Back',back)+btn('Artist',()=>show('artist49'),'grow',false,'star')+btn('Studio',studioRoute49,'primary grow',false,'music'),'wave49','music')
};
function pattern49(o,d){
 const part=o.part||0,bank=o.bank||0,rows=d.sections[part],ids=Array.from({length:8},(_,n)=>n+8*bank);
 const beatGrid=rows.map((r,k)=>`<div class="line49" data-lane="${k}"><button class="channel49" aria-pressed="${!d.levels[k]}" ${action(()=>{d.levels[k]=d.levels[k]?0:[76,69,79,55,36][k];redraw(true)})}>${voices49[k]}</button>${ids.map(i=>{
  const on=k<2?r[i]>=0:r[i]===1,label=k<2?symbol49(r[i],d):on?'●':'·';
  return `<button class="pad49" data-beat="${i}" aria-label="${voices49[k]} ${i+1} · ${label}" aria-pressed="${on}" ${action(()=>{
   if(k<2){r[i]=r[i]>=7?-1:r[i]+1;if(r[i]>=0)Sound.sample(frequency49(r[i],d)*(k?.25:1))}else{r[i]=1-r[i];if(r[i])Sound.sample([0,0,74,177,523][k])}
   saveTimer=38;redraw(true)
  })}>${label}</button>`
 }).join('')}</div>`).join('');
 return `<div class="wave-row49">${tabs({0:'Verse',1:'Hook'},String(part),v=>{o.part=+v;redraw(true)})}${tabs({0:'1–8',1:'9–16'},String(bank),v=>{o.bank=+v;redraw(true)})}</div><div class="step49" id="waveMeter49" data-block="${part}"><div class="line49 ticks49"><span>STEP</span>${ids.map(i=>`<span data-beat="${i}">${i+1}</span>`).join('')}</div>${beatGrid}</div>`
}
V.mixRoom=o=>{
 const a=artist49(),d=a.draft,playingMix=Sound.station()===9&&!Sound.cut(),allowed=pcMusic49()||atBooth49();
 if(!allowed&&(!o.mobile||!planOn('studio')||handUnit().data.charge<1))return V.studioWhere49();
 const genre=Object.fromEntries(fm49.map((b,i)=>[i,b[2]]));
 const set=(k,v)=>{d[k]=v;saveTimer=38;redraw(true)};
 let b=`<div class="mixhead49">${waveArt49(d.genre)}<label><span>Working title</span><input id="trackTitle49" aria-label="Working title" maxlength="34" value="${esc(d.title)}"></label><strong id="playing49">${playingMix?'Verse':'Draft'}</strong></div>`;
 b+=pattern49(o,d)+`<div class="wave-row49">${btn(playingMix?'Stop':'Play mix',()=>{if(playingMix)Sound.listen(0);else Sound.mix();redraw(true)},'primary grow',false,playingMix?'pause':'music')}${btn('Copy to '+(o.part?'verse':'hook'),()=>{d.sections[o.part?0:1]=clone(d.sections[o.part||0]);redraw(true)},'small grow')}${btn('Clear',()=>{confirmBox('Clear this part?','The other section and finished recordings stay intact.',()=>{d.sections[o.part||0].forEach((r,k)=>r.fill(k<2?-1:0));back()},'Clear')},'small')}</div>`;
 b+='<p class="next49">Tap notes to cycle pitch or rest. Tap drums to toggle hits, or a row name to mute. Two bars of verse, then two of hook. Draft saves automatically.</p>';
 if(opt.muted)b+=btn('Unmute audio',()=>{opt.muted=false;Sound.init();Sound.volume();putSettings();redraw(true)},'small fill');
 b+=`<div class="cols keep">${select('Style',d.genre,genre,v=>set('genre',+v))}${select('Lead sound',d.voice,sounds49,v=>set('voice',v))}</div><div class="cols keep">${select('Key',d.key,keys49,v=>set('key',+v))}${select('Scale',d.minor,['Major','Minor'],v=>set('minor',+v))}</div>`;
 b+=`<div class="cols keep">${range('Tempo · BPM',d.bpm,62,166,1,v=>d.bpm=v)}${range('Swing %',d.swing,0,35,1,v=>d.swing=v)}</div><div class="actions">${btn('Load '+genre[d.genre]+' beat',()=>confirmBox('Load backing beat?','Replace the draft pattern, key and tempo. Your title and recordings stay intact.',()=>{Object.assign(d,tune49(d.genre,mod(a.sessions+d.genre,3)),{title:d.title});back()},'Load'),'small grow')}${btn(o.levels?'Close mixer':'Mix levels',()=>{o.levels=!o.levels;redraw(true)},'small grow')}</div>`;
 if(o.levels)b+=voices49.map((n,k)=>range(n,d.levels[k],0,100,1,v=>d.levels[k]=v)).join('');
 const reason=recordReason49();
 b+=`<div class="box"><b>Finish a master</b><p>${reason||'Record for one hour. License your mix for a fee and keep it in Recordings for release.'}</p></div>`;
 return panel('Roomtone',atBooth49()?'Palm FM · Studio A':o.mobile?'Wave Plus · Mobile':handUnit(true).model.n,b,btn('Back',back)+btn('My tracks',()=>show('artist49'),'grow')+btn('Record',makeCut49,'primary grow',!!reason,'music'),'wave49 studio49','music')
};
