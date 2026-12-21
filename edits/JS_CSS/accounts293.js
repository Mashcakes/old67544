// In-game cash, city calendar and actual compressed archive sizes. The
// cache lives on the screen, not the device and never authorizes writes.
const rates293={fruit:[['Included',5,0,4],['Orchard+',25,3,6],['Orchard Family',80,7,9]],droid:[['Included',15,0,4],['Link One',40,4,7],['Link Max',100,8,9]]};
function read293(raw){
 const a={};
 for(const os of ['fruit','droid']){
  const v=raw?.[os],tier=int(v?.tier,0,0,2),until=tier?int(v?.until,0,0,100400):0;
  a[os]={tier:until?tier:0,until,year:!!v?.year,anchor:int(v?.anchor,0,0,until),next:int(v?.next,tier,0,2),nextYear:!!v?.nextYear,last:int(v?.last,0,0,100000),
   bills:arr(v?.bills).filter(b=>b&&typeof b.note==='string').slice(-8).map(b=>({day:int(b.day,1,1,100000),note:text(b.note,'',64),price:int(b.price,0,0,100)}))}
 }return a
}
const contract293=os=>(net36().storage293??=read293())[os];
function tier293(os){const a=contract293(os);return a.until>G.day?a.tier:0}
const deal293=os=>rates293[os][tier293(os)];
const price293=(os,i,year)=>rates293[os][i][2]*(year?10:1);
const plan293=(os,i,year)=>rates293[os][i][0]+(i?year?' · Yearly':' · Monthly':'');
function receipt293(os,note,price=0){
 const a=contract293(os);a.bills.push({day:G.day,note,price});a.bills=a.bills.slice(-8);
 msg(osTitle43(os),note+(price?' · '+money(price):'')+(a.next&&a.tier?' · Next charge '+short227(a.until,true):a.tier?' · Ends '+short227(a.until,true):'. Files kept.'));saveTimer=38
}
function renew293(){
 for(const os of ['fruit','droid']){
  const a=contract293(os);if(!a.tier)continue;
  const k=a.next,y=a.nextYear,amount=price293(os,k,y);
  if(a.until>G.day){
   if(a.until===G.day+1&&a.last!==G.day){a.last=G.day;msg(osTitle43(os),k?plan293(os,k,y)+' renews tomorrow for '+money(amount)+'.':'Paid storage ends tomorrow. Existing files will be kept.')}
   continue
  }
  if(!k||G.cash<amount||!spend(amount,osTitle43(os)+' · '+plan293(os,k,y))){
   a.tier=a.next=a.until=0;receipt293(os,k?'Not enough cash. Returned to included storage':'Paid plan ended');continue
  }
  // Renew on the original day of the month, including after a short February.
  if(y!==a.year||!a.anchor||a.until!==G.day)a.anchor=G.day;
  const d=date227(a.anchor),e=date227(G.day),months=12*(e.getUTCFullYear()-d.getUTCFullYear())+e.getUTCMonth()-d.getUTCMonth();
  a.tier=k;a.year=y;a.until=shift227(a.anchor,months+(y?12:1));receipt293(os,'Renewed '+plan293(os,k,y),amount)
 }
}
function quote293(os,i,y){
 const a=contract293(os),live=tier293(os),defer=live&&(live>=i||a.year!==y),renew=price293(os,i,y);
 const d=date227(a.anchor),e=date227(a.until),months=12*(e.getUTCFullYear()-d.getUTCFullYear())+e.getUTCMonth()-d.getUTCMonth();
 const period=shift227(a.anchor,months-(y?12:1));
 const due=defer?0:live?Math.ceil((renew-price293(os,live,y))*(a.until-G.day)/Math.max(1,a.until-period)):renew;
 return {due:cl(due,0,renew),renew,at:live?a.until:shift227(G.day,y?12:1),defer}
}
function choose293(u,i,y){
 const os=osOf43(u),a=contract293(os),live=tier293(os),q=quote293(os,i,y),heading=osTitle43(os),plan=plan293(os,i,y),time=short227(q.at,true);
 const body=i?(q.defer?'Keep the current plan through '+short227(q.at-1,true)+'. Switch on '+time+' for '+money(q.renew)+'.':money(q.due)+' now'+(live?' for the remainder of this period':'')+'. Next charge '+money(q.renew)+' on '+time+'.')+' Renews '+(y?'yearly':'monthly')+' until canceled. In-game cash only.':`Return to ${rates293[os][0][1]} MB on ${time}. Files and photos stay available. New uploads pause if you’re over the limit.`;
 confirmBox(i?plan:'End paid storage?',body,()=>{
  if(contract293(os)!==a||tier293(os)!==live||quote293(os,i,y).due!==q.due)return back();
  if(q.due&&!spend(q.due,heading+' · '+plan))return back();
  if(!q.defer){if(!live)a.anchor=G.day;a.until=q.at;a.year=y;a.tier=i}
  a.next=i;a.nextYear=y;
  receipt293(os,!i?'Renewal off':q.defer&&i===live&&y===a.year?'Current plan will renew':(q.defer?'Scheduled ':'Activated ')+plan,q.due);
  back()
 },i?q.defer?'Confirm change':'Pay '+money(q.due):'End plan')
}
function totals293(u,o){
 const path=path261(u,'cloud'),view=current();
 if(o.fetched293!==path){
  o.fetched293=path;delete o.usage293;delete o.fail293;
  listing261(path).then(rows=>{o.usage293={count:rows.length,bytes:usage261(rows)}}).catch(()=>{o.fail293=true}).finally(()=>{if(view===current()&&o.fetched293===path)redraw(true)})
 }
 return o.usage293
}
function manage293(u,over){
 return (over?'<aside>Over the limit. Files are safe. Remove archives or upgrade before uploading.</aside>':'')+btn('Storage plans',()=>show('account293',{pc:u.pc}),'small fill',false,'cloud')
}
function space293(u,o,inside=false){
 const os=osOf43(u),total=totals293(u,o),cap=capacity261(u,'cloud'),a=contract293(os),[name,size]=deal293(os);
 const held=total?.bytes||0,ratio=Math.min(100,100*held/cap),over=held>cap;
 const use=total?size260(held)+' of '+size+' MB':o.fail293?'Storage unavailable':'Checking storage…';
 const hint=total?over?'Uploads paused · '+size260(held-cap)+' over limit':size260(cap-held)+' free · '+total.count+' of 24 files':'';
 const legend=tier293(os)?(a.next?'Next charge ':'Ends ')+short227(a.until,true):'Included with your account';
 const click=()=>{delete o.fetched293;show('account293',{pc:u.pc})};
 const dial=`<svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true"><circle cx="34" cy="34" r="29" stroke-width="6" fill="none" stroke="#ffffff24"/><circle cx="34" cy="34" r="29" stroke-width="6" fill="none" stroke="${over?'#ff9e76':'currentColor'}" stroke-linecap="round" pathLength="100" stroke-dasharray="${ratio} 100" transform="rotate(-90 34 34)"/><path fill="currentColor" d="M23 43a8 8 0 0 1-1-16 12 12 0 0 1 23-1 9 9 0 0 1-1 17Z"/></svg>`;
 return `<div class="usage293 ${os}293"><div>${dial}<div><small>${osTitle43(os)} · ${name}</small><strong>${use}</strong><span>${hint}</span></div></div><footer><small>${legend}</small>${inside?btn('Files',()=>{delete o.fetched293;openDrive277(u.pc)},'small',false,'folder'):btn('Storage plans',click,'small',false,'right')}</footer></div>`
}
V.account293=o=>{
 const u=handUnit(!!o.pc),os=osOf43(u),a=contract293(os),y=o.year??a.year,k=tier293(os),heading=osTitle43(os);
 const nav=tabs({month:'Monthly',year:'Yearly · 2 months free'},y?'year':'month',key=>{o.year=key==='year';redraw(true)});
 const status=k?`<div class="renew293"><div><strong>${plan293(os,k,a.year)}</strong><p>${!a.next?'Returns to included storage':(a.next===k&&a.nextYear===a.year?'Renews':'Changes to '+plan293(os,a.next,a.nextYear))+' for '+money(price293(os,a.next,a.nextYear))} on ${short227(a.until,true)}.</p></div>${a.next!==k||a.nextYear!==a.year?btn('Keep plan',()=>choose293(u,k,a.year),'small'):btn('Cancel plan',()=>choose293(u,0,false),'small')}</div>`:'';
 const cards=rates293[os].map(([name,size,,photos],i)=>{
  const q=quote293(os,i,y),on=k===i&&(!i||a.year===y),scheduled=k&&a.next===i&&!on&&(!i||a.nextYear===y);
  const label=scheduled?'Scheduled':on?'Current':!i?'Downgrade':q.defer?'Change plan':k?'Upgrade':'Subscribe';
  return `<article class="tier293 ${on?'active293':''}"><header><b>${name}</b><strong>${i?money(q.renew)+(y?' / yr':' / mo'):'Free'}</strong></header><div>${ic('folder',16)} ${size} MB drive <span>·</span> ${photos} photos</div><footer><small>${on?'Active':scheduled||q.defer?'Starts '+short227(q.at,true):money(q.due)+' due now'}</small>${btn(label,()=>choose293(u,i,y),on||scheduled?'small':'small primary',!!(on||scheduled||G.cash<q.due))}</footer></article>`
 }).join('');
 const history=a.bills.slice().reverse().map(b=>`<div class="bill293"><small>${short227(b.day)}</small><span>${esc(b.note)}</span><b>${b.price?money(b.price):'—'}</b></div>`).join('');
 const connection=planOn('vault')?'Active · '+(net36().plan.vault.auto?'Renews ':'Ends ')+short227(net36().plan.vault.until,true):'$5 / week · Separate subscription';
 const body=`<div class="account293 ${os}293">${space293(u,o,true)}${status}${nav}${cards}<p>Shared by ${os==='fruit'?'FruitPhones and Macs':'Droid phones, WinBox, Chroma and Fernix'} in this household. This drive holds up to 24 archives. Notes and settings don’t count toward it. The camera uses the larger of your phone and Nimbus allowances.</p><div class="cloudBridge293">${tile('cloud','Nimbus · 32 MB',connection,()=>show('mobileExtras',{tab:'plans'}))}<small>Across both platforms · 10 photos and app list restore.</small></div>${history?`<h3>Billing history</h3>${history}`:''}<p>In-game cash only. Files stay in this browser. A plan change never erases data.</p></div>`;
 return panel(heading+' storage',esc(u.model.n)+' · '+money(G.cash),body,btn('Back',back,'grow')+btn('Refresh usage',()=>{delete o.fetched293;redraw(true)},'small'),'narrow storage293','cloud')
};
