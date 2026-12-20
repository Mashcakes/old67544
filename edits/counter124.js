// Only fictional collectibles are craftable. An order consumes supplies
// on completion, not when a preview opens or an action is interrupted.
const projects124=[
 {title:'Night mix',item:1,source:-1,cost:29,h:.63,skill:'art',line:'The last song cuts off early. Which version goes on the record?',choices:['Short edit','Long fade'],replies:['A clean break, right on the beat.','The final chord hangs in the air.']},
 {title:'Second hand',item:2,source:0,cost:11,h:.78,skill:'mechanic',line:'Two finishes are laid out for the watch.',choices:['Brushed steel','Midnight blue'],replies:['Fine lines catch the light.','A blue face and a dark strap.']},
 {title:'Aftershow',item:6,source:1,cost:8,h:.44,skill:'art',line:'The record sleeve has room for a concert pass design.',choices:['Neon type','Palm silhouette'],replies:['Bright letters fill the margins.','A black palm against the sunset.']}
];
function bench124(){return p.lot===homeId()?closestFixture(['table']):p.lot===crewOf()?.base&&insideOpen(L[p.lot])?closestFixture(['pallet','desk','table','bar']):null}
function craftIssue124(m,o){
 if(!m||m!==memberFile()||G.heat||G.rideJob||p.q.length||G.surrender||scene?.target)return 'Finish your current activity first.';
 if(!bench124())return 'Work at a table at home or visit your crew during opening hours.';
 if(o.source>=0&&!m.goods[o.source])return 'Missing '+wares[o.source].special+'.';
 if(o.source<0&&stockTotal(m)>=12)return 'Make room in Supplies.';
 if(G.cash<o.cost)return 'Not enough cash for materials.';
 return ''
}
function studio124(m){
 const c=crewOf(),f=bench124();
 const top=f?`<div class="note">${esc(L[p.lot].n)} · ${FURN[f.k][0]}<br>${stockTotal(m)} of 12 lots in your bag.</div>`:`<p>Use a table at home or a work surface at ${esc(L[c.base].n)}.</p><div class="actions">${btn('Home',()=>openMap(homeId()),'small',false,'home')}${btn('Crew base',()=>openMap(c.base),'small',false,'pin')}</div>`;
 return top+`<div class="stack studio124">${projects124.map((o,i)=>{
  const a=wares[o.item],s=wares[o.source],reason=craftIssue124(m,o);
  return `<section style="--ink:${a.col}"><div class="between"><strong>${ic(a.icon,17)} ${o.title}</strong>${tag(Math.round(o.h*60)+' min')}</div><p>${s?s.special+' × 1 · '+m.goods[o.source]+' owned':'Studio supplies'} + ${money(o.cost)}<br>Creates 1 × ${a.special}</p>${reason&&f?`<small>${esc(reason)}</small>`:''}${btn('Make · '+money(o.cost),()=>make124(m,i),'small fill',!!reason,'tool')}</section>`
 }).join('')}</div><p>Unlicensed collectibles. Finished lots can be used or sold. A trade can affect your record. Cancel before finishing to keep your cash and materials.</p>`
}
function make124(m,i){
 const o=projects124[i],f=bench124();if(!o||craftIssue124(m,o))return;
 const v={project124:true,title:o.title,seconds:8.39*(1+handEffort120(p)),parts:['Lay out supplies','Choose a finish','Pack the order'],speaker:o.title,detail:o.line,choice:o.choices,replies:o.replies};
 livedStep('packUp',o.title,o.h,o.cost,f,v,()=>{
  if(v.answer==null||craftIssue124(m,o)||!roomFurniture().includes(f)||!spend(o.cost,o.title+' · materials'))return toast('Project canceled. No materials were used.');
  if(o.source>=0)m.goods[o.source]--;m.goods[o.item]++;m.spent+=o.cost;
  const name=wares[o.item].special;crewHistory(m,'Made '+name+' · '+o.choices[v.answer]+' · '+money(o.cost));
  skill(o.skill,.28);changeNeed({energy:-4,fun:7});Sound.play('win');banner(o.title,name+' added to Supplies');saveTimer=38
 })
}
function projectProp124(m,f){
 const v=p.q[0]?.live;if(!v?.project124)return;
 const c=crewOf()?.col||'#ddbb96',h=f.k==='table'?.854:f.prop==='bar'?1.117:1.038;
 box(0,h,.216,.574,.028,.387,'#5a5263');box(.033,h+.018,.184,.314,.018,.273,'#eedfbf');
 if(v.answer!=null){disc(.033,h+.039,.184,.096,.096,v.answer?'#294368':c,14);disc(.033,h+.043,.184,.028,.028,'#ffe8ae',7)}
}
function outreachLink124(){return tile('care','Health outreach','Drift · returns and confidential support',()=>show('outreach124'))}
V.outreach124=()=>{
 const m=memberFile(),here=atClinic120(),count=m?.goods?.[7]||0,k='outreach_'+p.id,busy=G.cool[k]>now();
 const service=()=>{
  if(!here||!count||m!==memberFile()||!atClinic120())return;
  const v={title:'Mercy outreach',category:'service',speaker:'Outreach nurse',seconds:7.36,parts:['Check in','Private conversation','Make a follow-up plan'],motions:['notes','duet','speaking'],choice:['Just return it','Talk it through'],detail:'We can take the sealed packets. Would you like a moment to talk, too?',replies:['Of course. You can come back any time.','I’m glad you asked. Let’s find some support.']};
  livedStep('notes',v.title,.25,0,closestFixture(['counter','desk']),v,()=>{
   if(memberFile()!==m||!m.goods[7]||p.lot!=='clinic')return;
   const n=m.goods[7];m.goods[7]=0;crewHistory(m,'Returned '+n+' sealed '+(n===1?'packet':'packets')+' to Mercy General.');
   if(v.answer===1){G.cool[k]=now()+24;stress(-12);moodlet('calm','A nurse listened without judging me.',6,41);msg('Mercy outreach','Thanks for coming in. Take a little time for yourself. Your follow-up is open in Health until '+dayStamp(G.cool[k])+'.')}
   saveTimer=38;banner('Returned to Mercy',n+' surrendered · no charge')
  })
 };
 const phone=()=>{
  if(!busy||p.q.length||!canTravel()||inFacility())return;
  livedStep('duet','Outreach call',.17,0,null,{title:'Outreach call',speaker:'Care coordinator',remote:true,parts:['Connect','Talk','Check in'],lines:['It’s Mercy. Is now a good time?','How have you felt since you came to see us?','I’ll leave the number on file. Take care.']},()=>{G.cool[k]=0;stress(-7);changeNeed({social:8});saveTimer=38;toast('Follow-up complete.')})
 };
 return panel('Health outreach','Mercy General · confidential',`<div class="note"><strong>Drift</strong><p>This fictional drug is banned in Palmera. A sealed packet has unknown contents and can’t be used or crafted. It can be returned to the hospital for free.</p>${timeFact('Carried',count+' sealed')}</div><div class="stack">${here?tile('care','Return all packets','15 min · no fee · removes these from Supplies',service,'',!count):tile('pin','Visit Mercy General','Find the outreach desk',()=>openMap('clinic'))}${busy?tile('phone','Call back','Available until '+dayStamp(G.cool[k]),phone,'',!!p.q.length||!canTravel()||inFacility()):''}</div><p>Returning stock does not cancel a deal, erase cases or change parole requirements.</p>`,btn('Back',back),'narrow','care')
}