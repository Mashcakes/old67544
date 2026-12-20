function packing226(l){
 const a=unit216(l),from=homeId(),g=G.grid114,stalls=Array(a.count).fill(0),pool=new Set(g.depot216||[]);
 const fleet=G.cars.filter(stored212),queue=[];
 for(const c of fleet){
  const at=g.stalls216?.indexOf(c.id)??-1;
  if(at>=0&&at<a.count&&fits216(c,a)){stalls[at]=c.id;pool.delete(c.id)}
  else if(at>=0||!pool.has(c.id))queue.push(c)
 }
 for(const c of queue){
  const i=stalls.indexOf(0);
  if(i<0||!fits216(c,a))pool.add(c.id);else{stalls[i]=c.id;pool.delete(c.id)}
 }
 const depot=fleet.filter(c=>pool.has(c.id)).map(c=>c.id);
 const loads=G.house.map(id=>G.people[id]).filter(a=>load184(a)?.home);
 const plug=fleet.find(c=>c.id===g.plug212),count=stalls.filter(Boolean).length;
 const notice=[l.n+' becomes your home. Your furnishings and supplies move with you.',homeLot().parcel?'You keep the previous home.':'Your apartment lease ends.',
  'Garage: '+count+' of '+a.count+' bays filled.',depot.length?depot.length+' at the motor pool. Transfers take 15 min per vehicle.':'',
  plug?'The '+CAR[plug.type].n+' will be unplugged.':'',
  loads.length?'The washer will be emptied. Unfinished cycles stop and damp clothes go on the rack.':''].filter(Boolean).join(' ');
 return {from,stalls,depot,loads,notice}
}
function unpack226(move){
 Object.assign(G.grid114,{stalls216:move.stalls,depot216:move.depot,plug212:0});
 for(const a of move.loads){const v=load184(a);if(v?.home)clearDrum184(a,v,'rack')}
 if(move.loads.length)msg('Laundry','Washer emptied before moving. Check the rack for damp clothes and restart any interrupted wash.')
}
