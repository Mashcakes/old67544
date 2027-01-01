// Palmera's 2026 employers. Earnings are scaled to one city shift.
const postings719={
 service:['Vehicle service','mechanic',7,16,174,'Parts runner|Service writer|Shop mechanic|Diagnostic lead|Service director'],
 addr245:['Performance engineering','mechanic',10,18,196,'Dyno assistant|Test technician|Calibration technician|Powertrain specialist|Lab director'],
 addr433:['Suspension & tires','mechanic',8,16,177,'Tire associate|Alignment apprentice|Suspension mechanic|Fitment lead|Shop manager'],
 addr365:['Automotive graphics','art',9,17,168,'Print assistant|Vinyl installer|Livery designer|Paint lead|Studio manager'],
 dealer:['Dealership operations','social',9,16,170,'Vehicle porter|Delivery specialist|Sales consultant|Floor manager|Dealer principal'],
 race:['Motorsport operations','mechanic',9,19,180,'Grid assistant|Race support|Pit technician|Crew chief|Track superintendent'],
 portables:['Consumer electronics','logic',8,18,162,'Device host|Setup associate|Repair technician|Systems specialist|Service manager'],
 equity:['Capital markets','logic',8,14,199,'Records associate|Trade support clerk|Research analyst|Portfolio lead|Operations director'],
 union:['Labor relations','social',8,13,173,'Office aide|Member advocate|Field organizer|Regional organizer|Union director'],
 station:['Police support','logic',7,18,171,'Records aide|Intake clerk|Dispatch trainee|Communications specialist|Dispatch supervisor'],
 museo:['Museum services','art',9,16,156,'Gallery attendant|Tour guide|Exhibits assistant|Exhibits curator|Gallery director'],
 atelier:['Clothing alterations','art',9,18,161,'Fitting assistant|Alterations clerk|Tailor|Pattern maker|Master tailor'],
 unionFoods:['Food retail','social',6,18,140,'Grocery bagger|Cashier|Produce lead|Department head|Store manager'],
 harbor:['Convenience retail','body',6,18,141,'Stocker|Counter clerk|Shift lead|Store supervisor|General manager'],
 cantina:['Restaurant service','cooking',6,19,149,'Host|Server|Breakfast cook|Kitchen lead|Restaurant manager'],
 arcade:['Arcade operations','mechanic',10,20,154,'Floor host|Game attendant|Cabinet technician|Technical lead|Arcade manager'],
 boathouse:['Beach services','cleaning',6,17,144,'Towel attendant|Beach attendant|Rental coordinator|Facilities lead|Site supervisor'],
 gasCenter:['Service station','social',6,20,143,'Sales attendant|Register clerk|Shift lead|Assistant manager|Station manager'],
 beacon:['Visitor services','social',9,15,156,'Greeter|Visitor guide|Program aide|Interpretation lead|Site manager']
};
for(const [id,d] of Object.entries(postings719))if(!careers[id])careers[id]=[...d.slice(0,5),d[5].split('|')];
const jobs719=(age,area='')=>Object.entries(careers).filter(([id,j])=>L[id]&&(!area||j[1]===area)&&(age>=21||!['club','mesaCasino'].includes(id))).sort((a,b)=>a[1][0].localeCompare(b[1][0]));
const labels719=list=>Object.fromEntries(list.map(([id,j])=>[id,j[0]+' · '+L[id].n]));
function entry719(o){
 const open=what=>{o.tab='world';o.edit719=what;o.closeUp=false;redraw();$('choices719')?.scrollIntoView({block:'nearest'})};
 return `<div class="start719">${btn('Work & money',()=>open('work'),'small grow',false,'job')}${btn('Family history',()=>open('family'),'small grow',false,'people')}</div>`
}
function editor719(o,f){
 const d=o.edits??={},r=o.roll,role=d.role||r.id,level=+(d.level??(role===r.id?r.level:0)),job=careers[role],age=int(f.age,27,18,99);
 const toggle=k=>{o.edit719=o.edit719===k?'':k;redraw(true)};
 const tab=(k,title,icon)=>btn(title,()=>toggle(k),'small grow '+(o.edit719===k?'selected':''),false,icon);
 const nav=`<div class="start719" id="choices719">${tab('work','Work & money','job')}${tab('family','Family history','people')}</div>`;
 if(!o.edit719)return nav;
 const done=`<div class="start719">${btn('Done',()=>toggle(o.edit719),'primary small grow',false,'check')}</div>`;
 if(o.edit719==='family')return nav+'<section class="file719">'+kinEdit666(o,f)+done+'</section>';
 const roleSet=id=>{d.role=id;delete d.school;delete d.level;redraw(true)};
 const key=o.job719&&o.job719===job?.[1]?o.job719:'',all=jobs719(age),list=key?jobs719(age,key):all;
 const groups=Object.fromEntries([...new Set(all.map(([,j])=>j[1]))].sort().map(k=>[k,k[0].toUpperCase()+k.slice(1)]));
 const work=select('Field',key,{'':'All fields · '+all.length+' workplaces',...groups},v=>{o.job719=v;if(v&&v!==job?.[1])roleSet(jobs719(age,v)[0][0]);else redraw(true)})+select('Work or study',role,{...(!key?{college:'Westgate University'}:{}),...labels719(list)},roleSet);
 const position=role==='college'?select('Major',d.school||r.school||'General Studies',Object.fromEntries(Object.keys(programs).map(n=>[n,n])),v=>{d.school=v;redraw(true)}):select('Career level',level,job[5],v=>{d.level=+v;redraw(true)})+`<div class="pay719"><span>${usClock44(job[2])} – ${usClock44(lastClockIn(role))} start</span><b>${money(Math.round(job[4]*(1+level*.5)))} base / shift</b></div>`;
 const balances=purse666(o,rollSummary(o));
 const amount=(k,label)=>`<label class="field"><span>${label}</span><input type="number" inputmode="numeric" value="${balances[k]}" min="0" max="10000000" step="1" ${change((v,el)=>{
  d[k]=int(v,0,0,10000000);if(+v!==d[k])el.value=d[k];const n=purse666(o,rollSummary(o));const summary=$('panel').querySelector('[data-summary719]');if(summary)summary.innerHTML=timeFact('Cash / savings',money(n.cash)+' / '+money(n.bank))
 })}></label>`;
 return `${nav}<section class="file719">${work}${position}<div class="pair719">${amount('cash','Starting cash ($)')}${amount('bank','Starting savings ($)')}</div><small>Starting balances only. After you move in, pay follows your shifts and promotions.</small>${done}</section>`
}
function checkKin719(k,f){
 const age=int(f.age,27,18,99);for(const b of [k.ma,k.pa]){b.age=int(b.age,age+25,Math.min(112,age+18),112);if(age>94)b.s='dead'}
 if(age<18)k.kids=[];for(const b of k.kids){b.age=int(b.age,0,0,age-18);if(b.age<18)b.s='far'}
}
function parents719(o,f,k){
 checkKin719(k,f);const age=int(f.age,27,18,99);
 const set=(b,field,v,repaint=false)=>{b[field]=v;k.custom719=true;if(repaint)redraw(true)};
 const family=(b,title,lo,hi)=>input(title+' name',b.n,v=>{if(v.trim())set(b,'n',v.trim().slice(0,34))},34)+`<label class="field"><span>${title} age</span><input type="number" min="${lo}" max="${hi}" value="${b.age}" ${change(v=>set(b,'age',int(v,b.age,lo,hi)))}></label>`;
 const parent=(b,title)=>`<div class="kin719"><h3>${title}</h3><div class="pair719 name719">${family(b,title,b.s==='dead'?18:Math.min(112,age+18),112)}</div>`+(b.s==='dead'?'':select('Relationship with '+title.toLowerCase(),b.bond??'',{'':'Based on upbringing',6:'Out of contact',29:'Distant',67:'On good terms',91:'Very close'},v=>{k.custom719=true;if(v)b.bond=+v;else delete b.bond;redraw(true)})+(b.s==='near'?select(title+'’s workplace',b.work719||'',{'':'As rolled',...labels719(jobs719(99))},v=>set(b,'work719',v,true)):''))+'</div>';
 return parent(k.ma,'Mother')+parent(k.pa,'Father')+select('Children from a previous relationship',k.kids.length,{0:'None',1:'One',2:'Two',3:'Three',4:'Four',5:'Five'},v=>{
  k.custom719=true;k.kids.length=Math.min(k.kids.length,+v);while(k.kids.length<+v){const g=k.kids.length%2?'man':'woman';k.kids.push({g,age:Math.max(0,age-27-3*k.kids.length),n:pick(firstNames[g])+' '+(f.name.trim().split(/\s+/).at(-1)||''),s:'far'})}redraw(true)
 })+k.kids.map((b,i)=>`<div class="pair719 name719">${family(b,'Child '+(i+1),0,age-18)}</div>`).join('')+(k.kids.length?'<small>Children live separately. Stay in touch through Family.</small>':'')
}
