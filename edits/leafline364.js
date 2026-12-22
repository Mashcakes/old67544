function openLeaf363(key='',physical=false,tab='discover'){
 const o={physical,pc:pc361(),tab};if(key&&valid363(key))return show('volume364',{...o,key});show('shelf364',o)
}
function inBag364(){
 const n=printLoad363();if(!n)return '';
 return tile('book','Library books · '+n+' L','Read a print copy or check return dates',()=>openLeaf363('',true,'library'))
}
function deskLink364(l){return tile('book',validDesk363(l)?'Library desk':'Browse books',validDesk363(l)?'Library card, print loans & reading room':'Choose something to read over coffee',()=>openLeaf363('',true,validDesk363(l)?'library':'discover'))}
function leafFrame364(o,title,body,foot='',tools='',style=''){
 const u=client305(o),who=o.physical?{pc:true}:u,app='leaf364 form317 '+style;
 if(!o.physical){const error=power305(u);if(error)return error}
 const header=bar317(who,title,tools+(o.physical?key305('close','Close reading room',closeAll,'end317',16):''));
 const html=header+`<div class="scroll305"><div class="leafInner364">${body}</div></div>`+foot;
 if(o.physical){$('panel').className='paper317 room364';return `<div class="pc305 fruit305"><section class="surface305 ${app}" aria-label="Reading room">${html}</section></div>`}
 return frame305(u,app,html)
}
const net364=o=>!o.physical&&link230(client305(o))!=='Offline';
const month364=b=>short227(b.date,true);
const bind364=o=>({physical:o.physical,pc:o.pc});
const cmd364=(name,fn,style='',off=false,icon='')=>`<button type="button" class="cmd364 ${style}" ${action(fn)} ${off?'disabled':''}>${icon?ic(icon,16):''}${esc(name)}</button>`;
const tag364=t=>`<span class="eyebrow364">${esc(t)}</span>`;
function volume364(o,k){show('volume364',{...bind364(o),key:k})}
function thumbnail364(o,b){
 const e=item363(b.key),tag=e?.page===3?'Finished':e?.page?'Page '+(1+e.page):e?.owned?'Owned':e?.loan?e.loan.print?'Print loan':'Borrowed':e?.hold?'On hold':b.price?b.genre:'Read free';
 return `<button type="button" data-title364="${b.key}" class="thumb364" ${action(()=>volume364(o,b.key))}>${cover364(b)}<strong>${esc(b.title)}</strong><span>${esc(tag)}</span></button>`
}
const rowGrid364=(o,list)=>`<div class="volumes364">${list.map(b=>thumbnail364(o,b)).join('')}</div>`;
function account364(v){
 if(!v)return '';
 if(v.loan)return (v.loan.print?'Print · ':'E-book · ')+(overdue363(v)?'Overdue':(v.loan.print?'Return by ':'Through ')+short227(v.loan.due-1));
 if(v.hold)return G.day<v.hold.ready?'Ready '+short227(v.hold.ready):'Claim by '+short227(v.hold.ready+1);
 return [v.owned?'Owned':'',v.star?'Saved':'',v.page===3?'Finished':v.page?'Page '+(v.page+1):'',v.stars?v.stars+' / 5':''].filter(Boolean).join(' · ')
}
function bookRow364(o,b,sub='',search=false){
 const text=[b.title,b.author,b.genre,b.taste,b.blurb,L[b.place].n,month364(b)].join(' ');
 return `<button type="button" class="bookRow364" ${search?`data-find317="${esc(foldText(text))}"`:''} ${action(()=>volume364(o,b.key))}>${cover364(b)}<span><strong>${esc(b.title)}</strong><small>${esc(b.author)} · ${esc(b.genre)}</small><em>${esc(sub||account364(item363(b.key))||month364(b))}</em></span>${ic('right',15)}</button>`
}
function loanCommand364(o,b,act){
 const h={card:['Get your library card?','Free for '+p.f.name+'. Up to three loans and two digital holds. E-books return after seven days. Print copies take 1 L of bag space and must be brought back within 14 days. Overdue books block new loans. No late fees.','Get free card'],buy:['Buy e-book?',b.title+' · '+money(b.price)+' from cash. Keep it in your personal collection. No subscription or recurring charges.','Buy · '+money(b.price)],borrow:['Borrow e-book?',b.title+' will be available through '+short227(G.day+6)+'. Automatic return. You can renew once if nobody is waiting.','Borrow for 7 days'],print:['Borrow a print copy?',b.title+' uses 1 L of bag space. Return by '+short227(G.day+13)+' at any open branch.','Check out'],hold:['Join the waitlist?',b.title+' · Ready '+short227(G.day+bookState363(b).wait)+'. We’ll reserve it for two days. No charge.','Place hold'],cancel:['Cancel this hold?',b.title+' will go to the next reader.','Release hold'],return:['Return book?',b.title+' · Your reading progress and bookmark will stay here.','Return now'],renew:['Renew loan?',b.title+' · One extension of '+(item363(b.key)?.loan?.print?14:7)+' days.','Renew now']}[act];
 const who=p;
 confirmBox(h[0],esc(h[1]),()=>{
  const ok=who===p&&libraryAction363(b.key,act,o);back();
  if(!ok)return toast(readerSafe363()||'Availability changed. Check your loan, funds and bag space.');
  if(!o.physical&&!o.pc)useCharge(handUnit(),.04);
  toast(({card:'Card issued',buy:'Added to My books',borrow:'E-book borrowed',print:'Checked out',hold:'Hold placed',cancel:'Hold canceled',return:'Book returned',renew:'Loan extended'})[act],'var(--green)')
 },h[2])
}
function branchButton364(){return cmd364('Find a library',()=>{openMap();if(current()?.id==='map'&&mapAvailable160()){switchMap('all');updateFilter361(current().arg,'read')}},'',false,'pin')}
function signup364(o,b){
 const ok=!!desk363()||net364(o);
 return `<div class="leafNote364"><strong>Free library card</strong><p>Borrow up to three titles. No subscription or late fees.</p>${ok?cmd364('Get a card',()=>loanCommand364(o,b,'card'),'main364',!!readerSafe363(),'file'):o.physical?cmd364('Open Books on phone',()=>openLeaf363('',false,'library'),'main364',!phone361(),'phone'):'<p>Connect to the network or visit a library to sign up.</p>'}</div>`
}
function weekly364(w){return Array.from({length:10},(_,i)=>edition363(id363(w,i)))}
function recommend364(b,entries){
 let n=p.f.likes.includes(b.taste)?9:0;
 if(historySkills[p.f.background]?.[1]===b.skill)n+=5;
 for(const [k,v] of entries){if(!v.stars)continue;const i=+k.slice(1)%10;if(b.taste===trades363[i]||b.skill===learns363[i])n+=v.stars-3}
 return n+(b.seed%100)/100
}
function discover364(o,entries){
 const week=issue363(),w=o.issue??week,books=weekly364(w),last=entries.find(([,e])=>e.page>0&&e.page<3);
 const resume=last&&w===week,hero=resume?edition363(last[0]):books[0];
 const list=books.filter(b=>b.key!==hero.key).map(b=>[b,recommend364(b,entries)]).sort((a,b)=>b[1]-a[1]).map(row=>row[0]);
 const shift=n=>{o.issue=w+n;o.offset317=0;redraw()};
 return `<div class="week364"><div>${tag364('Leafline · Issue '+String(w+1).padStart(2,'0'))}<h2>${w===week?'This week':short227(w*7+1,true)}</h2></div><div><button aria-label="Previous issue" ${action(()=>shift(-1))} ${w?'':'disabled'}>${ic('back',18)}</button><button aria-label="Next issue" ${action(()=>shift(1))} ${w===week?'disabled':''}>${ic('right',18)}</button></div></div><button class="lead364" ${action(()=>volume364(o,hero.key))}>${cover364(hero)}<span>${tag364(resume?'Keep reading':'Free story')}<strong>${esc(hero.title)}</strong><small>${esc(resume?'Page '+(last[1].page+1)+' of 3 · '+hero.author:hero.blurb)}</small><em>${resume?'Continue':'Open book'} ${ic('right',14)}</em></span></button><h3>Picked for you</h3>${rowGrid364(o,list.slice(0,3))}<h3>More from Palmera</h3>${rowGrid364(o,list.slice(3))}<p>New on Mondays · Stories are fiction. The money and travel guides use examples from Palmera.</p>`
}
function library364(o,entries){
 const f=leaf363(),desk=desk363(),loans=entries.filter(([,e])=>e.loan),holds=entries.filter(([,e])=>e.hold);
 const sample=edition363(id363(issue363(),0));
 const card=f.card?`<section class="card364">${ic('book',24)}${tag364('Palmera Public Library')}<h3>${esc(p.f.name)}</h3><span>PL · ${String(mix69(G.seed,vacancySeed(p.id),363)%100000000).padStart(8,'0')} · ${loans.length}/3 loans</span></section>`:signup364(o,sample);
 const bold=(label,rows)=>rows.length?`<h3>${label}</h3>${rows.map(([k,e])=>bookRow364(o,edition363(k),account364(e))).join('')}`:'';
 return `${card}${desk?`<section class="leafNote364"><strong>${esc(desk.n)}</strong><p>Read any title here. Print loans last 14 days and can be returned to any branch.</p></section>`:''}${bold('Checked out',loans)}${bold('Holds',holds)}<div class="week364"><h3>${desk?'On the shelves':'Weekly catalog'}</h3>${branchButton364()}</div>${rowGrid364(o,weekly364(issue363()))}`
}
function mine364(o,entries){
 const f=leaf363(),done=entries.filter(([,v])=>v.page===3),streak=G.day-f.day>1?0:f.streak;
 const tabs=[['All',()=>true],['Reading',v=>v.page>0&&v.page<3],['Saved',v=>v.star||v.mark],['Owned',v=>v.owned],['Finished',v=>v.page===3]];
 const which=o.filter364||0;
 const results=entries.filter(([,v])=>(v.page||v.owned||v.mark||v.star||v.loan||v.hold)&&tabs[which][1](v));
 return `<h2>${esc(shortName(p))}’s shelf</h2><div class="count364"><span><b>${done.length}</b>Finished</span><span><b>${f.seconds<60&&f.seconds?'&lt;1':Math.round(f.seconds/60)}</b>Min read</span><span><b>${streak}</b>Day streak</span></div><div class="filters364">${tabs.map(([txt],i)=>`<button aria-pressed="${i===which}" ${action(()=>{o.filter364=i;o.offset317=0;redraw()})}>${txt}</button>`).join('')}</div>`+(results.length?results.map(([k,e])=>bookRow364(o,edition363(k),account364(e))).join(''):`<p>No titles here yet. Start this week’s free story, get a card or save a book for later.</p>`+cmd364('Explore books',()=>{o.tab='discover';redraw()},'main364'))
}
V.shelf364=o=>{
 const tab=o.tab||'discover',items=list363(),week=issue363();
 const go=k=>{o.tab=k;o.offset317=0;o.find317='';o.issue=week;redraw()};
 const nav=simpleTabs352([['discover','Discover','sun'],['mine','My books','book'],['library','Library','file'],['search','Search','search']],tab,go,'Books');
 let body;
 if(tab==='mine')body=mine364(o,items);else if(tab==='library')body=library364(o,items);else if(tab==='search'){
  const ids=Array.from({length:Math.min(week+1,6)},(_,i)=>weekly364(week-i).map(b=>b.key)).flat();
  const list=[...new Set(ids.concat(items.map(([k])=>k)))];
  body=`<h2>Find a book</h2>${search317('Title, author or subject',o)}<p>Recent issues & your shelf · <span id="count317"></span> titles</p>${list.map(k=>bookRow364(o,edition363(k),'',true)).join('')}<p id="nothing317">No matches. Try a subject like music or cooking.</p>`
 }else body=discover364(o,items);
 return leafFrame364(o,o.physical?(desk363()?'Reading room':'Bookshelf'):'Books',body,nav)
};
function review364(b){
 const e=item363(b.key);if(!e||e.page!==3)return '';
 const q=b.review,answered=e.answer>=0;
 const answers=q.answers.map((ans,i)=>cmd364(ans,()=>{if(recall363(b,i))redraw(true)},i===e.answer?'main364':'',answered)).join('');
 return `<section class="leafNote364 recall364">${tag364('Reading check')}<h3>${esc(q.prompt)}</h3>${answered?`<p><b>${e.answer===q.right?'That’s right.':'You chose '+esc(q.answers[e.answer])+'.'}</b> ${esc(q.why)}</p>`:`<div class="pair364">${answers}</div>`}<div class="stars364"><span>${e.stars?'Your rating':'Rate this read'}</span>${[1,2,3,4,5].map(n=>`<button type="button" aria-label="${n} star${n===1?'':'s'}" aria-pressed="${n<=e.stars}" ${action(()=>{e.stars=e.stars===n?0:n;saveTimer=39;redraw(true)})}>${ic('star',19)}</button>`).join('')}</div></section>`
}
function acquire364(o,b,e,s){
 if(!b.price)return '<p>Free edition · Keep reading on any device.</p>';
 const blocked=readerSafe363(),desk=desk363(),online=net364(o),f=leaf363(),l=e?.loan,h=e?.hold;
 const cmd=(label,act,off=false,primary=false)=>cmd364(label,()=>loanCommand364(o,b,act),primary?'main364':'',off||!!blocked);
 if(o.physical&&!desk&&s.digital)return '<p>Your digital copy is in Books.</p>'+cmd364('Open in Books',()=>openLeaf363(b.key),'main364',!phone361(),'phone');
 if(e?.owned)return '<p>Purchased e-book · On your personal shelf.</p>';
 if(l){
  const service=!!desk||online;
  return `<section class="leafNote364"><strong>${esc(account364(e))}</strong><p>${l.print?'From '+esc(L[l.branch].n)+' · 1 L. Bring to any open branch.':'Auto-return at midnight after the last day.'} ${l.renewed?'Already renewed.':!s.renew&&!overdue363(e)?'Renewal unavailable. Another reader is waiting.':''}</p><div class="pair364">${s.renew?cmd('Renew','renew',!service):''}${cmd('Return','return',l.print?!desk:!service)}</div>${l.print&&!desk?branchButton364():''}</section>`
 }
 const canPrint=!!desk&&!s.block,room=usedSpace(G.inv)<bagLimit();
 let out=f.card?'':signup364(o,b);
 if(f.card){
  if(s.block)out+=`<p>${s.block}</p>`;
  if(!s.block&&online){
   if(h&&!s.ready)out+=`<p>Hold · Ready ${short227(h.ready,true)}</p>`;
   else if(s.wait)out+=`<p>No digital copy available. ${s.holdFull?'You have two holds.':'Est. '+s.wait+' day'+(s.wait===1?'':'s')+' wait.'}</p>`+cmd('Place a hold','hold',s.holdFull,true);
   else out+=cmd(s.ready?'Claim e-book':'Borrow e-book','borrow',false,!desk)
  }
  if(canPrint)out+=cmd(room?'Borrow print · 14 days':'Need 1 L of bag space','print',!room,true);
  if(h)out+=cmd('Cancel hold','cancel',!online&&!desk)
 }
 if(online)out+=cmd('Buy e-book · '+money(b.price),'buy',G.cash<b.price);
 else if(!desk)out+=o.physical?cmd364('Open in Books',()=>openLeaf363(b.key),'',!phone361(),'phone'):'<p>Connect to borrow or buy a digital copy.</p>';
 return out
}
function canRead364(o,b){const s=bookState363(b);return s.printed||s.digital&&(!o.physical||!b.price)}
function read364(o,b,i){
 const page=canRead364(o,b)?cl(i,0,2):0;if(!valid363(b.key)||page>(item363(b.key)?.page||0))return;
 show('page364',{...bind364(o),key:b.key,index:page})
}
V.volume364=o=>{
 if(!valid363(o.key))return leafFrame364(o,'Books','<p>That edition is not in this city yet.</p>');
 const b=edition363(o.key),e=item363(b.key),s=bookState363(b),available=canRead364(o,b),index=e?.page===3?0:e?.page||0;
 const save=()=>{const r=entry363(b.key);if(!r)return;r.star=!r.star;r.at=now();saveTimer=39;redraw(true)};
 const label=!available?'Read sample':e?.page===3?'Read again':index?'Resume · Page '+(index+1):'Start reading';
 const tools=key305('book',e?.star?'Remove from saved':'Save for later',save,e?.star?'saved364':'',20);
 const actions=cmd364(label,()=>read364(o,b,index),'main364',false,'book')+(available&&e?.mark?cmd364('Bookmark · Page '+e.mark,()=>read364(o,b,e.mark-1),'',false,'file'):'');
 const body=`<div class="volume364">${cover364(b)}<div>${tag364(b.genre)}<h2>${esc(b.title)}</h2><span>${esc(b.author)}</span><small>${month364(b)} · ${b.words} words</small></div></div><p class="blurb364">${esc(b.blurb)}</p>${actions}${e?.page===3?review364(b):''}${acquire364(o,b,e,s)}<h3>In this edition</h3>${b.chapters.map(([t],i)=>`<button class="contents364" ${action(()=>read364(o,b,i))} ${i&&(!available||i>(e?.page||0))?'disabled':''}><span>0${i+1}</span>${esc(t)}${ic(e?.page>i?'check':'right',16)}</button>`).join('')}<h3>Around the city</h3>${cmd364(L[b.place].n,()=>openMap(b.place),'',false,'pin')}`;
 return leafFrame364(o,'Book details',body,'',tools)
};
function nextPage364(o,b,i){
 const gate=readerSafe363(),view=current();if(gate)return toast(gate);
 if(o.index!==i||!canRead364(o,b)||i>(item363(b.key)?.page||0))return;
 const actor=p,seconds=chapterTime363(b,i),unit=client305(o);
 guardTime(seconds/3600,()=>{
  if(view!==current()||view.arg!==o||p!==actor||readerSafe363()||i!==o.index||!canRead364(o,b))return;
  if(!o.physical){if(!unit.pc&&!phone361()||unit.pc&&!usable300(unit))return redraw();if(!unit.pc)useCharge(unit,.06+seconds*.0015)}
  const trial=now();advance(seconds/3600);
  if(p!==actor||G.over||current()!==view||now()-trial<seconds/3600-1e-5||!canRead364(o,b)||!settlePage363(b,i,seconds))return current()===view?redraw():undefined;
  if(i===2){o.index=3;back();if(current()?.id==='volume364'){current().arg.offset317=0;redraw()}return}
  o.index++;o.offset317=0;o.options=false;redraw()
 })
}
function settleIn364(o,b,i){
 const owner=p,lot=p.lot,keep=seat244(),seat=keep?.station||closestFixture(['sofa','bed','bed2','table','shelf']);
 if(!seat||readerSafe363()||!canRead364(o,b))return toast('Choose an available reading spot.');
 const begin=()=>{
  if(owner!==p||lot!==p.lot||o.index!==i||!canRead364(o,b)||readerSafe363())return;
  const seated=chairs198.includes(seat.k);
  livedStep(seated?'lounge198':'shelf','Read · '+b.title,.25,0,seat,{seat244:!!keep,lounge198:'book',category:'solo',seconds:7.3,parts:['Find a quiet spot',b.chapters[i][0],'Mark the page']},()=>{
   if(owner!==p||lot!==p.lot||!canRead364(o,b)||!settlePage363(b,i,900))return;
   const e=item363(b.key);e.mark=i<2?i+2:0;toast(i<2?'Bookmark · Page '+(i+2):'Finished · '+b.title,'var(--green)')
  })
 };
 guardTime(.25,begin)
}
function settings364(f,o){
 const ch=(k,n)=>{o.offset317=0;f[k]=n;saveTimer=39;redraw()};
 const select=(key,opts)=>`<div>${opts.map((v,i)=>`<button aria-pressed="${Number(f[key])===i}" ${action(()=>ch(key,key==='plain'?!!i:i))}>${v}</button>`).join('')}</div>`;
 return `<section class="readingPrefs364">${select('paper',['Paper','Sepia','Night'])}${select('font',['Small','Default','Large','XL'])}${select('plain',['Serif','Sans serif'])}</section>`
}
V.page364=o=>{
 if(!valid363(o.key))return leafFrame364(o,'Books','<p>This edition is unavailable.</p>');
 const b=edition363(o.key),e=item363(b.key),f=leaf363(),i=o.index,allowed=canRead364(o,b),mark=e?.mark===i+1;
 if(i>2||i>0&&!allowed)return leafFrame364(o,'Loan ended','<p>Your place is saved. Return to the book to check availability.</p>',cmd364('Book details',back));
 const toggle=()=>{const r=entry363(b.key);if(!r)return;r.mark=mark?0:i+1;r.at=now();saveTimer=38;redraw(true)};
 const tools=`<button aria-label="Reading settings" class="aa364" ${action(()=>{o.options=!o.options;o.offset317=0;redraw()})}>Aa</button>`+key305('book',mark?'Remove bookmark':'Bookmark page',toggle,mark?'saved364':'',19);
 const why=readerSafe363(),sec=chapterTime363(b,i),title=b.chapters[i][0];
 const foot=`<div class="pager364">${key305('back','Previous page',()=>{if(i>0){o.index--;o.offset317=0;redraw()}else back()})}<span>${i+1} / 3</span>${cmd364(allowed?(i===2?'Finish':'Next page')+' · '+sec+'s':'End sample',allowed?()=>nextPage364(o,b,i):back,'main364',!!(allowed&&why))}</div>`;
 const note=()=>editor228(null,0,{title:b.title,body:`“${b.chapters[i][1]}”\n— ${b.author}, p. ${i+1} · Leafline`,color:2});
 const body=`${o.options?settings364(f,o):''}<article class="prose364 ${f.plain?'sans364':''}" style="--type364:${[15,17.5,20,24][f.font]}px">${tag364((allowed?'':'Sample · ')+b.title)}<h2>${esc(title)}</h2>${b.chapters[i].slice(1).map(t=>`<p>${esc(t)}</p>`).join('')}</article>${why?`<p>${esc(why)}</p>`:''}<div class="notes364">${!o.physical?cmd364('Quote in Jotpad',note,'',false,'file'):''}${allowed&&o.physical&&p.lot?cmd364('Settle in · 15 min',()=>settleIn364(o,b,i),'',!!why,'clock'):''}</div>`;
 return leafFrame364(o,'Reading',body,foot,tools,'reader364 paper364-'+f.paper)
};
