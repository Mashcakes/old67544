const orderTrack98=['Lead','Bass','Kick','Snare','Hi-hats','Chords','Countermelody','Percussion'];
const viewNames98={arrange:'Arrange',piano:'Piano roll',drums:'Beats',mixer:'Mixer',create:'Compose',files:'Files'};
const onDesk98=()=>Sound.station()===9&&!Sound.cut()&&!music49().paused80;
function saveFile98(blob,title,ext){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=(title.replace(/[^a-z0-9_ -]/gi,'').trim()||'Roomtone')+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),8000)}
function history98(o,d){const u=o.past98??=[];u.push(clone(d));if(u.length>22)u.shift();o.future98=[];saveTimer=38}
function change98(o,run,persist=true){const d=artist49().draft;if(persist)history98(o,d);run(d,d.studio98);saveTimer=38;redraw(true)}
function recall98(o,redo){const from=redo?'future98':'past98',to=redo?'past98':'future98';if(!o[from]?.length)return;const a=artist49();(o[to]??=[]).push(a.draft);a.draft=o[from].pop();saveTimer=38;redraw(true)}
function deskState98(o,d){
 o.view98=valid(o.view98,Object.keys(viewNames98),'arrange');o.part=int(o.part,0,0,5);o.bar=int(o.bar,0,0,d.studio98.seq.length-1);o.k=int(o.k,0,0,7);o.slot=int(o.slot,0,0,15);
 o.focus98??=0;o.page98??=0;o.amount98??=54;
 if(o.view98==='piano'&&!pitched98(o.k))o.k=0;if(o.view98==='drums'&&pitched98(o.k))o.k=2;
 o.page98=cl(o.page98,0,Math.floor((d.studio98.seq.length-1)/8))
}
function goDesk98(o,tab){o.view98=tab;if(tab!=='piano'&&tab!=='drums')o.arm98=false;redraw()}
function point98(o,d,bar){o.bar=bar;o.page98=bar>>3;o.part=d.studio98.seq[bar];o.loop=false;o.slot=0;if(onDesk98())Sound.seek98(bar*16)}
function clip98(o,d,b){o.part=b;o.loop=true;o.slot=0;const j=d.studio98.seq.indexOf(b);if(j!==-1){o.bar=j;o.page98=j>>3}if(onDesk98())Sound.seek98(0);redraw(true)}
function showBeat98(d,o,pos,levels){
 const root=$('roll98');if(!root)return;
 o.live98=pos;const v=d.studio98,stamp=$('pos98');if(stamp)stamp.textContent=(o.loop?clips98[pos.part].slice(0,3):String(pos.bar+1).padStart(2,0))+'.'+(1+(pos.i>>2))+'.'+(1+pos.i%4);
 for(const el of root.querySelectorAll('.needle98'))el.classList.remove('needle98');
 if(!o.loop)for(const el of root.querySelectorAll('[data-bar98="'+pos.bar+'"]'))el.classList.add('needle98');
 if(pos.part===o.part)for(const el of root.querySelectorAll('[data-step98="'+pos.i+'"]'))el.classList.add('needle98');
 for(const e of root.querySelectorAll('[data-meter98]')){const k=+e.dataset.meter98;const value=k===8?Math.max(...levels)*v.volume/83:levels[k];e.style.setProperty('--amp',cl(value+.017,0,1))}
}
function button98(label,fn,cls='',disabled=false,title=''){return `<button class="key98 ${cls}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''} ${disabled?'disabled':''} ${action(fn)}>${label}</button>`}
function launch98(o){
 if(onDesk98()){Sound.pause(true);o.arm98=false}
 else{
  if(opt.muted){opt.muted=false;Sound.init();Sound.volume();putSettings()}
  if(!music49().volume)music49().volume=65;
  if(Sound.station()===9&&!Sound.cut()&&music49().paused80)Sound.pause(false);
  else{Sound.mix();Sound.seek98(o.loop?0:o.bar*16)}
 }
 redraw(true)
}
function placeNote98(o,k,i,n,play=true){
 const d=artist49().draft,b=o.part,old=d.sections[b][k][i];history98(o,d);o.slot=i;o.k=k;
 const v=pitched98(k)?n:mod(old+1,3);d.sections[b][k][i]=v;
 if(v===off98(k))delete d.studio98.edits[ident98(b,k,i)];else if(play)Sound.audition98(d,k,v);
 redraw(true)
}
function tap98(o,k,n){
 const d=artist49().draft;Sound.audition98(d,k,n);
 if(!o.arm98)return;
 const playing=onDesk98()&&o.live98,i=playing?playing.i:o.slot;if(playing)o.part=playing.part;
 history98(o,d);d.sections[o.part][k][i]=n;o.k=k;o.slot=(i+1)%16;redraw(true)
}
function menu98(o,d){
 const play=onDesk98();
 const c=(title,icon,fn,on=false,disabled=false)=>button98(icon,fn,on?'lit98':'',disabled,title);
 const body=`<div class="transport98"><div class="dawBrand98"><i>${[6,11,17,24,10,19,13].map(v=>`<b style="height:${v}px"></b>`).join('')}</i><input id="trackTitle49" aria-label="Working title" type="text" maxlength="34" value="${esc(d.title)}"></div><div class="keys98">${c('To beginning','|◀',()=>{o.bar=0;o.slot=0;o.page98=0;if(!o.loop)o.part=d.studio98.seq[0];if(play)Sound.seek98(0);redraw(true)})}${c(play?'Pause mix':'Play mix',play?ic('pause',17):ic('play',17),()=>launch98(o),play)}${c('Stop mix','<i class="stop98"></i>',()=>{o.arm98=false;o.live98=null;o.bar=0;o.slot=0;if(!o.loop)o.part=d.studio98.seq[0];if(Sound.station()===9&&!Sound.cut())Sound.listen(0);redraw(true)})}${c('Loop selected clip','⟳',()=>{o.loop=!o.loop;if(play)Sound.seek98(o.loop?0:o.bar*16);redraw(true)},o.loop)}${c('Metronome','♩',()=>{o.click98=!o.click98;redraw(true)},o.click98)}</div><div class="lcd98"><strong id="pos98">${o.loop?clips98[o.part].slice(0,3):String(o.bar+1).padStart(2,'0')}.1.1</strong><label><input id="bpm98" type="number" aria-label="Tempo BPM" min="62" max="166" value="${d.bpm}"> BPM</label><span>${keys49[d.key]} ${d.minor?'min':'maj'}</span><i class="level98" data-meter98="8"></i></div><div class="keys98 undo98">${c('Undo','↶',()=>recall98(o,false),false,!o.past98?.length)}${c('Redo','↷',()=>recall98(o,true),false,!o.future98?.length)}</div></div>`;
 return body+`<nav class="tabs98" aria-label="Roomtone workspaces">${Object.entries(viewNames98).map(([k,label])=>`<button ${action(()=>goDesk98(o,k))} aria-pressed="${o.view98===k}">${label}</button>`).join('')}</nav>`
}
function bindDesk98(o){
 const d=artist49().draft;
 $('bpm98').onchange=e=>change98(o,d=>{d.bpm=int(e.target.value,d.bpm,62,166)});
 const input=$('projectInput98');if(input)input.onchange=async e=>{
  const f=e.target.files?.[0];if(!f)return;
  try{if(f.size>120000)throw Error();const raw=JSON.parse(await f.text());if(!raw?.studio98||!Array.isArray(raw.sections)||!raw.sections.length)throw Error();
   if(current()?.arg===o)load98(o,readTune49(raw))
  }catch{toast('Choose a Roomtone project file under 120 KB.')}finally{input.value=''}
 };
 for(const el of $('roll98').querySelectorAll('input[type=range]')){
  el.addEventListener('pointerdown',()=>history98(o,d));el.addEventListener('change',()=>redraw(true))
 }
 let source=null;
 for(const el of $('roll98').querySelectorAll('[draggable=true]')){
  el.ondragstart=e=>{source=+el.dataset.pair;e.dataTransfer.setData('text/plain','bar '+(source+1));e.dataTransfer.effectAllowed='move'};
  el.ondragover=e=>{if(source!=null)e.preventDefault()};el.ondrop=e=>{e.preventDefault();if(source!=null&&source!==+el.dataset.pair)moveBar98(o,source,+el.dataset.pair);source=null}
 }
}
window.addEventListener('keydown',e=>{
 if(current()?.id!=='mixRoom'||!$('roll98')||e.target.closest?.('input,select,textarea,[contenteditable=true]')||e.altKey)return;
 const o=current().arg,key=e.key.toLowerCase(),k='asdfghjk'.indexOf(key);
 const play=key===' '&&!e.ctrlKey&&!e.metaKey,undo=(e.ctrlKey||e.metaKey)&&key==='z',live=!e.ctrlKey&&!e.metaKey&&k>=0&&['piano','drums'].includes(o.view98);
 if(!play&&!undo&&!live)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
 if(play)return launch98(o);if(undo)return recall98(o,e.shiftKey);
 if(o.view98==='drums'){if(k<4)tap98(o,[2,3,4,7][k],e.shiftKey?2:1)}else tap98(o,o.k,k+(o.high98?7:0))
},true);
function load98(o,project){
 confirmBox('Replace the draft?',project.title+' will open in Roomtone. Save a copy in Files first if you want to keep both.',()=>{
  const a=artist49();history98(o,a.draft);a.draft=readTune49(project);if(onDesk98())Sound.listen(0);o.arm98=o.loop=false;o.bar=o.part=o.page98=0;o.view98='arrange';back()
 },'Open project')
}
function clipTools98(o,d){
 const next=()=>change98(o,d=>{
  const k=o.part;d.sections[k]=clone(o.buffer98.rows);
  for(let i=0;i<128;i++){const id=k*128+i,v=o.buffer98.edits[i];if(v)d.studio98.edits[id]=v.slice();else delete d.studio98.edits[id]}
 });
 return `<div class="tools98">${button98('Copy clip',()=>{o.buffer98={rows:clone(d.sections[o.part]),edits:ticks98(128,i=>d.studio98.edits[o.part*128+i]?.slice())};redraw(true)})}${button98('Paste',next,'',!o.buffer98)}${button98('Clear clip',()=>change98(o,d=>{d.sections[o.part].forEach((r,k)=>r.fill(off98(k)));for(let j=0;j<128;j++)delete d.studio98.edits[o.part*128+j]}))}</div>`
}
function clipTabs98(o,d){return `<div class="sel98"><span>Edit clip</span>${clips98.map((label,b)=>button98(label,()=>clip98(o,d,b),o.part===b?'selected98':'')).join('')}</div>`}
function moveBar98(o,from,to){change98(o,(d,v)=>{for(const list of [v.seq,v.bars])list.splice(to,0,...list.splice(from,1));point98(o,d,to)})}
function arrangement98(o,d){
 const v=d.studio98,len=v.seq.length,n=o.bar,j=o.page98*8,count=Math.min(len-j,8),page=v.seq.slice(j,j+count),b98=o.part;
 const bars=page.map((b,i)=>`<button class="bar98 ${o.bar===j+i&&!o.loop?'picked98':''}" draggable="true" data-pair="${j+i}" data-bar98="${j+i}" ${action(()=>{point98(o,d,j+i);redraw(true)})}><b>${String(j+i+1).padStart(2,'0')}</b>${clips98[b]}</button>`).join('');
 const insert=(idx,b,mask=0)=>change98(o,(d,v)=>{if(v.seq.length>=32)return;v.seq.splice(idx,0,b);v.bars.splice(idx,0,mask);point98(o,d,idx)});
 const body=group98.map(k=>{
  const cells=page.map((b,i)=>{const clip=d.sections[b][k],silent=!audible98(d,k,j+i);const mini=clip.map((n,z)=>!hit98(k,n)?'':`<rect x="${z*4}" y="${pitched98(k)?14-n*.88:n===2?2:7}" width="${pitched98(k)?4.5:2.6}" height="${pitched98(k)?2:n===2?14:9}" rx=".46"/>`).join('');
   return `<button class="block98 ${silent?'dim98':''} ${mini?'':'no98'}" data-bar98="${j+i}" aria-label="${o.mutes98?'Toggle':'Edit'} ${orderTrack98[k]} bar ${j+i+1}" ${action(()=>{
    if(o.mutes98)return change98(o,(_d,m)=>{m.bars[j+i]^=1<<k});
    point98(o,d,j+i);o.k=k;o.high98=pitched98(k)&&clip.some(t=>t>7);goDesk98(o,pitched98(k)?'piano':'drums')
   })}>${mini?`<svg viewBox="0 0 64 18" preserveAspectRatio="none">${mini}</svg>`:'+'}</button>`
  }).join('');
  return `<div class="lane98" style="--lane:${hues98[k]}"><div class="rack98"><button ${action(()=>{o.k=k;goDesk98(o,pitched98(k)?'piano':'drums')})}>${tracks98[k]}</button>${trackButtons98(o,v,k)}<i class="level98" data-meter98="${k}"></i></div>${cells}</div>`
 }).join('');
 const arrows=button98('‹',()=>{o.page98--;redraw(true)},'',!o.page98,'Previous eight bars')+button98('›',()=>{o.page98++;redraw(true)},'',j+8>=len,'Next eight bars');
 return `<div class="between line98"><div class="tools98">${button98('Bar mutes',()=>{o.mutes98=!o.mutes98;redraw(true)},o.mutes98?'lit98':'')}<span>${len} bars · ${Math.round(len*240/d.bpm)}s</span></div><div class="tools98"><span>Bars ${j+1}–${j+count}</span>${arrows}</div></div><div class="timeline98" style="--num:${Math.max(4,count)}"><div class="lane98"><div class="rack98"><span>4/4 · Tracks</span></div>${bars}</div>${body}</div><div class="inspector98"><span>Bar ${n+1}</span>${select('Clip',v.seq[n],clips98,b=>change98(o,(d,v)=>{v.seq[n]=+b;point98(o,d,n)}))}${button98('←',()=>moveBar98(o,n,n-1),'',!n,'Move bar left')}${button98('→',()=>moveBar98(o,n,n+1),'',n===len-1,'Move bar right')}${button98('Duplicate',()=>insert(n+1,v.seq[n],v.bars[n]),'',len>=32)}${button98('Delete',()=>change98(o,(d,v)=>{if(v.seq.length>1){v.seq.splice(n,1);v.bars.splice(n,1);point98(o,d,Math.min(n,v.seq.length-1))}}),'',len===1)}${button98('+ Add bar',()=>insert(len,b98),'lit98',len>=32)}</div><p class="hint98">${o.mutes98?'Tap a colored block to mute or restore it for one bar only.':'Pick a block to edit its clip everywhere. Drag bar headings or use the arrows to reorder.'}</p>`
}
function trackButtons98(o,v,k){return ['mute','solo'].map(t=>button98(t[0].toUpperCase(),()=>change98(o,()=>{v[t][k]=1-v[t][k]}),'tiny98 '+(v[t][k]?'lit98':''),false,cap(t)+' '+orderTrack98[k])).join('')}
function matrix98(o,d,drums){
 const rows=d.sections[o.part],m=d.studio98,k=o.k,slot=o.slot,prior=m.edits[ident98(o.part,k,slot)]||[95,1],steps=drums?[2,3,4,7]:ticks98(8,i=>7-i+(o.high98?7:0));
 const column=ticks98(16,i=>`<button data-step98="${i}" aria-label="Select step ${i+1}" class="${o.slot===i?'now98':''}" ${action(()=>{o.slot=i;redraw(true)})}>${i%4?i+1:'0'+(i/4+1)}</button>`).join('');
 const line=steps.map((n,j)=>{
  const lane=drums?n:k,word=drums?tracks98[lane]:keyLabel98(d,n,k),sample=drums?1:n;
  return `<div class="row98" style="--lane:${hues98[lane]}"><button class="pkey98 ${drums&&k===n?'drum98':''}" title="Play ${word}" ${action(()=>{o.k=lane;tap98(o,lane,sample)})}>${word} <small>${'ASDFGHJK'[drums?j:7-j]}</small></button>${ticks98(16,i=>{
   const value=rows[lane][i],on=drums?value>0:value===n,v=m.edits[ident98(o.part,lane,i)];
   return `<button aria-label="${word} step ${i+1}${drums&&value===2?' accent':''}" data-step98="${i}" aria-pressed="${on}" style="--velocity:${v?v[0]/127:.9}" ${action(()=>placeNote98(o,lane,i,on?-1:n))}>${drums&&value===2?'◆':on&&v?.[1]>1?v[1]:'\u200b'}</button>`
  }).join('')}</div>`
 }).join('');
 const choose=drums?select('Drum kit',m.kit,kitList98,x=>change98(o,()=>{m.kit=+x;Sound.audition98(d,3,2)})):select('Track',k,Object.fromEntries([0,1,5,6].map(n=>[n,orderTrack98[n]])),x=>{o.k=+x;redraw(true)})+instrument98(o,d,k);
 const set=(pos,n)=>{const v=(m.edits[ident98(o.part,k,slot)]??=prior.slice());v[pos]=n;saveTimer=38};
 const on=hit98(k,rows[k][slot]);
 return clipTabs98(o,d)+`<div class="inspector98">${choose}${!drums?button98(o.high98?'High octave':'Low octave',()=>{o.high98=!o.high98;redraw(true)}):''}${button98('● '+(o.arm98?'Armed':'Live input'),()=>{o.arm98=!o.arm98;redraw(true)},o.arm98?'armed98':'')}${button98(drums?'New groove':'New riff',()=>generate98(o,drums?'drums':'riff'),'accent98')}</div><div class="piano98 ${drums?'pads98':''}"><div class="row98 counter98"><span>STEP</span>${column}</div>${line}</div><div class="inspector98"><span style="color:${hues98[k]}">${tracks98[k]} · ${slot+1}</span>${on?range('Velocity',prior[0],10,127,1,n=>set(0,n))+(!drums?range('Length',prior[1],1,8,1,n=>set(1,n)):''):'<small>Place a note to edit it</small>'}${button98('Clear lane',()=>change98(o,()=>{rows[k].fill(off98(k));for(let i=0;i<16;i++)delete m.edits[ident98(o.part,k,i)]}))}</div><div class="line98 between">${clipTools98(o,d)}${trackButtons98(o,m,k)}</div><p class="hint98">${o.arm98?'Tap the keys at left or play A S D F G H J K. Notes snap to the playhead. When stopped, each note advances one step.':drums?'Tap a pad for hit, accent ◆ or rest. Select a step in the ruler to change velocity.':'Select a pitch or tap a note to erase it. Chords use stacked scale tones. Click a step number to edit its length.'}</p>`
}