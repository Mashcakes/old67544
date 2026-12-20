const symbol190=(size=23)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 30 30"><path fill="#f02456" d="M2 6 14 1v28L2 24Z"/><path fill="#ff7b52" d="M8 4 29 15 8 26Z"/><path fill="#fff" d="M12 10 22 15 12 20Z"/></svg>`;
const mark190=()=>`${symbol190(26)}<b>beacon</b>`;
const extra190={like:'M7 9v12H3V9zm0 11h11a2 2 0 0 0 2-1.6l1.6-7A2 2 0 0 0 19.7 9H14l.7-3.4C15 3.8 14 2 12.5 2L7 10',stack:'M3 4h18v11H3zM6 19h12M9 22h6',info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6M12 7v.3',list:'M6 3h12v18l-6-4-6 4Z',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',film:'M3 7h18v14H3ZM3 7 2 4l17-3 1 3ZM8 7l-3-3m8 2L10 3m8 2-3-3',prev:'M14.5 5 8 12l6.5 7',next:'M9 5l6.5 7L9 19',down:'M5 9l7 7 7-7',again:'M4 10a8 8 0 1 1 1 6M4 4v6h6',cc:'M3 5h18v14H3zM10 10a2.5 2.5 0 1 0 0 4m7-4a2.5 2.5 0 1 0 0 4'};
function icon190(k,s=19){return extra190[k]?`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${extra190[k]}"/></svg>`:ic(k,s)}
function button190(label,icon,fn,cls='',hide=false,attrs=''){
 return `<button type="button" class="${cls}" ${attrs} ${action(fn)} aria-label="${esc(label)}"${hide?` title="${esc(label)}"`:''}>${icon?icon190(icon):''}${hide?'':`<span>${esc(label)}</span>`}</button>`
}
// Each atlas is a single file in the portable build. Crop a full still,
// not a neighboring cell, even in the narrow, resized PC window.
function art190(index,hero=false){
 const still=index>=16,n=still?index-16:index,w=still?5:4;
 return `<span aria-hidden="true" class="art190 ${still?'still190':''} ${hero&&index===1?'pier190':''}" style="--cx:${100*(n%w)/(w-1)}%;--cy:${100*Math.floor(n/w)/(w-1)}%;--fx:${[68,77,54,76,63,63,54,44,55,49,40,41,46,65,48,67][index]||50}%;--fy:${[2,4,5,12,15].includes(index)?30:43}%"></span>`
}
function still190(f){
 const pic=picture189(f),i=f.ep+season189(f);
 if(pic===1)return [16,17,18,19][f.ep];
 if(pic===12)return 31+f.offset+f.ep;
 if(pic===14)return 37+f.ep;
 if(pic===2)return [2,22,21,27][f.ep];if(pic===5)return [24,23,5,24][f.ep];
 return f.lines&&f.vault189==null&&i%2?25+f.id:pic
}
const tabs190={home:['Home','home'],tv:['Series','stack'],film:['Movies','film'],library:['My List','list']};
function go190(o,tab){
 const parent=ui.findLast(v=>v.id==='beacon');
 if(!parent)return replace('beacon',{device:o.device,tab});
 while(current()!==parent)ui.pop();
 Object.assign(parent.arg,{tab,week69:week69(),featured:0,genre:'',free:false,query:'',offsets:null,focus:tab==='search'});parent.scroll=0;delete parent.restore83;redraw()
}
function browse190(o){
 if(current().id==='beacon')return back();
 if(ui.length>1)return back();
 replace('beacon',{device:o.device})
}
function where190(o){return o.device==='tv'?'tv':o.device==='pc'?'pc':'phone'}
function account190(o){show('beaconPlan',{device:where190(o)})}
function open190(o,f){
 const args={device:where190(o),key:f.key};
 if(current()?.id==='program43')replace('program43',args);else show('program43',args)
}
function avatar190(name,n){return `<i aria-hidden="true" class="avatar190 av190-${n%4}">${n?esc(name.slice(0,1).toUpperCase()):ic('people',18)}</i>`}
function shell190(o,active,body){
 const phone=where190(o)==='phone',tv=o.device==='tv',u=handUnit(),selected=viewer189()===web43()?0:G.house.indexOf(web43().viewer189)+1;
 $('panel').className='film190 '+(phone?'phone190':tv?'tv190':'pc190');
 const status=phone?`<div class="device190"><b>${time170(u)}</b><i class="${u.model.os==='droid'?'dot190':''}"></i><div>${ic('signal',15)}${Math.floor(u.data.charge)}% <span><i style="width:${cl(u.data.charge,0,100)}%"></i></span></div></div>`:'';
 const tabs=Object.entries(tabs190).map(([k,[title,icon]])=>button190(title,icon,()=>go190(o,k),'',false,`aria-pressed="${active===k}"`)).join('');
 const logo=`<button aria-label="Beacon home" class="word190" ${action(()=>go190(o,'home'))}>${mark190()}</button>`;
 const who=`<button class="who190" aria-label="Profiles & playback" title="${esc(viewerName189())} · Profiles & playback" ${action(()=>active==='account'?back():account190(o))}>${avatar190(viewerName189(),selected)}${icon190('down',14)}</button>`;
 const leave=button190('Close', 'close',closeAll,'exit190',true);
 return `<div class="beacon190"><header class="top190">${status}<div class="nav190">${button190(active==='detail'&&ui.length===1?'Browse':'Back','prev',()=>browse190(o),'back190',true)}${logo}<nav aria-label="Browse Beacon">${tabs}</nav><div class="end190">${button190('Search','search',()=>go190(o,'search'),'find190',true,`aria-pressed="${active==='search'}"`)}${active!=='account'?`<button class="plus190" ${action(()=>account190(o))}>${planOn('beacon')?'PLUS':'Get Beacon+'}</button>`:''}${who}${leave}</div></div></header><main>${body}</main>${active!=='account'?`<footer class="footer190">${button190('Casting calls','camera',()=>show('roles43',{device:where190(o)}))}${button190('GameDay','trophy',()=>show('gameDay'))}${button190('Playback & plan','gear',()=>account190(o))}<small>${esc(beaconDevice43(o))}</small></footer>`:''}</div>`
}
function meter190(f){const x=progress189(f);return x?`<span class="viewed190"><i style="width:${100*x}%"></i></span>`:''}
function status190(f){
 const done=progress189(f)>=.999;
 return done?'<i class="seen190">'+ic('check',14)+' Watched</i>':locked189(f)?'<i class="paid190">'+icon190('lock',11)+' Plus</i>':''
}
function card190(o,f,kind=''){
 const s=sequence189(f),w=viewer189(),n=progress189(f),label=name189(f),i=picture189(f);
 const sub=kind==='episode'?s+' · '+details189(f)[0]:kind==='pending'?(s?s+' · ':'')+(n?Math.max(1,Math.ceil((1-n)*f.minutes))+'m left':'Up next'):s?f.d[1]+' · '+s:f.d[1]+' · '+runtime189(f.minutes);
 return `<button class="card190" aria-label="${esc([label,s].filter(Boolean).join(' · '))}" ${action(()=>open190(o,f))}><span class="face190 pic${i}">${art190(i)}<b class="type190">${esc(label)}</b>${kind==='pending'?`<i class="go190">${ic('play',14)}</i>`:saved189(w.watch,f)?`<i class="go190">${ic('check',15)}</i>`:''}${status190(f)}${meter190(f)}</span><small>${esc(sub)}</small></button>`
}
function rail190(o,title,items,kind=''){
 if(!items.length)return '';
 const scroll=s=>e=>{const r=e.target.closest('section').querySelector('.tiles190');r.scrollBy({left:s*r.clientWidth*.84,behavior:calm95.matches?'auto':'smooth'})};
 return `<section class="rail190"><div class="railHead190"><h3>${esc(title)}</h3><div class="scrollBtns190">${button190('Previous · '+title,'prev',scroll(-1),'',true)}${button190('Next · '+title,'next',scroll(1),'',true)}</div></div><div class="tiles190" aria-label="${esc(title)}">${items.map(f=>card190(o,f,kind)).join('')}</div></section>`
}
function play190(o,f,replay=false){
 if(!available189(f.key))return;
 if(locked189(f))return account190(o);
 const issue=playRestriction43(o);if(issue)return toast(issue);
 startFilm43({...o,device:where190(o),again190:replay},f)
}
function playLabel190(f){return locked189(f)?'Get Beacon+':progress189(f)>=.999?'Watch again':progress189(f)?'Resume':'Play'}
function hero190(o,f,lead,slides,tv=false,detail=false){
 const i=picture189(f),w=viewer189(),saved=saved189(w.watch,f),s=seasonCount189(f),[ep,synopsis]=details189(f),like=saved189(w.likes189,f),name=name189(f),pos=progress189(f);
 const meta=[f.d[1],f.series?s===1?(f.total||4)+' episodes':s+' seasons':runtime189(f.minutes),f.premium?'Beacon+':'Free'].join(' <i></i> ');
 const buttons=button190(playLabel190(f),locked189(f)?'lock':'play',()=>play190(o,f),'play190')+(detail?'':button190(f.series?'Episodes':'More info',f.series?'stack':'info',()=>open190(o,f),'more190'))+
  (tv?'':button190(saved?'Remove from my list':'Save to my list',saved?'check':'plus',()=>collect189(w.watch,f),'round190',true,`aria-pressed="${saved}"`))+
  (detail?button190(like?'Remove like':'I like this','like',()=>collect189(w.likes189,f),'round190',true,`aria-pressed="${like}"`):'')+
  (detail&&pos&&pos<.999&&!locked189(f)?button190('From start','again',()=>play190(o,f,true),'round190',true):'');
 let move='';if(slides){const choose=j=>{o.featured=mod(j,slides.length);redraw(true)};move=`<div class="dots190">${slides.map((m,j)=>`<button aria-label="Feature ${esc(name189(m))}" aria-pressed="${j===o.featured}" ${action(()=>choose(j))}></button>`).join('')}${button190('Next feature','next',()=>choose(o.featured+1),'',true)}</div>`}
 const pct=pos>0&&pos<.999?`<div class="left190">${meter190(f)}${Math.ceil(f.minutes*(1-pos))} min left</div>`:'';
 const eyebrow=detail&&f.series?sequence189(f)+' · '+ep:lead;
 const issue=detail&&!locked189(f)&&playRestriction43(o);
 return `<section class="hero190 pic${i}${detail?' detail190':''}">${art190(i,true)}<div class="lead190"><div class="over190">${symbol190(17)}${esc(eyebrow)}</div><h1 class="type190${name.length>18?' long190':''}">${esc(name)}</h1><div class="meta190">${meta}</div><p>${esc(detail&&f.series?synopsis:f.series&&!f.lines?channels43[f.id][5]:f.d[5])}</p>${pct}<div class="leadBtns190">${buttons}</div>${issue?`<div class="reason190">${esc(issue)}</div>`:''}</div>${move}</section>`
}
function weekPicker190(o,w){
 const last=week69(),go=week=>{Object.assign(o,{week69:week,featured:0,genre:''});redraw(true)};
 return `<div class="week190"><b>${w===last?'New this week':'Week '+(w+1)}</b><span>New releases every Monday</span>${last?`<div>${button190('Previous week','prev',()=>go(w-1),'',true,w===0?'disabled':'')}${button190('Latest','',()=>go(last),'',false,w===last?'disabled':'')}${button190('Next week','next',()=>go(w+1),'',true,w===last?'disabled':'')}</div>`:''}</div>`
}
const norm190=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g,'').trim();
function result195(o,f){
 const base=norm190([name189(f),f.d[1],f.d[2],f.place,...cast54(f).map(a=>a.name)].join(' '));
 const add=(t,ep=false)=>{
  const terms=ep?norm190(`${sequence189(t)} Season ${season189(t)+1} Episode ${t.ep+1} ${details189(t)[0]}`):'';
  return `<div data-term="${terms}" data-free="${Number(!t.premium)}"${ep?' hidden':''}>${card190(o,t,ep?'episode':'')}</div>`
 };
 // Keep one result per series. A matching episode opens directly, not at
 // the pilot. Never enumerate an unbounded number of Founders weeks.
 let cards=add(f);
 if(f.series){
  const count=f.lines?seasonCount189(f):1;
  for(let s=0;s<count;s++)for(const t of seasonList189(f,f.lines?s:season189(f))){
   if(available189(t.key)&&(o.tab==='search'||f.premium&&!t.premium))cards+=add(t,true)
  }
 }
 return `<div data-field="${base}" data-genre="${esc(f.d[1])}">${cards}</div>`
}
function results190(o,all,week){
 const search=o.tab==='search',genre=o.genre||'';
 const list=all.filter(f=>search||f.series===(o.tab==='tv'));
 const filters=[...new Set(list.map(f=>f.d[1]))].sort();
 const choices=`<div class="filters190"><label><select aria-label="Genre" id="genre190"><option value="">All genres</option>${filters.map(t=>`<option${t===genre?' selected':''}>${esc(t)}</option>`).join('')}</select></label>${button190('Free to watch',o.free?'check':'',()=>{o.free=!o.free;redraw(true)},'',false,`aria-pressed="${!!o.free}"`)}<span id="count190"></span></div>`;
 const title=search?`<label class="search190">${ic('search',21)}<input id="query190" type="search" autocomplete="off" maxlength="55" value="${esc(o.query||'')}" placeholder="Titles, episodes, people, genres" aria-label="Search titles and episodes"></label>`:`<h2>${tabs190[o.tab][0]}</h2>`;
 return `<section class="browse190">${title}${weekPicker190(o,week)}${choices}<div class="grid190" id="results190">${list.map(t=>result195(o,t)).join('')}</div><div id="empty190" class="blank190" hidden><strong>No results</strong>Try a different title or release week.${button190('Clear filters','',()=>{Object.assign(o,{query:'',genre:'',free:false,focus:search});redraw()})}</div></section>`
}
function filter190(o){
 const words=norm190(o.query).replace(/\bs(\d+)e(\d+)\b/g,'s$1 e$2').split(' ');let count=0;
 for(const t of $('results190').children){
  const {genre,field}=t.dataset;let found=false;
  for(const item of t.children){
   const {free,term}=item.dataset;
   item.hidden=found||o.free&&free==='0'||!words.every(w=>field.includes(w)||term.includes(w));
   if(!item.hidden)found=true
  }
  t.hidden=!found||!!o.genre&&genre!==o.genre;if(!t.hidden)count++
 }
 $('count190').textContent=count+' title'+(count===1?'':'s');$('empty190').hidden=!!count
}
function bind190(u){
 const o=u.arg,root=$('panel'),input=$('query190');
 if($('results190')){
  if(input){input.oninput=()=>{o.query=input.value;filter190(o)};if(o.focus){o.focus=false;input.focus({preventScroll:true})}}
  $('genre190').onchange=e=>{o.genre=e.target.value;filter190(o)};filter190(o)
 }
 if($('season190'))$('season190').onchange=e=>pickSeason190(o,+e.target.value);
 root.querySelectorAll('.tiles190').forEach((r,i)=>{
  const buttons=r.parentElement.querySelector('.scrollBtns190');
  const sync=()=>{const max=r.scrollWidth-r.clientWidth;buttons.hidden=max<=1;buttons.firstElementChild.disabled=r.scrollLeft<=1;buttons.lastElementChild.disabled=max-r.scrollLeft<2};
  if(o.offsets?.[i])r.scrollLeft=o.offsets[i];r.onscroll=()=>{(o.offsets??=[])[i]=r.scrollLeft;sync()};sync();
  if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(!r.isConnected)return ro.disconnect();sync()});ro.observe(r)}
 });
 if(o.atTop){o.atTop=false;($('windowPane83')||root).scrollTop=0}
}
function library190(o,data){
 const w=viewer189(),saved=unique189(w.watch.map(program43)).map(data.match),liked=unique189(w.likes189.map(program43)),seen=rows189();
 const grid=list=>`<div class="grid190">${list.map(f=>card190(o,f)).join('')}</div>`;
 const history=seen.length?`<details class="history190"><summary>Viewing history · ${seen.length}</summary>${seen.map(f=>`<div><button ${action(()=>open190(o,f))}>${esc(f.title)}<small>${progress189(f)>=.999?'Watched':Math.round(progress189(f)*100)+'% complete'}</small></button>${button190('Remove '+f.title+' from history','close',()=>confirmBox('Remove from history?',f.title+' will lose its saved playback position.',()=>{delete w.progress[f.key];delete w.endings[f.key];saveTimer=38;back()},'Remove'),'',true)}</div>`).join('')}</details>`:'';
 return `<div class="browse190"><h2>My List</h2>${saved.length?grid(saved):`<div class="blank190">${icon190('list',28)}<strong>Save something for later</strong>Use + on a title to keep it here on all your screens.${button190('Browse titles','',()=>go190(o,'home'))}</div>`}</div>${rail190(o,'Continue watching',data.pending,'pending')}${rail190(o,'Liked by you',liked)}${history}`
}
V.beacon=o=>{
 o.tab||='home';const t=o.tab,w=cl(o.week69??week69(),0,week69()),d=shelf189(w),v=viewer189();
 if(t==='library')return shell190(o,t,library190(o,d));
 if(t!=='home')return shell190(o,t,results190(o,d.all,w));
 const features=unique189([d.pending[0],d.local[1],d.archive[0],d.local[2],d.archive[1],d.weekly.find(f=>!locked189(f))].filter(Boolean)).slice(0,5);
 o.featured=mod(o.featured||0,features.length);const f=features[o.featured];
 let html=hero190(o,f,f===d.pending[0]?'Continue watching · '+(sequence189(f)||runtime189(f.minutes)):'Beacon original',features);
 const omit=list=>list.filter(t=>family189(t)!==family189(f));
 if(d.pending.length>1)html+=rail190(o,'Continue watching',d.pending,'pending');
 const first=unique189([d.archive[0],d.local[2],d.local[3],d.archive[1],d.weekly[0],d.local[4],d.archive[2],d.local[5]]).map(d.match);
 html+=rail190(o,v.likes189.length||rows189().length?'Top picks for you':'Spotlight',omit(v.likes189.length||rows189().length?picks189(d.all).slice(0,9):first));
 if(d.pending.length===1)html+=rail190(o,'Continue watching',d.pending,'pending');
 html+=`<div class="weekBox190">${weekPicker190(o,w)}</div>`+rail190(o,'Weekly releases',d.weekly,'weekly');
 html+=rail190(o,'Binge-worthy series',d.all.filter(f=>f.series&&seasonList189(f).filter(v=>available189(v.key)).length>1));
 html+=rail190(o,'Movie night',d.all.filter(f=>!f.series));
 html+=rail190(o,'From Founders Film Set',d.local);
 return shell190(o,t,html)
};
