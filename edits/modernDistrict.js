function libertyBlock(i){return i===8?'B':[-2,3,4].includes(i)?'K':[-6,6].includes(i)?'R':[-4,1].includes(i)?'D':'S'}
function motorBlock(j){return j===8?'B':[-6,-4,1,3].includes(j)?'K':[-7,4,7].includes(j)?'R':'S'}
areas['Liberty Heights']=[.42,1.08,'diamonds','The Palmera Pelicans play on the northern avenue. Find electronics retailers, the casino and the public library here.'];
areas['Motor Mile']=[.56,.97,'circuit','Dealers, service bays, the westside football field and the open-air neighborhood stage.'];
Object.assign(serviceFilters,{tech:'Tech stores',motors:'Dealers & vehicle services',recreation:'Leisure & sports'});
function storeSpot(id,name,i,j,u,v,symbol,desc,sign,col,hours,config={}){
 spot(id,name,i,j,u,v,'shop',symbol,desc);return Object.assign(L[id],{desk:'retail',template:'agency',outer:true,hours,col,storefront:{sign,...config}})
}
storeSpot('orchardTech','Orchard Mobile',-1,-8,-1,1,'T','FruitPhone · ClonePhone · Computers','ORCHARD','#f69574',[9,21],{tech:true});
storeSpot('circuit','Circuit Cityworks',-8,-3,1,-1,'T','Computer upgrades · phone showroom','CIRCUIT','#69cbe3',[9,21],{tech:true});
storeSpot('portables','Byte & Co.',-8,2,-1,1,'T','Mobile and desktop sales · device upgrades','BYTE & CO','#bd9fdf',[8,22],{tech:true});
storeSpot('mesaCasino','Lucky Mesa Casino',2,-8,-1,1,'♠','Blackjack · jazz lounge · hospitality jobs','LUCKY MESA','#f58b98',[10,2],{games:true});
publicOffice('libertyBranch','Liberty Public Library',0,-8,1,1,'L','LIBRARY','#7cbcbe','Career support · loans desk and literacy programs','notes','Library services','logic',161,['Page','Library aide','Archivist','Librarian','Branch director'],8,19);
publicOffice('transportHall','Mobility & Transit Center',-8,0,1,1,'T','MOBILITY','#7fb2e2','Transit passes · cycle grants and driving school','speaking','Transit services','social',178,['Transit aide','Route associate','Dispatcher','Service coordinator','Transit superintendent'],8,19);
Object.assign(officePlans,{
 libertyBranch:'counter@4,1 desk@0,0 shelf@8,0 shelf@9,0 shelf@10,0 shelf@0,3 shelf@1,3 desk@8,4 sofa@1,6 lamp@9,6',
 transportHall:'counter@4,2 desk@0,0 shelf@3,0 desk@8,0 phone@10,2 bench@1,5 bench@7,5 plant@0,7',
 mesaCasino:'counter@4,1 cards@1,3 cards@7,3 stereo@1,0 shelf@9,0 sofa@8,6 lamp@0,6 plant@0,0',
 orchardTech:'counter@4,1 handset@1,3 handset@7,3 terminal@1,6 terminal@8,6 plant@0,0 shelf@10,0',
 circuit:'counter@4,1 terminal@1,3 terminal@8,3 handset@1,5 handset@7,5 shelf@1,0 shelf@9,0',
 portables:'counter@4,1 handset@1,3 terminal@8,3 terminal@1,6 handset@7,5 plant@1,0 phone@10,0'
});
for(const [id,i,j,n] of [['bus21',-1,-8,'Liberty Heights'],['bus22',-8,0,'Motor Mile']]){spot(id,'Bus Stop · '+n,i,j,-11,46.8,'life','b','City bus · transit connections',true);L[id].outer=true}
function storeUse(l){
 if(!serviceOpen(l))return show('place',{id:l.id});
 if(l.storefront.tech)return show('techShop',{id:l.id});if(l.storefront.games)return show('houseTable');return show('dealer',{id:l.id})
}
function storeActions(l){
 if(l.storefront.tech)return tile('phone','Browse devices','Phones, laptops & desktops · in-store setup',()=>show('techShop',{id:l.id}))+tile('tool','Upgrades','Storage, chips & graphics',()=>show('devices'));
 if(l.storefront.games)return tile('cards','Blackjack','House table · ages 21+ · in-game cash only',()=>show('houseTable'),'',p.lot!==l.id)+tile('music','The Blue Room','Listen to live jazz · $8 · 45 min',()=>{if(p.lot!==l.id)return;livedStep('listenMusic','Blue Room jazz',.75,8,closestFixture(['sofa']),{category:'solo',parts:['Find a seat','Live jazz','Applause'],motions:['sofa','listenMusic','listenMusic']},()=>{if(spend(8,'Jazz set')){stress(-14);changeNeed({fun:36,social:9});skill('art',.22)}})},'',p.lot!==l.id||G.cash<8);
 return tile('car','Browse the showroom','Compare models and available colors',()=>show('dealer',{id:l.id}),'',p.lot!==l.id)
}
function drawNewFixture(f){
 if(!['handset','terminal','cards'].includes(f.prop))return false;const q=furnPos(f),cards=f.prop==='cards',pc=f.prop==='terminal';tr(q.x,q.z,f.r*PI/2);
 const color=cards?'#49323b':'#29354a';box(0,0,0,1.63,.81,.93,color);box(0,.8,0,2.16,.09,1.16,cards?'#176558':'#e5e0d6');box(0,.71,.47,1.61,.035,.044,L[p.lot].col,.65);
 if(cards){
  for(let j=0;j<6;j++){const x=(j%3-1)*.32,z=j<3?-.22:.24;box(x,.89,z,.186,.012,.264,'#f9ecdd');box(x,.906,z,.06,.01,.07,j%2?'#c14444':'#253648')}
  for(let j=0;j<3;j++)cylinder(.76,.9,.1+j*.125,.08,.046*(j+1),['#e57568','#316cbf','#ead98b'][j],10)
 }else if(pc){box(0,.89,.02,.19,.334,.17,color);box(0,1.14,0,1.14,.68,.08,'#171d2b');box(0,1.17,.043,1.08,.6,.01,L[p.lot].col,.53);box(-.23,.89,.33,.64,.025,.19,color);box(.42,.89,.31,.116,.04,.153,color)}
 else for(let i=-1;i<2;i++){let c=['#6aaaf0','#d788b1','#64cbab'][i+1];box(i*.62,.89,0,.27,.04,.24,color);box(i*.62,.93,0,.193,.358,.038,'#161f2a');box(i*.62,.947,.021,.168,.32,.009,c,.53);box(i*.62,1.228,.034,.071,.02,.01,'#121929')}
 tr();return true
}
function drawNewBlock(x,z,i,j){
 const baseball=i===4&&j===-8,flag=i===-8&&j===3,band=i===-8&&j===-6;if(!baseball&&!flag&&!band)return false;
 tr(x,z);const white='#f5ebcd';flat(0,.014,0,91,91,band?'#bc9671':'#548257');
 if(baseball){
  disc(0,.024,0,21,21,'#bd7744',32);disc(0,.027,0,14.6,14.6,'#689848',32);disc(0,.03,0,2.2,2.2,'#c97d4b',16);
  for(let i=0;i<4;i++){tr(x,z,i*PI/2);flat(0,.041,13,1.26,1.26,white);link([0,.08,13],[13,.08,0],.091,white,.091,5)}
  tr(x,z);for(let s of [-1,1])link([0,.06,13],[s*38,.06,-25],.083,white,.083,4)
 }else if(flag){
  flat(0,.022,0,43,80,white);flat(0,.025,0,42.4,79.4,'#438453');
  for(let i=-5;i<=5;i++){flat(0,.037,i*6.66,42.55,.19,white);for(let s of [-1,1])flat(s*5.48,.039,i*6.66+3.3,.78,.15,white)}
  for(let s of [-1,1]){flat(0,.039,s*36.45,42.31,6.2,s===1?'#ae6742':'#365575');box(0,.05,s*39.5,.23,3.6,.23,'#eeae41');propBounds(0,s*39.5,.25,.25,3.74);box(0,3.59,s*39.5,7.3,.18,.21,'#ffd25e');for(let j of [-1,1])box(j*3.56,3.59,s*39.5,.17,4.79,.19,'#ffd25e')}
 }else{
  box(0,0,-3,23,.91,11,'#673e4a');propBounds(0,-3,23,11,.95);box(0,.91,-8,22.7,6.9,.16,'#3e2e44');box(0,7.4,-3,24,.49,12,'#383253');facadeType(0,5.74,-7.78,'JUNIPER',13.1,1.93,'#ffe195',1);
  for(let s of [-1,1]){for(let k=0;k<3;k++)box(9.46*s,.93+1.51*k,1.1,2.17,1.51,1.9,'#242336');box(11*s,0,1.7,.39,7.73,.38,'#bd8d63');for(let k=0;k<8;k++)box((1+k)*s,7.06,1.9,.34,.31,.36,k%2?'#efaa63':'#bb86fb',1)}
 }
 for(let s of [-1,1]){
  for(let k=0;k<4;k++){box((30+k*1.26)*s,0,0,1.3,.61*(k+1),23,'#878c9a');box((30+k*1.26)*s,.61*(k+1),0,1.16,.13,23,k%2?'#4c667d':'#ce9967')}propBounds(31.91*s,0,5.1,23,2.65);
  for(let t of [-1,1]){const xx=s*36,zz=t*28;box(xx,0,zz,.32,13,.32,'#525762');propBounds(xx,zz,.36,.36,13);box(xx,12.6,zz,4.2,1.24,.12,'#ffeeae',.96)}
 }
 if(!band){box(0,2,-41,17,5,.36,'#16354a');facadeType(0,5.26,-40.8,baseball?'PELICANS':'WESTSIDE',14,1.91,white,1);for(let s of [-1,1]){box(s*6,0,-41,.31,3,.32,'#273240');propBounds(s*6,-41,.32,.32,4)}}tr();return true
}
// Hands run on in-game cash only. A committed deal cannot be rerolled by closing the panel.
const clubSuit=['♠','♥','♦','♣'];
function faceValue(deck){let sum=0,aces=0;for(const n of deck){sum+=Math.min(n%13+1,10);if(!(n%13))aces++}while(aces>0&&sum+10<=21){sum+=10;aces--}return sum}
function tableRow(hand,up){return `<div class="bj-hand">${hand.map((n,i)=>!up&&i?'<i class="hole-card">♠</i>':`<i style="color:${[1,2].includes(Math.floor(n/13))?'#bd4142':'#172439'}">${'A23456789TJQK'[n%13]==='T'?'10':'A23456789TJQK'[n%13]}<b>${clubSuit[Math.floor(n/13)]}</b></i>`).join('')}</div>`}
function tableReady(){return p.f.age>=21&&p.lot==='mesaCasino'&&serviceOpen(L.mesaCasino)&&!G.heat&&!p.q.length&&G.cool.excludedUntil<=G.day}
function beginTable(wager){
 if(!tableReady()||![5,10,20].includes(wager)||G.cash<wager||G.cool.tableDay===G.day&&G.cool.tableCount>=6)return;
 if(!spend(wager,'Lucky Mesa · buy-in'))return;
 if(G.cool.tableDay!==G.day){G.cool.tableDay=G.day;G.cool.tableCount=0}G.cool.tableCount++;
 const shoe=Array.from({length:52},(_,i)=>i);for(let i=51;i;i--){const j=Math.floor(Math.random()*(i+1));[shoe[i],shoe[j]]=[shoe[j],shoe[i]]}
 const h={shoe,wager,guest:[shoe.pop(),shoe.pop()],house:[shoe.pop(),shoe.pop()]};
 livedStep('duet','Take a seat at Lucky Mesa',.13,0,closestFixture(['cards']),{category:'solo',parts:['Join table','Shuffle','Deal'],motions:['notes','notes','duet']},()=>{if(p.lot!=='mesaCasino')return;if(faceValue(h.guest)===21||faceValue(h.house)===21)settleHand(h);show('houseTable',{hand:h})})
}
function settleHand(h){
 if(h.done)return;h.done=true;const a=faceValue(h.guest);while(a<=21&&faceValue(h.house)<17)h.house.push(h.shoe.pop());
 const b=faceValue(h.house),tie=a<=21&&a===b,win=a<=21&&(b>21||a>b);if(win||tie)pay(h.wager*(win?2:1),'Lucky Mesa · chips');
 h.result=tie?'Push · stake returned':win?'You win '+money(h.wager):'House wins · −'+money(h.wager);saveTimer=39
}
V.houseTable=o=>{
 const h=o.hand;G.cool.excludedUntil=G.cool.excludedUntil||0;
 const used=G.cool.tableDay===G.day?G.cool.tableCount:0,reason=p.f.age<21?'The tables are restricted to ages 21+.':G.cool.excludedUntil>G.day?'Your voluntary break runs until day '+G.cool.excludedUntil+'.':used>=6?'No hands left today.':!tableReady()?'Come back during opening hours on foot.':'';
 const base=`<div class="felt"><small>LUCKY MESA &nbsp; ♦ &nbsp; PALMERA</small>${h?`<div>Dealer · ${h.done?faceValue(h.house):'?'}</div>${tableRow(h.house,h.done)}<hr><div>You · ${faceValue(h.guest)}</div>${tableRow(h.guest,true)}<strong>${h.result||'Stake '+money(h.wager)}</strong>`:'<strong>Blackjack</strong><span>House stands on 17 · even money</span>'}</div>`;
 const end=()=>{if(h&&!h.done){settleHand(h);redraw()}else back()};
 return panel('Lucky Mesa Casino',money(G.cash)+' · 21+ · in-game cash only',base+(h&&!h.done?`<div class="actions">${btn('Hit',()=>{if(h.done)return;h.guest.push(h.shoe.pop());if(faceValue(h.guest)>=21)settleHand(h);redraw()},'primary grow')}${btn('Stand',end,'grow')}</div><p>The higher total without going over 21 wins. Leaving the table forfeits your stake.</p>`:`<p>${reason||'Get as close to 21 as you can without going over. Aces count as 1 or 11. Equal hands split. Leaving during a hand forfeits your stake.'}</p>${reason?'':`<div class="actions">${[5,10,20].map(n=>btn('Deal · '+money(n),()=>beginTable(n),'grow',G.cash<n)).join('')}</div><small>${6-used} hands left today</small>`}${G.cool.excludedUntil<=G.day?btn('Take a 7-day break',()=>{G.cool.excludedUntil=G.day+7;redraw()},'small fill'):''}`),btn('Back',back,'fill'),'narrow','cards')
};