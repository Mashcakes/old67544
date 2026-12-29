// 620 · Vylo, by its real counterparts' rules for California in 2026. Booking
// a ride was never limited to 21; the old notice was about driving. Working:
// 18 by bicycle, 19 by motorcycle, 21 by car, 25 to start driving passengers.
const bikes620=new Set([22,23,26]),light620=c=>bikes620.has(c?.type);
const age620=(kind,c)=>kind==='ride'?25:light620(c)?18:motorCycle(c)?19:21;
const drove620=(kind='')=>driverLog351().some(v=>!kind||v.kind===kind&&v.paid);
const applied620=()=>board351().check?.[p.id];
const screen620=()=>drove620()?'ok':applied620()==null?'none':applied620()>now()?'wait':'ok';
function why620(kind,c){
 const need=age620(kind,c);
 // Whoever already drove passengers keeps doing so, as with the real change.
 if(p.f.age<need&&!(kind==='ride'&&drove620('ride')))return kind==='ride'?'New passenger drivers must be 25. Deliveries start at 18.':light620(c)?'You must be 18 to deliver.':'Deliver by car at 21, motorcycle at 19 or bicycle at 18.';
 const s=screen620();if(s==='none')return 'Finish your driver application first.';
 if(s==='wait')return 'Background check in progress.';
 if(kind==='ride'&&supervised219()&&!drove620('ride'))return 'Passenger trips open when your supervision ends. You can deliver now.';
 if(!light620(c)&&!qualified('D'))return 'Valid Class D license needed.';
 return ''
}
function apply620(){
 if(screen620()!=='none'||p.f.age<18)return;
 (board351().check??={})[p.id]=now()+4;saveTimer=39;msg('Vylo','Application received. The background check takes about four hours.');redraw(true)
}
function restore620(g,raw){
 const c=raw.run351?.check;if(!c||typeof c!=='object')return;
 g.run351.check=Object.fromEntries(Object.entries(c).filter(([k,v])=>own(g.people,k)&&Number.isFinite(v)).map(([k,v])=>[k,cl(v,0,1e7)]))
}
function panel620(){
 const s=screen620(),row=(n,v)=>`<div class="row351"><span>${n}</span><b>${v}</b></div>`;
 const head=s==='ok'?'':s==='wait'?`<h2>Background check</h2><p>Expected by ${usClock44(applied620())}. You can keep playing.</p>`:`<h2>Apply to drive or deliver</h2><p>One application covers both. The background check takes about four hours.</p>${go351('Apply now',apply620,'primary351',p.f.age<18)}`;
 return `<article>${head}<details ${s==='ok'?'':'open'}><summary>Who can work with Vylo</summary>${row('Book a ride or order','18+')}${row('Deliver by bicycle','18+')}${row('Deliver by motorcycle','19+')}${row('Deliver by car','21+')}${row('Drive passengers','25+ to start')}<p>Cars and motorcycles need a Class D license. On parole you can deliver, but not start driving passengers.</p></details></article>`
}
// California's guarantee: 120% of minimum wage for time on a trip plus a rate
// per mile, compared over a pay period. Waiting for an offer does not count.
const rate620=day=>date227(day).getUTCFullYear()>2026?[17.4,.38]:[16.9,.37];
function floor620(log){return log.reduce((n,v)=>{const [wage,mile]=rate620(v.day);return n+Math.min(75,v.mins)/60*wage*1.2+v.meters/1609.344*mile},0)}
function gap620(owner,from,to){
 const log=board351().log.filter(v=>v.owner===owner&&v.paid&&v.day>=from&&v.day<=to);
 return Math.max(0,Math.round(floor620(log)-log.reduce((n,v)=>n+v.paid-v.tip,0)))
}
function guarantee620(day){
 if(day%7||!G.run351)return;
 for(const id of new Set(board351().log.map(v=>v.owner))){
  const due=gap620(id,day-6,day);if(!due)continue;
  transact(due,'Vylo weekly guarantee',true);msg('Vylo','Your trips paid less than the state minimum for app drivers this week. We added '+money(due)+'.')
 }
}
