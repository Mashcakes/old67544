function line421(owner,from,body){
 msg(from,body);
 const v=G.messages.at(-1);v.owner305=owner||'unassigned';return v
}
function direct421(owner,a,body){line421(owner,a.f.name,body).peer305=a.id}
function ticket421(r,from,body){line421(r.owner,from,body).case421=r.id}
const entry421=t=>!t.owner||t.owner===p.id||t.share421||t.task291&&t.list291===3;
function sharedEntry421(t,day=t.day){
 const who=G.people[t.owner],l=place232(t.place232);
 const body=`<h3>${esc(t.name)}</h3><p>${short227(day,true)} · ${plannerClock227(t.minute/60)}${t.task291?'':' · '+t.span+' min'}</p>${l?btn(esc(l.n),()=>openMap(l.id),'fill',false,'pin'):''}${t.memo?`<p>${esc(t.memo)}</p>`:''}`;
 const done=t.task291&&day>=G.day&&occurs227(t,day)?btn('Complete',()=>{if(entry421(t)&&occurs227(t,day))check291(t,day);back()},'primary'):'';
 return sheet317(t.task291?'Family reminder':'Shared event',who?'Shared by '+esc(who.f.name):'Household calendar',body,btn('Back',back)+done)
}
// Old receipts contain a public reference number, never a copy of the case.
// Use the validated ledger, not the character selected on the title screen.
function restoreLines421(g){
 const personal=new Set(['City Hall','Palmera 311','Palmera Police','Clock','Community support','Traffic desk','Safety']);
 for(const m of g.messages){
  if(m.owner305)continue;
  const number=m.t.match(/^(SR|PD)-(\d{5,7}) · /);
  if(number){
   const r=g.cases395.items.find(v=>v.id===+number[2]&&(v.kind==='report')===(number[1]==='PD'));
   if(r&&[desc395(r),'Palmera 311','Palmera Police'].includes(m.from)){
    m.owner305=r.owner;m.case421=r.id;continue
   }
  }
  if(m.entry227)m.owner305=g.diary227.events.find(e=>e.id===m.entry227)?.owner;
  if(m.owner305)continue;
  const peer=Object.values(g.people).find(a=>a.f.name===m.from);
  if(peer||m.entry227||personal.has(m.from)||m.from==='Palm Current'&&/Report received|A crew is en route/.test(m.t)||number&&Object.values(types395).some(row=>row[2]===m.from)){
   m.owner305=g.house.length===1?g.house[0]:'unassigned';
   if(peer)m.peer305=peer.id
  }
 }
}
function receipt421(v,u){
 if(!v.case421||v.owner305!==p.id)return '';
 const r=find395(v.case421);if(!r)return '';
 const read=()=>{
  if(v.owner305!==p.id||!find395(v.case421))return toast('This receipt is no longer available.');
  if(u.pc&&link230(u)==='Offline')return toast('Connect this computer to check your request.');
  const state={owner:p.id,ref:r.id};
  if(u.pc&&workspace83()||!u.pc&&appOn('Government'))return launch393(u.pc,'ticket',state);
  follow266('city/requests',u.pc);
  if(current()?.id==='internet'){
   const o=current().arg,t=here84(o);
   if(t.site==='city')readTicket395(context393(o,t),r)
  }
 };
 return `<button class="site305" aria-label="View ${id395(r)}" ${action(read)}>${ic(r.kind==='report'?'shield':'file',19)}<span><b>View ${id395(r)}</b><small>City Hall · ${esc(state395(r))}</small></span>${ic('right',14)}</button>`
}