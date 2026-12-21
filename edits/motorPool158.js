function garageTile158(){
 if(!inHome70()||!homeLot().apron)return '';
 const n=G.cars.filter(c=>c.own&&(c.stored||!c.removed&&homeBay(c))).length;
 return tile('car','Home garage',n?n+' at home · choose a vehicle to drive':'Bring a parked vehicle home',()=>show('homeGarage'),tag(keyHint('g')))
}
function streetCars158(fleet,busy){
 const away=G.cars.filter(c=>c.own&&!fleet.includes(c));if(!away.length)return '';
 return `<h3>Parked away from home</h3><div class="stack">`+away.map(c=>{
  const fee=20,home=homeLot(),mins=cl(8+Math.ceil(dist(home,c)/195),10,35);
  const problem=()=>c.removed||inOtherUse(c)||c.response||c.claim||c.deck88||c.stored||abs(c.s)>.4?'Not available':inSalt(c)||c.hp<=0||!footPowered(c)&&c.fuel<=0?'Needs roadside help':p.ride||p.q.length||!canTravel()?'Finish your current activity':'';
  const detail=problem(),name=CAR[c.type].n;
  return tile('car',name,(isOpenRide(c)?'':plate62(c)+' · ')+district(c.x,c.z)+' · '+(detail||mins+' min · '+money(fee)),()=>{
   if(!problem())confirmBox('Bring '+name+' home?',`A valet will collect it at ${district(c.x,c.z)} and put it in your garage. ${mins} minutes · ${money(fee)}.`,()=>{
    if(problem()||home!==homeLot()||!inHome70()||!G.cars.includes(c))return back();
    if(!spend(fee,'Valet · '+name))return back();
    delete parkingBook().parked[c.id];setTurn(c,0);
    Object.assign(c,{x:home.apron.x,z:home.apron.z,a:home.apron.a+PI,stored:true,removed:true,s:0,door:0});
    if(c.cargo)c.cargo.air=false;advance(mins/60);saveTimer=38;
    if(!G.over&&inHome70()&&current()?.id==='confirm'){back();redraw();toast(name+' parked in your garage.')}
   },'Bring home')
  },tag(detail?'Away':'Bring home'),!!(busy||detail||G.cash<fee))
 }).join('')+'</div>'
}