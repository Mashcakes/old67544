// Household mortgages keep their signed nightly terms. A past-due notice
// isn't a filing. The game's residential process always waits >120 days,
// considers payment assistance and gives a separate post-filing cure window.
function mortgageStatus732(q,paid=0){
 if(!q.missed){
  if(q.since!=null&&q.owed)msg('Palmera Trust','Mortgage current. Any pending foreclosure has been canceled.');
  settled732(q);return
 }
 if(q.since==null)q.since=G.day;
 else if(paid>=q.payment&&q.owed>q.missed)q.since=Math.max(q.since,G.day-Math.ceil(q.missed/q.payment)+1);
 const l=L[q.id],home=l?.parcel?.type==='house',days=late732(q);
 if(!home){if(!q.notice||days%30===0)msg('Palmera Trust','Mortgage shortfall · '+money(q.missed)+' carried forward. Review the loan in Bank.');q.notice=1;return}
 if(pause732(q))return;
 if(days<=120&&q.filed){delete q.filed;q.notice=0;msg('Palmera Trust','Filing canceled after recent payments. Review the remaining arrears in Bank.')}
 if(days>120&&!q.filed){q.filed=G.day;q.notice=5;msg('Housing desk','Foreclosure filed · '+l.n+'. Pay the arrears before the scheduled sale on '+date732(q.filed+45)+'.');return}
 const n=q.filed?G.day>=q.filed+38?6:5:days>=110?4:days>=45?3:days>=15?2:1;
 if(n>(q.notice||0)){
  q.notice=n;msg('Palmera Trust',l.n+' · '+['','Missed payment.','Payment reminder.','Housing assistance available.','Filing review approaching.','', 'Sale in one week.'][n]+' '+money(q.missed)+' past due. Review your mortgage in Bank.');saveTimer=39
 }
}
function foreclose732(q){
 if(q!==G.town.loan||!q.filed||late732(q)<=120||pause732(q)||G.day<q.filed+45)return true;
 const l=L[q.id],primary=q.id===homeId(),prior=ownership(l);
 if(!prior||l.parcel.type!=='house'||operation352(l))return false;
 if(G.party||G.access?.forced||G.heat||p.ride||p.q.length||G.rideJob||inFacility()||exchange||rolling710()||G.accident||G.task?.time)return false;
 if(!primary&&(p.lot===q.id||L[p.lot]?.parent67===q.id))return false;
 const value=Math.round(marketValue(l)*.94),net=value-q.owed;
 if(primary)transfer732(L.home,packing226(L.home),l.id);
 endDoc358('finance',l.id,'Foreclosure sale');dropTitle732(l);title360(l,prior,'',0);G.town.loan=null;
 applyTitles();delete publicRooms[l.id];if(primary&&p.lot==='home'){roomViewLot=p.lot;populateRoom()}
 const note=l.n+' sold. Net proceeds '+money(value)+'. '+saleBalance732(net,'Mortgage sale')+(primary?' Your household and belongings moved to Sunset Apartments.':'');
 msg('Housing desk',note);log732(note);logMemory('We lost '+l.n+' to foreclosure.','sad');toast('Foreclosure sale · see Bank','var(--gold)');hudTimer=0;saveTimer=39;return true
}
function help732(q,home){
 if(!q.missed||q.review||q.held||q.filed)return '';
 return btn('Request payment review',()=>confirmBox('Request a review?','Palmera Trust pauses '+(home?'filing':'collection')+' for 30 days. Charges and scheduled payments continue. This pause is available once per delinquency.',()=>{
  if(!(home?G.town.loan===q:autoNotes732().includes(q))||!q.missed||q.review||q.filed||q.held)return back();
  q.review=G.day+30;q.notice=0;saveTimer=39;msg('Palmera Trust','Review opened. Recovery paused until '+date732(q.review)+'. Pay arrears to close the review.');back()
 },'Start review'),'small',false,'file')
}
function homeStatus732(q){
 const l=L[q.id];if(l.parcel.type!=='house')return '';
 if(!q.missed)return '<p>Payment help is available here if you fall behind. Residential foreclosure review starts only after more than 120 days past due.</p>';
 const amount=q.missed,stage=q.filed?'Filed · sale '+date732(q.filed+45):pause732(q)?'Review until '+date732(q.review):'At risk · '+late732(q)+' days late';
 return `<section class="loan732 late732"><header><b>Mortgage assistance</b>${tag(stage,'gold')}</header><p>${q.filed?'A sale can end ownership. Your household moves to Sunset Apartments if this is your main home.':'Filing is possible after more than 120 days past due. A sale cannot follow for at least 45 more days.'} Bring the account current to stop proceedings.</p><div class="actions">${btn('Catch up · '+money(amount),()=>confirmBox('Bring mortgage current?',money(amount)+' from savings and cash.',()=>{if(G.town.loan===q&&q.missed===amount)payLoan(amount,true);back()},'Pay now'),'primary small',G.bank+G.cash<amount)}${help732(q,true)}</div></section>`
}
