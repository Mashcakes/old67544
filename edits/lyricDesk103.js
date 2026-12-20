function chooseMode103(o,d,mode){
 change98(o,(_,v)=>{
  const s=v.sing103;s.mode=mode;
  if(mode){if((mode===2)!==(s.theme>=10))v.sing103=readSong103({...s,theme:mode===2?10:undefined,lines:null},d.genre);Sound.voices103()}
  else o.only103=false
 })
}
function vocalDesk103(o,d){
 const v=d.studio98,s=v.sing103,list=songs103.map((bank,i)=>[i,bank[0]]).filter(([i])=>s.mode===2?i>9:i<10);
 const mode=`<div class="select103">${voiceModes103.map((label,k)=>`<button aria-pressed="${s.mode===k}" ${action(()=>chooseMode103(o,d,k))}>${label}</button>`).join('')}</div>`;
 const head=`<div class="voxHead103"><div><strong>Vocal booth</strong><small>${s.mode?'Guide vocal · '+singers103[s.singer]:'Keys · no vocal'}</small></div>${mode}</div>`;
 if(!s.mode)return head+`<div class="silent103"><div>${[9,16,30,20,36,15,28,10,24,15,8].map(n=>`<i style="height:${n}px"></i>`).join('')}</div><h3>Let the instruments lead</h3><p>Perform this arrangement on keys, or add a sung melody or wordless scat above it. Switching off the mic keeps your lyrics.</p>${button98('Add lyrics',()=>chooseMode103(o,d,1),'accent98')}</div>`;
 const setting=(label,k,choices)=>select(label,s[k],choices,x=>change98(o,()=>{s[k]=+x}));
 const bank=select('Songbook',s.theme,Object.fromEntries(list),x=>change98(o,()=>{v.sing103=readSong103({...s,theme:+x,lines:null},d.genre)}));
 const rack=`<div class="inspector98 voiceRack103">${bank}${setting('Voice','singer',singers103)}${setting('Phrasing','style',['On beat','Syncopated','Long hook','Laid back'])}${setting('Harmony','harmony',['Off','Hooks','All lines'])}${sliders98('Vocal level',s,'mix')}</div>`;
 const index=int(o.row103,0,0,5),words=s.lines[index].split(' '),order=v.seq.map((part,bar)=>verse103(d,{part,bar}));
 const row=(n,i)=>`<button aria-pressed="${index===i}" ${action(()=>{o.row103=i;redraw(true)})}><small>${parts103[i]}</small><b>${cap(n)}</b><span>${order.indexOf(i)<0?'—':String(order.indexOf(i)+1).padStart(2,'0')}</span></button>`;
 const lyric=`<div class="verses103">${s.lines.map(row).join('')}</div>`;
 const first=order.indexOf(index);
 const audition=()=>{if(first<0)return;point98(o,d,first);if(!onDesk98()){launch98(o);Sound.seek98(first*16)}else redraw(true)};
 const changeWord=(x,i)=>change98(o,()=>{const w=words.slice();w[i]=x;s.lines[index]=w.filter(Boolean).join(' ')});
 const choices=Object.keys(syllables103);
 const edit=ticks98(4,i=>select('Word '+(i+1),words[i]||'',Object.fromEntries((i>1?['',...choices]:choices).map(w=>[w,w||'Rest'])),x=>changeWord(x,i))).join('');
 const tools=`<div class="line98 between"><span>${parts103[index]} · ${first<0?'not in arrangement':'bar '+(first+1)}</span><div class="tools98">${button98('Reset line',()=>change98(o,()=>{s.lines[index]=songs103[s.theme][index+1].toLowerCase()}))}${button98('Solo voice',()=>{o.only103=!o.only103;redraw(true)},o.only103?'lit98':'')}${button98('Play line',audition,'accent98',first<0)}</div></div>`;
 return head+rack+`<div id="voxLine103" class="line103">${v.solo.includes(1)?'Clear the instrumental solo to hear vocals':cap(s.lines[index])}</div>`+lyric+tools+`<div class="inspector98 wordSelect103">${edit}</div><p class="hint98">Select a line and change its words. Verse and Hook clips alternate between two lines. Intro and Break leave room for the band. Changing songbooks replaces the lyrics. Solo voice affects only this preview.</p>`
}
function playerSheet103(d,master=false){
 if(!d||!vocal103(d))return '';
 const s=d.studio98.sing103;
 if(!master)return `<div class="line103" id="voxLine103">${voiceModes103[s.mode]} · ${singers103[s.singer]}</div>`;
 return `<details class="paper99"><summary>Lyrics · ${singers103[s.singer]}</summary>${d.studio98.seq.map((part,bar)=>{const line=verse103(d,{part,bar});return line<0?'':timeFact(parts103[line],cap(s.lines[line]))}).join('')}</details>`
}
function printLine103(el,m){
 const r=m.words,slot=r?r.line+':'+r.words.join('_')+':'+r.ix:clips98[m.pos.part];
 if(el.lastLine===slot)return;el.lastLine=slot;
 el.innerHTML=r?r.words.map((w,i)=>`<span class="${i===r.ix?'word103':''}">${i?w:cap(w)}</span>`).join(' '):`<small>♫ &nbsp; ${clips98[m.pos.part]}</small>`
}
function stageWords103(q,active){
 const el=$('singing103'),v=q?.live,d=v?.gig49;
 el.hidden=!(active&&!v?.ask&&(q?.floor102||v?.concert)&&vocal103(d));
 if(!el.hidden)printLine103(el,liveTime102(d,q.elapsed+(v.idle||0)))
}