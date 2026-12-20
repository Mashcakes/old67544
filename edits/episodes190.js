function choose190(o,f,tab='episodes'){
 Object.assign(o,{key:f.key,wrapped:false,view:tab,atTop:true,offsets:null,up190:null});redraw()
}
function pickSeason190(o,s){const f=program43(o.key);if(s<0||s>=seasonCount189(f))return;choose190(o,program43(episodeKey189(f,s)))}
function seasons190(o,f){
 const count=seasonCount189(f),s=season189(f),name='Season '+(s+1);
 if(count===1)return `<b>${name}</b>`;
 // Bounded even on imported saves with thousands of weeks of play.
 const list=[...new Set([0,...Array.from({length:Math.min(count,63)},(_,i)=>cl(s-31,0,Math.max(0,count-63))+i),count-1])];
 return `<div class="choose190">${button190('Previous season','prev',()=>pickSeason190(o,s-1),'',true,s===0?'disabled':'')}<select aria-label="Season" id="season190">${list.map(j=>`<option value="${j}"${j===s?' selected':''}>Season ${j+1}</option>`).join('')}</select>${button190('Next season','next',()=>pickSeason190(o,s+1),'',true,s===count-1?'disabled':'')}</div>`
}
function episodes190(o,f){
 const season=seasonList189(f),end=f.vault189!=null?(f.number>1?'Complete series':'Limited series'):f.lines?runStatus69(f):'Founders Film Set';
 const head=`<div class="season190">${seasons190(o,f)}<small>${esc(end)}</small></div>`;
 const rows=season.map(t=>{
  const [name,synopsis]=details189(t),here=f.key===t.key,ready=available189(t.key),locked=locked189(t),pos=progress189(t);
  const line=!ready?'Coming '+days[mod(t.release-1,7)]+' · Day '+t.release:pos>=.999?'Watched':pos?Math.ceil((1-pos)*t.minutes)+' min left':locked?'Beacon+':t.premium?'Included':'Free';
  const k=!ready?'clock':locked?'lock':'play';
  return `<article class="episode190${here?' selected190':''}"><button class="thumb190" ${action(()=>play190(o,t))} ${ready?'':'disabled'} aria-label="${ready?playLabel190(t):'Coming soon'} · ${esc(name)}">${art190(still190(t))}<i>${icon190(k,17)}</i>${meter190(t)}</button><button class="epText190" aria-pressed="${here}" ${action(()=>choose190(o,t))} ${ready?'':'disabled'}><span><b>${t.ep+1}. ${esc(name)}</b><time>${t.minutes}m</time></span><p>${esc(synopsis)}</p><small>${here?'Selected &nbsp; · &nbsp; ':''}${esc(line)}</small></button></article>`
 }).join('');
 return `<section class="seasonPanel190">${head}${rows}</section>`
}
function info190(o,f){
 const names=cast54(f).map(t=>t.name),studio=f.vault189!=null?'Beacon Studios':f.lines?'Beacon Originals':'Founders Film Set';
 const details=[['Starring',names.join(' & ')],['Genre',f.d[1]],['Production',studio],['Location',f.place]];
 const credit=f.lines?'':billing54(f.key)+scoreCredit101(f);
 const how=`<p>Choose your ending before the final act. Watching advances the clock in Palmera. Stop at any time and resume on another screen.</p>`;
 const shoot=!f.lines?button190('Casting calls','camera',()=>show('roles43',{device:where190(o)}),'more190'):'';
 return `<section class="info190"><div><h3>${esc(name189(f))}</h3><p>${esc(f.series&&!f.lines?channels43[f.id][5]:f.d[5])}</p>${credit}${how}${shoot}</div><dl>${details.map(([k,n])=>`<dt>${k}</dt><dd>${esc(n)}</dd>`).join('')}</dl></section>`
}
V.program43=o=>{
 if(!available189(o.key))return shell190(o,'detail','<div class="blank190">This title is not yet available.</div>');
 const f=program43(o.key),work=production54(f.key),tabs=f.series?{episodes:'Episodes',similar:'More like this',info:'Details'}:{similar:'More like this',info:'Details'};
 const view=tabs[o.view]?o.view:f.series?'episodes':'similar';
 let body=o.wrapped&&work?.owner===p.id?wrapSlip56(work):'';
 body+=hero190(o,f,'Beacon original',null,false,true);
 body+=`<nav class="subtabs190" aria-label="Title sections">${Object.entries(tabs).map(([k,v])=>button190(v,'',()=>{o.view=k;redraw(true)},'',false,`aria-pressed="${k===view}"`)).join('')}</nav>`;
 if(view==='episodes')body+=episodes190(o,f);
 else if(view==='info')body+=info190(o,f);
 else body+=`<div class="browse190"><div class="grid190">${picks189(shelf189().all,f).slice(0,8).map(t=>card190(o,t)).join('')}</div></div>`;
 return shell190(o,'detail',body)
};
function switch190(o,k){
 const w=web43();w.viewer189=k;viewer189();saveTimer=38;
 const parent=ui.findLast(v=>v.id==='beacon');if(parent)Object.assign(parent.arg,{featured:0,tab:'home',offsets:null});redraw(true)
}
function toggle190(label,icon,on,fn,detail=''){
 return `<button role="switch" aria-checked="${on}" aria-label="${esc(label)}" ${action(()=>{fn(!on);saveTimer=38;redraw(true)})}>${icon190(icon,21)}<span>${label}${detail?`<small>${detail}</small>`:''}</span><i></i></button>`
}
V.beaconPlan=o=>{
 o.device||=ui.findLast(v=>v.id==='beacon'||v.id==='program43')?.arg.device||'phone';
 const a=net36().plan.beacon,on=planOn('beacon'),viewer=viewer189(),receipt=on?(a.auto?'Renews':'Access ends')+' on day '+a.until:'Free premieres and selected films included';
 let body=`<section class="account190"><h2>Who’s watching?</h2><div class="viewers190">${['',...G.house].map((key,i)=>{const name=i?G.people[key].f.name:'Household';return `<button aria-pressed="${web43().viewer189===key}" ${action(()=>switch190(o,key))}>${avatar190(name,i)}<span>${esc(name)}</span></button>`}).join('')}</div><p>Each profile keeps its own list, likes and watch history across your devices.</p>`;
 body+=`<article class="pass190"><div>${mark190()}<b>+</b></div><strong>${on?'All titles unlocked':'Every movie. Every episode.'}</strong><p>${receipt}<br>$7 in game funds every seven city days. One plan for your household.</p>${button190(on?a.auto?'Cancel renewal':'Resume renewal':'Subscribe · $7','',()=>subscribe36('beacon'),'play190')}</article>`;
 body+=`<h3>Playback</h3><div class="prefs190">${toggle190('Autoplay next episode','stack',viewer.auto189,on=>viewer.auto189=on,'Plays after a countdown if your schedule is clear.')}${toggle190('Subtitles','cc',viewer.subtitles,on=>viewer.subtitles=on)}${toggle190('Larger subtitles','chat',viewer.large189,on=>viewer.large189=on)}${toggle190('Movie voices','sound',opt.voices132.film,on=>toggle132('film',on),'Game audio · all profiles')}${toggle190('Series voices','sound',opt.voices132.series,on=>toggle132('series',on),'Game audio · all profiles')}</div>${opt.muted||!opt.volume||!opt.voiceLevel132?'<p>Dialogue is muted in game audio settings.</p>':''}${button190('Done','',back,'more190')}</section>`;
 return shell190(o,'account',body)
};
