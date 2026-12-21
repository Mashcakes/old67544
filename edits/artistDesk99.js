function releaseView99(a,t){
 if(a.posted===G.day)return '<p>One launch per day. This track can go out tomorrow.</p>';
 return `<h3>Choose distribution</h3><div class="stack">${tile('music','Release independently','Keep all streaming royalties. One-time listing fee.',()=>release49(a,t),tag('$9'),G.cash<9)}${tile('people','Daylight collective','Free listing and two days of promotion. Keep 70% of streaming royalties.',()=>release49(a,t,true),tag('No fee'))}</div><p class="caption99">First statement tomorrow. Either way, you own the master.</p>`
}
function campaign99(a,t){
 const info=t.placement99?briefs99[t.placement99-1]:null;
 const promo=t.promo99?(t.promo99>=G.day?'Campaign through day '+t.promo99:'Campaign ended'):'Promote single';
 return `<div class="box paper99">${timeFact('Released',t.split99?'Daylight · 70%':'Independent · 100%')}${info?timeFact('Licensed',info[1]):''}${tile('star',promo,'Reach more listeners for three days. Sales aren’t guaranteed.',()=>{
  if(t.promo99||!t.released)return;
  confirmBox('Run a local campaign?',t.song.title+' · Three days of placement on Soundwave for $38. Can only run once.',()=>{if(!t.promo99&&expense99(a,38,'Single promotion'))t.promo99=G.day+3;back()},'Launch · $38')
 },t.promo99?'':tag('$38'),!!t.promo99||G.cash<38)}</div>`
}
function gearPane99(a){
 const b=a.biz99,net=a.gross-b.costs;
 let rows=studioStock99.map(([name,cost,desc,icon],k)=>{
  const held=b.gear[k],off=held||k===1&&!b.gear[0]||G.cash<cost||k===4&&b.shirts>48;
  return tile(icon,name,desc,()=>purchase99(a,k),tag(held?'Owned':money(cost),held?'good':''),off)
 }).join('');
 const statement=b.entries.slice().reverse().map(t=>timeFact('D'+t.day+' · '+t.name,t.value?(t.value<0?'−':'+')+money(abs(t.value)):'—')).join('');
 return `<div class="stats">${stat('Spent',money(b.costs))}${stat('Net',(net<0?'−':'')+money(abs(net)))}${stat('Shirts',b.shirts)}</div><details class="paper99"><summary>Artist statement</summary>${statement||'<p>Future sales and expenses appear here.</p>'}${timeFact('Shirts sold',b.sold)}${timeFact('Licenses',b.wins)}</details><h3>Backline · ${money(G.cash)} available</h3><div class="stack">${rows}</div><h3>Studio access</h3><p>Palm FM: first take free, then $45. PC: rent a rack for $25 or bring your own interface. Record anywhere with an interface and Wave Plus.</p>${btn('Mobile plans',()=>show('mobileExtras',{tab:'plans'}),'fill',false,'phone')}`
}
function jobsPane99(a,o){
 const b=a.biz99,s=b.pending,chosen=a.cuts.find(t=>t.id===o.track99)||a.cuts[0],pick=chosen?select('Pitch a master',chosen.id,Object.fromEntries(a.cuts.map(t=>[t.id,t.song.title+' · '+t.song.bpm+' BPM · '+t.quality+' mix'])),x=>{o.track99=+x;redraw(true)}):tile('music','Record your first track','A finished master is required for a pitch.',studioRoute49);
 return pick+(s?`<div class="note">In review: ${briefs99[s.id][1]} · reply day ${s.due}</div>`:'')+`<div class="briefList99">${slots99().map(id=>{
  const [client,job,low,high,mix,,rate,line,genres]=briefs99[id],reason=fitBrief99(a,id,chosen),good=chosen&&genres.includes(chosen.song.genre);
  return `<section class="brief99"><div class="between"><small>${client}</small>${tag(money(rate),'good')}</div><h2>${job}</h2><p>${line}</p><small>${low}–${high} BPM · Mix ${mix}+<br>Prefers ${genres.map(n=>fm49[n][2]).join(' / ')}</small>${btn(reason||b.pending||b.applied===G.day?reason||(s?.id===id?'In review':'Try tomorrow'):good?'Submit · genre match':'Submit for review',()=>offer99(a,id,chosen),'small fill '+(good?'primary':''),!!(reason||b.pending||b.applied===G.day))}</section>`
 }).join('')}</div><p class="caption99">One pitch per day. A matching genre and live experience improve your chances. One license per master.</p>`
}
function practiceView99(a){
 const b=a.biz99;if(!a.cuts.length)return '';
 const where=p.lot===homeId()||atBooth49()||p.lot===a.booking?.venue,t=a.cuts.find(x=>ready99(a,x));
 return `<details class="paper99"><summary>Rehearse${t?' · '+esc(t.song.title)+' ready':' · 30 minutes'}</summary><p>At home, Palm FM or the booked venue, run through one song a day. The boost lasts 36 hours or until the performance.</p>${t?timeFact('Ready until',dayStamp(b.ready)):''}<div class="stack">${where?a.cuts.map(t=>btn('Practice · '+esc(t.song.title),()=>practice99(a,t),'fill',!!p.q.length||G.heat>0||G.day===b.warm,'music')).join(''):btn('Find home',()=>openMap(homeId()),'fill',false,'pin')}</div></details>`
}
function artistTabs99(a){
 const o=current()?.arg||{},tab=o.band99||'live';
 const head=tabs({live:'Gigs',masters:'Masters',jobs:'Briefs',studio:'Studio'},tab,k=>{o.band99=k;redraw(true)});
 let body=tab==='masters'?'<h3>Recordings · '+a.cuts.length+' / 12</h3>'+myCuts49():tab==='jobs'?jobsPane99(a,o):tab==='studio'?gearPane99(a):
  (!a.cuts.length?'<p>Record a master in Roomtone to book a show. Your first session at Palm FM is free.</p>':practiceView99(a))+'<h3>Live bookings</h3>'+gigBoard49()+'<h3>Broadcast career</h3>'+vacancyTile('airwave');
 return `<div class="career99">${head}${body}</div>`
}