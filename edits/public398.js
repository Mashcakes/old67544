// The switchboard, web map, phone and physical counter use one register.
const stops398={civicHall:['Lobby USB',10],library:['Circulation desk',10],publicWorks:['Service desk',5],motorOffice:['Waiting area',5],clinic:['Visitor counter',10],station:['Public lobby',5],commons:['Welcome desk',10],circuit:['Service bar',18],portables:['Service bar',18],orchardTech:['Service bar',18]};
function marks398(){
 return Object.keys(stops398).map(id=>{const l=L[id],power=powerAt397(l);return {l,name:l.n,power,on:power&&serviceOpen(l),symbol:'ϟ'}})
}
function outlets398(c){
 const n=marks398().filter(v=>v.on).length;
 return row393('bolt','Phone charging',n+' locations open · Free USB power',()=>locate394(c,here394(),'charge'))
}
function public398(c,q){
 const list=marks398().sort((a,b)=>Number(b.on)-Number(a.on)||dist(a.l,q)-dist(b.l,q));
 const station=list.find(v=>v.l.id===q.id);
 let detail='';
 if(station){
  const {l,on,power}=station,[title,w]=stops398[l.id];
  const act=p.lot===l.id&&on?textBtn393('Charge phone',()=>open398(),'bolt','fill393'):'';
  detail=`<div class="data394"><div class="by393"><strong>${esc(title)}</strong><b>${power?on?'Open':'Closed':'No power'}</b></div>${para393(w+' W · 30 min at a time · '+hoursLabel(l))}<div class="buttons393">${act}${textBtn393('Power grid',()=>locate394(c,l,'power'),'map')}</div></div>`
 }
 return detail+`<div class="pad393"><strong>Phone charging nearby</strong></div>`+list.slice(0,5).map(({l,on,power})=>row393('bolt',l.n,usDistance44(Math.round(dist(l,q)))+' · '+stops398[l.id][1]+' W',()=>locate394(c,l,'charge'),power?on?'Open':'Closed':'Outage',on?'':'warn393')).join('')
}
