const parked77=c=>abs(c.s)<.26&&(c.stand&&!c.ai||halt61(c))&&doorSide(c,1)!==0;
// First take a short, forward, same-lane pull-in. Only a cab that has
// passed the caller should circle back when the local curb is occupied.
function curb77(c,from,saved=null){
 const f=roadFrame(c),edge=legAt(c,f.d),start=drivingPoint(c);
 if(edge&&!on74(c)&&abs(ad(c.a,edge.a))<.33&&f.offset>1.6&&f.offset<6.66){
  const here=alongLeg(edge,c),ahead=alongLeg(edge,from)-here;
  const span=Math.max(7.8,6.1+abs(c.s)*.68,Math.min(19,ahead+1.7));
  const parked=G.cars.filter(b=>b!==c&&!b.removed&&!b.ai&&!b.response&&!b.pilot&&!b.serviceRide&&!b.returnNav);
  for(let step=0;step<8;step++){
   const at=here+span+step*2.11;if(at>SPAN-17||at<17)continue;
   const end=lanePoint(edge,at,curbLane),test={...end,type:c.type},place=boardingSpot71(test,1);
   if(!curbOK61(checkCurb(test))||inCarBounds(test,p.x,p.z,.52)||!canStand(place,.355)||!clearLine(from,place,.23)||blockedAt(c,end.x,end.z,end.a))continue;
   const path=[start,...guideCurve(start,end,Math.max(4.85,c.s))],after=lanePoint(edge,at+10.46);
   if(!clearDrivePath(c,path,parked)||!clearDrivePath(c,[end,...guideCurve(end,after,4)],parked))continue;
   const g=assembleGuide(c,{end:{edge,path,here:end,arrival:'curb',title:'Taxi pickup'}});
   if(g){g.turns.push({start:0,end:Infinity,side:1,text:'Pulling over'});return g}
  }
 }
 const near=serviceRoute61(c,saved||localPoint(c,curbLane-f.offset,cl(10+c.s*.8,13,24)),false,true);
 if(near&&near.length<68&&dist(near.end.here,from)<42)return near;
 const passed=(c.x-from.x)*sin(c.a)-(c.z-from.z)*cos(c.a);
 return passed>6||saved?serviceRoute61(c,from,true,true):null
}
function flag77(c){
 if(!canTravel()||p.ride||p.lot||p.q.length||!available61(c,'taxi')||dist(c,p)>20)return;
 p.a=angle(p,c);walkTarget=null;handMotion=null;
 const waiting=parked77(c);if(!waiting)useHands('wave',1.83);
 const g=waiting?null:curb77(c,p);
 if(!waiting&&!g){toast('No room to pull over here. Try the next cab.');return}
 const driver=driverOf(c),j=G.rideJob={street77:true,stand77:waiting&&!!c.stand,carId:c.id,type:'taxi',driver:driver.name,person:'',base:0,fare:0,hurry:false,state:waiting?'waiting':'dispatch',speed:10.6,origin:coords(p),dest:{...coords(c),id:'',n:'Street hail'},pickup:coords(c),route:[],prep:0,elapsed:0,service:true};
 c.serviceRide=true;c.ai=false;c.turnTo=null;c.plan=null;c.hazards=waiting;c.returnNav=null;p.armed=false;hudTimer=0;
 if(waiting){c.s=0;startExchange(c,'board');return}
 setFareRoute61(j,c,g);setTurn(c,1);facePickup61(c);toast(driver.name.split(' ')[0]+(g.length<68?' · Pulling over just ahead':' · Coming back around'))
}
const atMeter77=o=>!!(G.rideJob?.seated77&&p.ride===o?.source?.carId&&G.rideJob.carId===p.ride&&tripCar());
function askDriver77(){if(G.rideJob?.seated77&&!exchange)show('rides',{type:'taxi',source:{carId:p.ride}})}
function stepOut77(c){if(!G.rideJob?.seated77||exchange||!c)return;if(!doorSide(c,1))return toast('Both doors are blocked.');startExchange(c,'drop')}
function go77(o){
 const c=tripCar(),j=G.rideJob,l=o.l;
 if(!atMeter77(o)||!l||G.heat||distanceToLot(p,l)<10||exchange)return;
 const fare=quote(l,'taxi'),g=serviceRoute61(c,l.entry||l);
 if(!g)return toast('The way out is blocked. Choose another stop or exit the cab.');
 if(!spend(fare,rideNames.taxi+' · '+l.n))return;
 closeAll();Object.assign(j,{street77:false,seated77:false,base:fare,fare,state:'riding',elapsed:0,dest:{...coords(l),id:l.id||'',n:l.n}});c.stand=false;c.hazards=false;
 setFareRoute61(j,c,g);rememberDestination(l);Sound.play('action');hudTimer=0;banner(l.n,j.driver+' · '+money(fare))
}
function dashTop77(c){
 const dir=blinking(c),on=mod(realTime,.8)<.44;
 const lamp=side=>`<i aria-hidden="true" class="${c.hazards||dir===side?on?'lit':'dim':''}"></i>`;
 return `<div class="dash77" title="${esc(CAR[c.type].n)}">${lamp(-1)}<div>${roadBadge(c)||lightAhead(c)||`<div class="tiny">${esc(CAR[c.type].n)}</div>`}</div>${lamp(1)}</div>`
}