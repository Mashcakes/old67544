// Fictional court decisions. Keep this independent of field mechanics:
// a complaint is not a conviction, and general alerts do not authorize a case.
function readReview112(raw,g){
 const list=[];
 for(const o of arr(raw).slice(0,8)){
  if(!o||!g.house.includes(o.owner)||list.some(t=>t.owner===o.owner))continue;
  const rows=[];
  for(const v of arr(o.rows).slice(-12)){
   if(!v||!(int(v.id)>0)||rows.some(t=>t.id===v.id))continue;
   rows.push({id:int(v.id),kind:text(v.kind,'Incident',53),at:num(v.at,0,0),level:int(v.level,1,1,5),attested:!!v.attested})
  }
  if(rows.length)list.push({owner:o.owner,rows,exam:num(o.exam,0,0),order:eligible112(rows)?num(o.order,0,0):0})
 }
 return list
}
function file112(){return G?.local?.review112?.find(t=>t.owner===p?.id)}
function priority112(){return !!file112()?.order}
function eligible112(r){return r.length>=5&&r.filter(t=>t.attested).length>=3&&r.reduce((a,t)=>a+t.level,0)>=17}
function refer112(b){
 if(!G.house.includes(b.person)||b.level<2||watching)return;
 const e=G.local.log.find(t=>t.id===b.id);if(!e?.reported||e.citation||!e.player||e.player!==b.person||e.pending||e.resolved)return;
 const list=G.local.review112??=[];let o=list.find(t=>t.owner===b.person);
 if(!o){o={owner:b.person,rows:[],exam:0,order:0};list.push(o)}
 if(o.order||o.rows.some(t=>t.id===e.id))return;
 const signed=new Set(e.statements.filter(t=>t.call&&t.filed&&!t.failed).map(t=>t.id));
 o.rows=o.rows.filter(v=>now()-v.at<168).slice(-11);
 o.rows.push({id:e.id,kind:e.kind,at:now(),level:e.level,attested:signed.size>1||e.level>=4});
 if(!o.exam&&eligible112(o.rows)){
  o.exam=now()+3.5;
  if(o.owner===p.id)msg('Palmera District Court','Several open cases have been referred for review. No order has been issued yet.');
  recordCase('Court referral',G.people[o.owner].f.name,'Review requested')
 }
 saveTimer=38
}
function warrant112(){
 const f=file112();if(!f?.order)return;
 G.warrant={level:6,identified:true,kinds:[...new Set(f.rows.map(r=>r.kind))],carDesc:'',since:forDay(f.order)}
}
function closeReview112(){
 const f=file112();if(!f)return;
 if(f.order)recordCase('Warrant served',p.f.name,'Transferred to Palmera District Court');
 G.local.review112=G.local.review112.filter(o=>o!==f);saveTimer=38
}
function reviewTime112(dt){
 if(watching||!G.local.review112?.length||G.over)return;
 const at=now();for(const f of G.local.review112){
  if(!f.order&&f.exam&&at>=f.exam&&eligible112(f.rows)&&!G.people[f.owner]?.dead){
   f.order=at;f.exam=0;recordCase('District court',G.people[f.owner].f.name,'Priority warrant issued');
   if(f.owner===p.id)msg('Palmera District Court','A priority warrant is in effect. You can arrange a peaceful surrender from your case file.');
   publish111('Court watch','A priority warrant is issued','The district court has referred several serious reports to a joint task force. A hearing will follow. The charges are not a finding of guilt.','Courthouse','courtClerk');saveTimer=39
  }
 }
 const f=file112();if(!f?.order||p.ward||detained(p)||inFacility())return;
 if(G.warrant?.level!==6)warrant112();
 if(!dt||G.heat===6||exchange||p.dead||surf.rescue||isBroadcast43()||liveMatch())return;
 if(!G.heat){const latest=f.rows.at(-1);openSearch({id:latest.id,kind:'District warrant',level:5,person:p.id,carId:0},{...coords(outside()),lot:p.lot},true)}
 G.heat=6;G.search=64;hudTimer=0
}
function agency112(){return ['Palmera City','Patrol','City police','District response','County office','State liaison','Joint task force'][G.heat]||'Palmera City'}
function docketCard112(){
 const f=file112();if(!f&&!G.heat)return '';
 const label=f?.order?'Priority warrant':f?.exam?'Pending judicial review':G.heat?'Active response':'Reports on file';
 const rows=f?.rows||[],text=f?.order?'This order remains active until you appear in custody. A judge hears the case after booking.':f?.exam?'A judge will review the referred cases. There is no ruling yet.':'A filed report is not a conviction.';
 return `<div class="box"><div class="between"><b>${label}</b>${tag(agency112())}</div><p>${text}</p>${rows.length?`<details><summary>Case file · ${rows.length} reports</summary>${rows.slice().reverse().map(v=>timeFact(esc(v.kind),'D'+forDay(v.at)+' · '+usClock44(v.at))).join('')}</details>`:''}${G.heat&&!G.surrender?btn('Arrange surrender',()=>show('file'),'fill',false,'file'):''}</div>`
}