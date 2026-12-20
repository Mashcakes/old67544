function busRide(i=0,to=0){
 const from=hub134(i)?i:byDistance134(outside())[0];show('bus',{from,to:to===from?0:to})
}
function stationHere135(i){return !p.lot&&!p.ride&&dist(p,hub134(i))<12.4}
function tapBlock135(i,free=false){
 if(!stationHere135(i))return 'Walk to '+place134(i)+' first.';
 if(!canWaitHere()||p.armed||dialogue||G.over||G.heat||p.ward||G.access?.forced||live134()||jumpV||jump||motorRun||laps)return 'Finish your current activity first.';
 return free||pass134()||G.cash>=6?'':'You need $6 cash or a pass.'
}
function fareTitle135(){return ordinance('transit')?'City fare covered':G.pass>G.day?'Pass · day '+(G.pass-1):pass134()?'Free transfer':'$6 single ride'}
function buyPass135(){
 const start=Math.max(G.day,G.pass);
 if(ordinance('transit')||start>=G.day+28||G.cash<22)return;
 confirmBox('Seven-day pass','Valid on every bus and train through day '+(start+6)+'. Your household shares this pass.',()=>{
  if(!spend(22,'Palmera Transit · seven days'))return;G.pass=start+7;saveTimer=38;back();Sound.play('fare135')
 },'Pay $22')
}
function myCard135(){
 const v=ledger134();
 const list=v.history.map(t=>`<div class="receipt135"><div><b>${place134(t.from)} → ${place134(t.to)}</b><small>${dayStamp(t.at)} · ${esc(t.route)}</small></div><strong>${t.fare?money(t.fare):'Covered'}</strong></div>`).join('');
 return `<div class="tap135"><div>${ic('cards',21)}<b>PT &nbsp;/&nbsp; GO</b><span>${v.rides} rides</span></div><strong>${fareTitle135()}</strong><small>${esc(p.f.name)}${v.transfer>now()?' · Transfer until '+usClock44(v.transfer):''}</small></div><p>Tap once for $6. Connections on the same trip are included. Transfer free for two city hours from your first tap.</p>${ordinance('transit')?'<div class="note">The current city ordinance covers all transit fares.</div>':btn((G.pass>G.day?'Extend':'Buy')+' 7-day pass · $22',buyPass135,'primary fill',G.cash<22||G.pass>=G.day+28,'cards')}
 <h3>Recent trips</h3>${list||'<p>Trips will appear here after you get off.</p>'}`
}
function collect135(s){
 if(s.paid)return true;const v=ledger134();s.fare=pass134()?0:6;
 if(s.fare){if(!spend(s.fare,'Palmera Transit'))return false;v.transfer=now()+2}
 s.paid=true;saveTimer=38;Sound.play('fare135');return true
}
function record135(s,id){
 if(!s.paid||!s.hops)return;
 const v=ledger134(),route=group134(s.hops.slice(0,s.i+1)).map(h=>lines134[h.key].id).join(' → ');
 v.history.unshift({at:s.began,from:leg134(s.hops[0]).from,to:id,fare:s.fare,route});v.history.length=Math.min(v.history.length,10);v.rides++;
 changeNeed({comfort:3});if(v.rides===1)logMemory('Took the '+route+' to '+place134(id)+'.','happy')
}