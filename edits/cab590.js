// The crew of a responding ambulance is in the cab. It can be forced from
// them when it stops, as any occupied car can. The patient's call is not
// lost with the vehicle: it goes back to the queue for the next crew.
function cab590(c){
 const v=vans316.get(c),far=()=>vans316.get(c)!==v||c.removed||p.lot||p.ride||exchange||dist(c,p)>5.1;
 if(!v||v.a===p||far())return toast('This vehicle is in service.');
 if(v.q.phase===3)return toast('A patient is on board. The doors are locked.');
 if(v.q.phase)return toast('Paramedics are with a patient. The cab is locked.');
 if(v.q.board557>0)return toast('The crew is boarding and has the keys.');
 if(abs(c.s)>4)return toast('The ambulance is still moving.');
 confirmBox('Carjack the ambulance?',v.crew[0].name+' and '+v.crew[1].name+' are answering a call. Someone is waiting for them. Forcing an ambulance crew out is a serious felony, and the vehicle reports its own position.',()=>{
  closeAll();
  if(far()||v.q.phase||abs(c.s)>4||G.rideJob)return toast('The ambulance is no longer within reach.');
  if(!doorSide(c))return toast('Both doors are blocked.');
  dropCall590(v);startExchange(c,'jack')
 },'Carjack')
}
function dropCall590(v){
 const {key:k,r,a,q,c}=v,partner=v.crew[1];
 runs201.delete(k);delete r.rescue201;vans316.delete(c);
 Object.assign(c,{ems201:false,response:false,duty:'',cityBus134:false,stand:true,ai:false,vacant:false,s:0,door:0});
 for(const m of teams557.get(c)?.crew||[]){m.ride=0;m.where='clinic';Object.assign(m,coords(teams557.get(c).dock.here))}
 const side=-(doorSide(c)||-1),spot=freeFoot(localPoint(c,side*2.7,-.9));
 walkers.push({...spot,pilot:'m'+c.id,arrivedAt:worldTime,witnessKey:'medic'+c.id,f:partner,dir:side,horizontal:true,base:spot.z,lo:spot.x-25,hi:spot.x+25,s:1.8,ph:0,hp:96,a:c.a,flee:worldTime+7,memory:'You took our ambulance. A patient was waiting.'});
 markArrival(walkers.at(-1));bindCitizen(walkers.at(-1));
 if(!a.dead&&!detained(k)&&!r.care?.stay)defer557(a,k,r,q.reason);
 check557=0;saveTimer=38
}
const cabStop590=c=>!!c.ems201&&abs(c.s)<3.5&&!!vans316.get(c)&&vans316.get(c).a!==p;
