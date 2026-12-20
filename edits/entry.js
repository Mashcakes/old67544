function enterLot(id,force=false,invited=false){
 let l=L[id];if(!l?.entry||p.lot)return;
 if(G.rideJob){toast('Finish or cancel your ride first.');return}
 if(car()){toast('Leave your vehicle first.');return}
 if(G.heat){toast('You cannot enter during a pursuit.');return}
 if(distanceToLot(p,l)>9){toast('Move closer to the entrance.');return}
 if(!force&&!invited&&!serviceOpen(l)){if(current()?.id!=='place')show('place',{id});return}
 if(force)advance(.12);
 p.lot=id;p.q=[];Object.assign(p,door);p.a=0;camYaw=0;camMode=0;camZoom=1;walkTarget=null;jump=jumpV=0;
 G.access={id,forced:force,invited,until:invited?now()+2:0};closeAll();populateRoom();syncNPCs(true);hudTimer=0;
 if(!G.visited.includes(id))G.visited.push(id);
 if(force){
  let penalty=l.private?260:170;trafficFine(penalty,'Damage · '+l.n);changeHeat(l.private?2:1,'Forced entry');moodlet('tense','Somebody else’s space. I should leave.',4,57,p,true);
  banner('Unauthorized entry',l.n+' · '+money(penalty)+' in damages',1850)
 }else banner(l.n,id==='home'?'Your apartment · B to build':invited?'Invited inside · 2 hours':'Interior · '+serviceLabel()+' · R',1440);