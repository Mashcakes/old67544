function instrument98(o,d,k){
 const v=d.studio98,which=['lead','bass','kit','kit','kit','chord','counter','kit'][k];
 return select(which==='kit'?'Kit':'Instrument',v[which],which==='kit'?kitList98:which==='bass'?basses98:voices98,x=>change98(o,()=>{v[which]=which==='bass'||which==='kit'?+x:x;Sound.audition98(d,k,pitched98(k)?2:1)}))
}
function sliders98(title,arr,k,min=0,max=100){return range(title,arr[k],min,max,1,x=>{arr[k]=+x;saveTimer=38})}
function mixer98(o,d){
 const v=d.studio98,k=o.k,rows=group98.map(j=>{
  const active=o.k===j;
  return `<div class="strip98 ${active?'active98':''}" style="--lane:${hues98[j]}"><button class="select-track98" aria-pressed="${active}" ${action(()=>{o.k=j;redraw(true)})}>${tracks98[j]}</button><div>${trackButtons98(o,v,j)}</div>${sliders98('Level',d.levels,j)}<i data-meter98="${j}" class="level98"></i></div>`
 }).join('');
 const rack=`<div class="inspector98" style="--lane:${hues98[k]}"><b style="color:var(--lane)">${tracks98[k]}</b>${instrument98(o,d,k)}${pitched98(k)?select('Octave',v.oct[k],{'-2':'−2','-1':'−1',0:'0',1:'+1',2:'+2'},x=>change98(o,()=>{v.oct[k]=+x})):''}${sliders98('Pan',v.pan,k,-100,100)}${sliders98('Low-pass',v.filter,k,4)}${sliders98('FX send',v.send,k)}</div>`;
 return `<div class="line98 between"><span>Channel rack</span>${button98('Auto mix',()=>generate98(o,'mix'),'accent98')}</div><div class="mixer98">${rows}</div>${rack}<div class="inspector98"><span>Output</span>${sliders98('Echo',v,'swingFX',0,78)}${sliders98('Room',v,'room',0,85)}${sliders98('Master',v,'volume',0,110)}</div><p class="hint98">Choose a track to change its sound. M mutes; S isolates. All eight channels share a tempo-synced echo and short room. Settings are printed to the master.</p>`
}
function generate98(o,mode){
 change98(o,(d,v)=>{
  const seed=(G.seed+G.day*85137+Math.imul(6943,(o.seed98=(o.seed98||0)+1))+Math.imul(v.auto,7919)+d.genre*931)>>>0;
  if(mode!=='mix')compose98(d,seed,mode,o.part,o.amount98);
  if(mode==='mix'||mode==='song'){
   for(let k=0;k<8;k++){
    const notes=d.sections.reduce((s,row)=>s+row[k].filter(t=>hit98(k,t)).length,0);
    d.levels[k]=cl([84,71,80,62,48,58,54,49][k]-Math.round(notes*.18)+(d.genre===1&&k===1?8:0),27,94)
   }
   v.pan=[-4,0,0,6,25,-29,33,-37];v.send=[27,1,1,16,7,39,46,18];v.filter=[89,64,88,97,91,84,75,73];v.room=d.genre===2?52:29;v.swingFX=d.genre===7?14:24;v.volume=86
  }
  if(mode==='song'){point98(o,d,0);o.view98='arrange';o.arm98=false}
 })
}
function composeView98(o,d){
 const v=d.studio98,t=style98(d),genre=select('Genre',d.genre,fm49.map(b=>b[2]),n=>change98(o,()=>{d.genre=+n}));
 return `<div class="composer98"><div class="inspiration98" style="--swatch:${fm49[d.genre][4]}">${waveArt49(d.genre)}<div><small>ROOMTONE · SONG ASSIST</small><strong>${esc(t)}</strong><p>Build a score with an intro, verses, hooks, a bridge, drum break and outro. Keep your title.</p></div></div><div class="inspector98">${genre}${range('Density',o.amount98,10,98,1,x=>o.amount98=+x)}${button98('Generate song',()=>generate98(o,'song'),'accent98')}</div></div><div class="inspector98">${select('Key',d.key,keys49,n=>change98(o,()=>{d.key=+n}))}${select('Scale',d.minor,['Major','Minor'],n=>change98(o,()=>{d.minor=+n}))}${sliders98('Tempo',d,'bpm',62,166)}${sliders98('Swing %',d,'swing',0,35)}${sliders98('Humanize',v,'human')}</div>${clipTabs98(o,d)}<div class="tools98 edit98">${button98('New riff',()=>generate98(o,'riff'))}${button98('New groove',()=>generate98(o,'drums'))}${button98('Auto mix',()=>generate98(o,'mix'))}${button98('Blank song',()=>change98(o,()=>{d.sections.forEach(rows=>rows.forEach((r,k)=>r.fill(off98(k))));v.edits={};v.seq=[0,1];v.bars=[0,0];point98(o,d,0);o.view98='piano'}))}</div><p class="hint98">Generate song replaces the arrangement, instruments and mix. Riff and groove change only ${clips98[o.part].toLowerCase()}. Undo is available during this session.</p>`
}
function fileDesk98(o,d,a){
 const saved=a.sessions98??=[];
 const copy=i=>{const draft=readTune49(d);if(i==null){if(saved.length<6)saved.push(draft)}else saved[i]=draft;saveTimer=38;redraw(true)};
 return `<div class="line98 between"><span>Projects · ${saved.length} / 6</span>${button98('Save a copy',()=>copy(),'lit98',saved.length>=6)}</div><div class="projects98">${saved.length?saved.map((t,i)=>`<div class="session98">${waveArt49(t.genre,i)}<div><b>${esc(t.title)}</b><small>${style98(t)} · ${t.bpm} BPM · ${t.studio98.seq.length} bars</small></div>${button98('Open',()=>load98(o,t))}${button98('Replace',()=>confirmBox('Replace saved project?',t.title+' will be replaced with the current draft.',()=>{back();copy(i)},'Replace'))}${button98('×',()=>confirmBox('Remove saved project?',t.title+' will be removed from your projects. The active draft and any masters are unaffected.',()=>{saved.splice(i,1);saveTimer=38;back()},'Delete'),'',false,'Delete '+t.title)}</div>`).join(''):'<p class="hint98">The working draft follows you across devices. Save a copy before you start your next project.</p>'}</div><div class="tools98 edit98">${button98('Export project',()=>saveFile98(new Blob([JSON.stringify(d)],{type:'application/json'}),d.title,'roomtone'))}${button98('Import',()=>$('projectInput98').click())}<input id="projectInput98" type="file" accept=".roomtone,application/json" hidden><button id="bounce98" class="key98 accent98" ${action(()=>Sound.bounce98(d))}>Export WAV</button></div><p class="hint98">Stereo WAV · 32 kHz / 16-bit · full song, including track effects and bar mutes. Soloing a track exports just that stem. To release a single in Palmera, record a master.</p>`
}
V.mixRoom=o=>{
 const a=artist49(),d=a.draft,allowed=pcMusic49()||atBooth49();
 if(!allowed&&(!o.mobile||!o.demo98&&!planOn('studio')||handUnit().data.charge<1))return V.studioWhere49();
 if(!d.studio98)readProject98(d);deskState98(o,d);
 const view=o.view98,editor=view==='arrange'?arrangement98(o,d):view==='mixer'?mixer98(o,d):view==='create'?composeView98(o,d):view==='files'?fileDesk98(o,d,a):matrix98(o,d,view==='drums');
 const where=atBooth49()?'Palm FM · Studio A':o.demo98?'Sketchpad':o.mobile?'Wave Plus':handUnit(true).model.n;
 const reason=recordReason49();
 const sound=opt.muted?button98('Unmute',()=>{opt.muted=false;Sound.init();Sound.volume();putSettings();redraw(true)},'lit98'):'';
 const status=reason||'Ready to record · 1 hour';
 const b=`<div class="work98" id="roll98">${menu98(o,d)}<section class="editor98">${editor}</section></div>`;
 const footer=btn('Artist desk',()=>show('artist49'),'small',false,'star')+sound+`<small>${esc(status)}</small>`+btn('Record',makeCut49,'primary small',!!reason,'music');
 return panel('Roomtone',esc(where)+' · '+style98(d),b,footer,'room98','music')
};