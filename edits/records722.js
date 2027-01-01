// City registry game: an entry in the fictional Cinder ledger only. Owner
// notices, case history, saved car ID and police bulletins are never erased.
function restore722(c,v,g){
 const old=v.record722;if(!old||typeof old.plate!=='string'||!/^PC [0-9]{5}$/.test(old.plate))return;
 const r=c.record722={plate:old.plate,status:valid(old.status,['official','disputed','flagged','listed','rejected'],'official')};
 if(c.stolen&&own(g.people,old.by)){
  r.by=old.by;if(old.due>0){r.due=num(old.due,0,0,24*g.day+168);r.status='disputed'}
 }
}
const recordLink722=()=>tile('file','Plates & titles','Registration, disputed claims and vehicle history',()=>show('registry722',{}));
const civil722=c=>!!(c&&!lightRide(c)&&![8,11,18].includes(c.type)&&!c.loan&&!c.response&&!c.transient&&!c.serviceRide&&!c.patrol&&!c.booking&&c.id!==G.task?.ride);
function recordCars722(){return G.cars.filter(c=>civil722(c)&&(c.own||c.stolen&&(!c.theft594||c.theft594.by===p.id))&&(!c.removed||c.stored||c.bay710))}
function canFile722(c,claim=false){
 if(!recordCars722().includes(c))return 'No eligible vehicle.';
 if(c.record722?.due)return 'Under review until '+when702(c.record722.due)+'.';
 if(p.down||p.armed||inFacility()||p.ward||p.q.length||exchange||G.heat||G.surrender||G.rideJob||playerStop()||c.order702)return 'Finish your current activity or resolve the police response.';
 const l=c.own?L.parkingDept:L.export;
 if(!serviceOpen(l))return l.n+' · '+hoursLabel(l);
 if(c.stored||c.bay710||c.ai||c.pilot||c.booking||c.flooded||abs(c.s)>.42||dist(c,l.entry)>21||p.lot&&p.lot!==l.id||!p.lot&&(dist(p,c)>5.2||distanceToLot(p,l)>21))return 'Bring the vehicle to '+l.n+' and stop near the entrance.';
 if(c.own)return !access700(c)?'Bring the keys to this vehicle.':!residentCard().card?'Resident ID required.':'';
 if(!c.theft594||!c.stolen||c.record722?.status==='rejected')return 'A prior claim blocks this record.';
 if(!G.cool['night716_'+p.id]&&!memberFile()&&p.skills.mechanic<3)return 'A club introduction is needed. Attend a car meet or reach Mechanical 3.';
 if(claim&&!(c.record722?.status==='flagged'&&c.record722.by===p.id))return 'Cinder has no plate entry for you.';
 if(!claim&&c.record722?.status==='flagged')return 'This plate has already been changed.';
 return ''
}
function review722(c){
 const r=c.record722;
 if(!r?.due||now()<r.due||r.by!==p.id||c.bay710||c.order702||c.pilot||exchange?.c===c||G.over)return;
 const risk=exposure722(c),draw=hash652([c.id,r.plate,G.seed,r.by].join('/'))%100;
 delete r.due;
 if(c.removed||!c.stolen||c.own||!c.theft594){r.status='rejected';return}
 const title=CAR[c.type].n+' · '+r.plate;
 if(draw<risk){
  r.status='rejected';trafficFine(650,'False vehicle claim');recordCase('Disputed title',title,'Refused');
  if(!c.theft594.told)report594(c,c.theft594);
  msg('City Registry','Rejected · '+title+'. The title remains with its original owner. Your citation is in Fines & reports.')
 }else{
  r.status='listed';c.own=true;c.stolen=false;delete c.theft594;pass700.delete(c);ensure652();
  recordCase('Disputed title',title,'Listed · prior claim remains');msg('City Registry',title+' is listed to '+p.f.name+'. Keys issued. Prior reports and outstanding cases remain active.')
 }
 toast(title+' · '+(c.own?'Listed in your name':'Claim denied'),c.own?'var(--gold)':'var(--red)');saveTimer=39
}
const exposure722=c=>Math.min(90,20+tier722(c)*9+(tracked722(c)?16:0)+(G.local.bolos.some(b=>b.carId===c.id)?13:0));
function file722(c,claim){
 const label=claim?'Dispute title':c.own?'Reissue plate':'Change plate',cost=claim?560:c.own?45:210;
 if(canFile722(c,claim))return;
 confirmBox(label+'?',CAR[c.type].n+' · '+money(cost)+(c.own?' · Your old plate will be retired.':claim?' · Illegal claim. A denial carries a $650 citation. Existing bulletins remain.':' · This Cinder contract is illegal. It does not transfer ownership or remove reports.'),()=>{
  if(canFile722(c,claim)||!spend(cost,label))return back();
  if(!claim){
   let i=hash652(plate62(c)+'@'+G.day+'@'+G.seed)%100000;
   while(G.cars.some(k=>plate62(k)==='PC '+String(i).padStart(5,'0')))i=(i+1)%100000;
   c.record722={plate:'PC '+String(i).padStart(5,'0'),status:c.own?'official':'flagged',by:p.id}
  }else Object.assign(c.record722,{due:now()+4,status:'disputed'});
  if(!c.own){G.stat.crimes++;recordCase('Cinder',CAR[c.type].n,label+' · '+plate62(c));stress(6)}
  msg(c.own?'City Registry':'Cinder',plate62(c)+' · '+(claim?'Claim received. Review takes four city hours.':c.own?'New plate issued.':'Disputed plate. Original ownership unchanged.'));
  saveTimer=39;back();redraw(true)
 },label+' · '+money(cost))
}
V.registry722=o=>{
 const list=recordCars722(),chosen=list.find(c=>c.id===o.id)||list.find(c=>c===car())||list.find(c=>!c.own&&!p.lot&&dist(c,p)<6)||list[0];
 if(!chosen)return panel('Plates & titles','City Registry','<p>No eligible vehicles in this household.</p>',btn('Back',back),'narrow','file');
 const c=chosen,official=c.own,r=c.record722,flag=r?.status==='flagged',l=official?L.parkingDept:L.export;
 const row=select('Vehicle',c.id,Object.fromEntries(list.map(c=>[c.id,CAR[c.type].n+' · '+plate62(c)+(c.own?'':' · Disputed')])),v=>{o.id=+v;redraw(true)});
 const cost=official?45:flag?560:210,issue=canFile722(c,flag),record=({official:'Current',flagged:'Disputed plate',disputed:'Title in review',rejected:'Claim denied',listed:'Disputed history'})[r?.status];
 const owner=official?p.f.name:'Other owner',action=official?'Reissue plate':flag?'Claim title':'Change plate';
 const body=row+`<section class="book722"><header><b>${official?'City registry':'Cinder · Illegal'}</b>${tag(record||(official?'Registered':'Not registered'),official?'good':'bad')}</header><strong>${plate62(c)}</strong><span>${esc(CAR[c.type].n)} · ${esc(owner)}</span></section>`+
  timeFact('Location',esc(l.n))+timeFact('Open',hoursLabel(l))+timeFact('Bulletin',G.local.bolos.some(b=>b.carId===c.id)?'On file':'None active')+
  (official?'':`<p>Cinder’s fictional registration deal risks a false claim citation and return of the vehicle. A plate alone never removes an alert or grants you the keys.</p>${timeFact('Review risk',exposure722(c)+'%')}${timeFact('Review time','4 city hours')}`)+
  (issue?`<p>${esc(issue)}</p>`:'')+`<div class="flex">${btn('Set GPS',()=>pinLocation(l),'small',!phone361(),'pin')}${!official?btn('Club nights',()=>show('clubs716',{}),'small',false,'flag'):''}</div>`;
 return panel('Plates & titles',money(purse607()),body,btn('Back',back)+btn(action+' · '+money(cost),()=>file722(c,flag),'primary grow',!!issue||cost>purse607(),'file'),'narrow','file')
};
function debug722(c,quick){
 const a=model722(c);
 return group371('Vehicle security',names722[a.tier]+' · '+a.beats.length+' pulses'+(a.memory.length?' · '+a.memory.length+' symbols':'')+(tracked722(c)?' · Position alert':''),action371(btn('Plates & titles',()=>show('registry722',{id:c.id}),'small',false,'file'),quick('Meet introduction',()=>{G.cool['night716_'+p.id]??=Math.max(1,G.day-1)},'flag',!!G.cool['night716_'+p.id])))
}
