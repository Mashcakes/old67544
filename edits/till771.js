function counterScene112(l,key,amount){
 if(!l||p.lot!==l.id||G.cool[key]===G.day||G.heat||scene||G.task||p.q.length||exchange||G.rideJob||inFacility())return;
 const station=closestFixture(['till','counter','desk']),staff=guests.find(a=>a.role==='Staff'&&availableForScene(a)&&!minor662(a));
 if(!staff||!station)return toast('There is no staffed register here.');
 const start=()=>{if(p.lot===l.id&&G.cool[key]!==G.day&&!G.heat&&guests.includes(staff)&&aware(staff,p,p.lot,5.4))beginPressure771(staff,'till',{l,key,amount});else toast('The clerk has moved away from the register.')};
 if(dist(p,furnPos(station))<2.3)return start();
 if(p.armed)return toast('Approach the counter first.');
 livedStep('speaking','At the register',.012,0,station,{category:'service',seconds:2.3,parts:['Approach counter','Greet the clerk','Wait for service']},start)
}
