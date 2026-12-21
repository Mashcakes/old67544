const colors318=['#3189ef','#9567df','#e78b20','#11a584','#db5b82','#0c98aa','#bc6a42','#658146'];
V.label318=o=>{
 const book=G.diary227,lists=book.lists318??=[],target=ui.at(-2)?.arg;
 const edit=Number.isInteger(o.edit),save=()=>{
  const name=$('name318').value.trim();
  if(!name||lists318().some((v,i)=>i!==o.edit&&foldText(v)===foldText(name)))return $('error318').textContent='Choose a different list name.';
  if(edit)lists[o.edit-4]=name;
  else if(lists.length<8){lists.push(name);target.list=lists.length+3;target.tab='All';target.offset317=0;target.find317=''}else return;
  saveTimer=38;back()
 };
 const remove=()=>confirmBox('Delete this list?','All its reminders will move to Personal. Their alerts and checklists will stay intact.',()=>{
  if(!lists[o.edit-4])return back();
  for(const t of book.events)if(t.task291&&t.list291>=o.edit)t.list291=t.list291===o.edit?0:t.list291-1;
  lists.splice(o.edit-4,1);target.list=-1;target.offset317=0;saveTimer=38;back();back()
 },'Delete');
 const body=`<div class="inputs227"><label>List name<input id="name318" value="${edit?esc(lists[o.edit-4]):''}" maxlength="30" autocomplete="off" placeholder="List name"></label><span role="alert" id="error318"></span>${edit?btn('Delete list',remove,'fill bad'):''}</div>`;
 return sheet317(edit?'Edit list':'New list','Household · Reminders',body,btn('Cancel',back)+btn('Save',save,'primary'))
};
function planTask318(t,d){
 const item=plan308(d).items.find(v=>v.task===t);
 if(!item)return toast('Reopen your schedule.');
 opening308(d,item.source)
}
function todo318(o,u,t,d,done){
 const key=t.id+':'+d,steps=t.steps318||[],bits=t.ticks318?.[d]||0,open=o.steps318===key;
 const checked=steps.filter((_,i)=>bits&1<<i).length;
 const name=esc(t.name),where=place232(t.place232),list=lists318()[t.list291];
 const date=d===G.day?'Today':d===G.day+1?'Tomorrow':short227(d,date227(d).getUTCFullYear()!==date227(G.day).getUTCFullYear());
 const overdue=!done&&(d-1)*24+t.minute/60<now(),when=date+' · '+deviceTime237(t.minute/60,u);
 const tags=[list,t.repeat?pattern291(t):'',t.bell306?.enabled?'Clock alarm':t.lead<0?'Silent':''].filter(Boolean).join(' · ');
 const find=foldText([t.name,t.memo,...steps,where?.n,when,tags,templates307[t.type307]?.[0]].join(' '));
 const flag=()=>{t.high291=!t.high291;saveTimer=38;redraw(true)};
 const mark=()=>check291(t,d),detail=()=>show('entry227',{id:t.id,day:d});
 const checklist=!done&&steps.length?`<button aria-expanded="${open}" ${action(()=>{o.steps318=open?'':key;redraw(true)})}>${glyph305('steps318',15)} ${checked}/${steps.length} subtasks</button>`:'';
 const children=open&&!done?steps.map((s,i)=>`<button role="checkbox" aria-checked="${!!(bits&1<<i)}" ${action(()=>tick318(t,d,i))}><i>${bits&1<<i?ic('check',12):''}</i><span>${esc(s)}</span></button>`).join(''):'';
 const place=where?`<button aria-label="Map ${esc(where.n)}" ${action(()=>openMap(where.id))}>${ic('pin',14)}${esc(where.n)}</button>`:'';
 const plan=!done&&d>=G.day&&d<=G.day+6?`<button aria-label="Plan ${name}" ${action(()=>planTask318(t,d))}>${ic('calendar',14)}Plan</button>`:'';
 return `<article class="line318 ${done?'done318':''}" data-find317="${esc(find)}" style="--tone:${colors318[t.list291%colors318.length]}"><button class="tick318" aria-label="${done?'Reopen':'Complete'} ${name}" ${action(mark)}><i>${done?ic('check',13):''}</i></button><div><button class="title318" ${action(detail)}><b>${name}</b>${t.memo?`<small>${esc(t.memo)}</small>`:''}<span class="${overdue?'late318':''}">${esc(when)}</span><small>${esc(tags)}</small></button><div class="act318">${checklist}${plan}${place}</div><div class="kids318">${children}</div></div>${key305(osOf43(u)==='fruit'?'flag':'star',(t.high291?'Unflag ':'Flag ')+t.name,flag,'flag318','18',`aria-pressed="${!!t.high291}"`)}</article>`
}
V.lists291=o=>{
 const u=client305(o),issue=power305(u);if(issue)return issue;
 const fruit=osOf43(u)==='fruit',title=fruit?'Reminders':'Tasks',lists=lists318(),{active,history}=tasks291();
 const chosen=o.list=Number.isInteger(o.list)&&o.list<lists.length?o.list:-1,tab=o.tab||'All',done=tab==='Done',label=chosen<0?'All lists':lists[chosen];
 const inList=r=>chosen===-1||r.t.list291===chosen;
 const showAll=active.filter(inList),sets={All:showAll,Today:showAll.filter(r=>r.d<=G.day),Flagged:showAll.filter(r=>r.t.high291),Done:history.filter(inList)};
 const sort=u.data.sort318||0,rows=sets[tab]||showAll;
 if(!done)rows.sort(sort===2?(a,b)=>a.t.name.localeCompare(b.t.name):((a,b)=>(sort?+b.t.high291-+a.t.high291:0)||a.d-b.d||a.t.minute-b.t.minute));
 const filter=(k,v)=>{o.page=0;o[k]=v;o.offset317=0;o.find317='';redraw()};
 const smart=Object.entries(sets).map(([s,list],i)=>`<button style="--tone:${['#4189e9','#ef595a','#e99820','#159576'][i]}" aria-label="${s}" aria-pressed="${s===tab}" ${action(()=>filter('tab',s))}><i>${glyph305(['folder','calendar',fruit?'flag':'star','check'][i],15)}</i><b>${list.length}</b><span>${s}</span></button>`).join('');
 const select=`<select aria-label="List" ${change(v=>filter('list',+v))}>${['All lists',...lists].map((v,i)=>`<option ${i-1===chosen?'selected':''} value="${i-1}">${esc(v)}</option>`).join('')}</select>`;
 const create=lists.length<12?key305('folder','New list',()=>show('label318')):'';
 const edit=chosen>=4?key305('write','Edit list',()=>show('label318',{edit:chosen}),'',17):'';
 const order=done?'':`<label class="sort318">${glyph305('sort318',16)}<select aria-label="Sort by" ${change(v=>{u.data.sort318=+v;saveTimer=39;o.offset317=0;redraw()})}>${['Due date','Priority','Name'].map((v,i)=>`<option value="${i}" ${i===sort?'selected':''}>${v}</option>`).join('')}</select></label>`;
 const controls=`<div class="controls318">${select}${edit}${order}</div>`;
 const page=done?Math.min(o.page||0,Math.max(0,Math.ceil(rows.length/60)-1)):0;
 const body=(done?rows.slice(page*60,page*60+60):rows).map(({t,d})=>todo318(o,u,t,d,done)).join('');
 const more=done&&rows.length>60?`<div class="more318">${btn('Previous',()=>filter('page',page-1),'small',page<1)}${page+1} / ${Math.ceil(rows.length/60)}${btn('Next',()=>filter('page',page+1),'small',rows.length<=60*(page+1))}</div>`:'';
 const series=tab==='All'&&chosen===-1?series307():'';
 const add=()=>show('entry227',{task291:true,day:Math.max(G.day,o.day||G.day),list291:Math.max(0,chosen),high318:tab==='Flagged'});
 const empty=rows.length?'No matches':done?'Nothing completed yet':tab==='Today'?'All caught up':tab==='Flagged'?'No flagged reminders':fruit?'No reminders':'No tasks';
 const blank=`<div class="blank318" id="nothing317" ${body?'hidden':''}>${glyph305(done?'check':'steps318',31)}<strong>${empty}</strong><small>${rows.length?'Try a different search.':done?'Completed items can be reopened here.':tab==='Flagged'?'Flag an item to keep it here.':'Add a reminder for '+(chosen<0?'your household':esc(label))+'.'}</small></div>`;
 const nav=bar317(u,title,create+key305('calendar','Calendar',()=>show('calendar',{day:o.day||G.day})));
 const foot=command317('Planner','clock',()=>openPlanning272(o.day||G.day),'')+command317(fruit?'New reminder':'New task','plus',add,'new318',fruit?'New reminder':'New task');
 return frame305(u,'tasks318',nav+`<div class="scroll305 spread318 ${fruit?'':'material318'}"><aside>${search317(done&&more?'Search this page':'Search '+title.toLowerCase(),o)}<div class="smart318">${smart}</div>${controls}</aside><section class="items318">${body}${blank}${more}${series?`<div class="series318">${series}</div>`:''}</section></div><footer class="dock317">${foot}</footer>`)
};
