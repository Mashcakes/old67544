// Leaving a traffic stop. Until this stage the car was frozen once it had
// stopped and the door would not open, so a stop could only be obeyed.
// A driver can now step out or drive away. Either way the officer who made
// the stop is the first unit of the pursuit, and the bulletin names the
// driver if documents had already been asked for.
let ask338={at:-9,what:''};
function twice338(what,text){
 if(ask338.what===what&&worldTime-ask338.at<4){ask338={at:-9,what:''};return true}
 ask338={at:worldTime,what};toast(text,'var(--gold)');return false
}
function flee338(s,kind,level,label='Pursuit'){
 const e=s.event,c=s.driver,u=s.unit,o=s.o,known=!!e.known;
 // The first offence still stands: its citation is written before the driver is chased for the second.
 if(!e.resolved){if(s.mine&&e.charge&&!faults296[e.kind])addRoadTicket(s);e.resolved=true;e.status=kind+' · pursuit'}
 c.indicating=false;u.door=0;
 const i=streetStops.indexOf(s);if(i>=0)streetStops.splice(i,1);
 const entry=logDispatch(kind,c,{level,player:p.id,carId:c.id,vehicle:vehicleTag(c),statements:e.statements.map(v=>({...v,person:v.person||known}))});
 entry.fled338=e.id;queueReport(entry);
 if(G.heat&&!police.includes(u)){
  const k=G.cars.indexOf(u);if(k>=0)G.cars.splice(k,1);
  prepareUnit(u);u.response=false;police.push(u);
  if(o&&!o.done){Object.assign(o,{react:'',order:0,path:null,motion:0,mount338:!!car()});if(!G.officers.includes(o))G.officers.push(o);u.duty='deployed';u.vacant=true}
 }
 else if(!police.includes(u))departUnit(u);   // no bulletin went out (for example the driver is already in custody): the patrol goes back on its beat
 recordCase(label,kind,e.area);stress(6);hudTimer=0;saveTimer=39;return entry
}
// The officer at the window runs back to the patrol car when the driver pulls
// away, whether or not anyone still has the car in sight.
function mount338(o,c,dt){
 if(!o.mount338)return false;
 const q=freeFoot(sideSpot(c,o.side));
 if(dist(o,q)>1.2&&(o.run338=(o.run338||0)+dt)<12){walkToward(o,q,dt,5.6,.36);return true}
 o.done=true;Object.assign(c,{vacant:false,duty:'respond',nav:[],blocked:0,stopTime:0,door:0});return true
}
const off338=s=>['x','Drive off',()=>{if(twice338('drive','Driving off now starts a pursuit. Press again to go.'))flee338(s,'Fleeing a traffic stop',3)}];
// leaveCar asks this first. During the moving part of a stop the door stays shut.
function held338(){
 const s=playerStop();if(!s)return false;
 if(s.phase==='signal'){toast('Finish your stop first.');return true}
 return !twice338('out','You have not been released. Press again to step out.')
}
// Called for the player's stop once the car has stopped. True holds the stop where it is.
function afoot338(s,dt){
 const c=s.driver;
 if(exchange)return true;
 if(car()===c){s.out338=0;return false}
 s.out338=(s.out338||0)+dt;
 if(!s.told338){s.told338=true;toast('Officer: “Stay in the vehicle.”','var(--red)');Sound.play('alert')}
 if(s.o){s.o.motion=0;s.o.a=angle(s.o,p)}
 if(car()||p.lot||dist(p,c)>7.5||s.out338>7)flee338(s,'Fleeing a traffic stop',2);
 return true
}
const leave338=s=>[off338(s),['f','Step out',()=>leaveCar(true)]];
const back338=s=>['f','Get back in',()=>{if(dist(p,s.driver)<5.1)enterCar(s.driver);else toast('Walk back to your vehicle.')}];
