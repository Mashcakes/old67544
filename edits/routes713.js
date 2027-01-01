const rear664=c=>localPoint(c,0,-CAR[c.type].l*.5-.62);
function atPort713(c,side){
 if(isOpenRide(c))return side!=='glove'&&(side!=='trunk'||car()!==c);
 if(car()===c)return side!=='trunk';
 if(c.stored)return true;
 const d=CAR[c.type],x=p.x-c.x,z=p.z-c.z;
 const along=x*sin(c.a)-z*cos(c.a),across=abs(x*cos(c.a)+z*sin(c.a));
 if(side==='trunk')return along<-.5*d.l+.54&&along>-.5*d.l-1.95&&across<d.w*.5+1.08;
 return across<d.w*.5+1.88&&along>-.34*d.l&&along<.36*d.l
}
const reach664=(c,side)=>canReachCar(c)&&atPort713(c,side);
function toTrunk664(c){walkCargo713(c,'trunk')}
function walkCargo713(c,side){
 if(!local713(c)||p.q.length||p.armed||G.access?.forced||playerStop()||G.accident)return toast('Park and finish your current activity first.');
 if(atPort713(c,side))return openStorage(c,side);
 closeAll();walkTarget=null;
 if(car()===c){
  leaveCar(true);if(exchange?.c===c){exchange.cargo713=side;return}
  if(p.ride)return
 }
 const rear=side==='trunk',w=CAR[c.type].w*.5;
 const points=rear?[0,.75,-.75,w+.32,-w-.32].map(dx=>localPoint(c,dx,-CAR[c.type].l*.5-.77)):[sideSpot(c,1,.8),sideSpot(c,-1,.8)];
 const free=points.filter(q=>p.lot?!indoorBlocked(q.x,q.z,.33,p.lot):canStand(q)).sort((a,b)=>dist(a,p)-dist(b,p));
 if(!free.length)return toast('No clear space. Move the car first.');
 walkTo314(free[0]);hudTimer=0;
 if(walkTarget?.tap314)walkTarget.tap314.open550={owner:p,lot:p.lot,cargo713:c,side}
}
function arriveCargo713({owner,lot,cargo713:c,side}){
 if(owner!==p||p.lot!==lot||!local713(c)||!atPort713(c,side))return toast('Move closer to the vehicle.');
 p.a=angle(p,c);openStorage(c,side)
}
function prompt664(a,c){
 const t=options713()[0];if(!t||a.some(row=>row[0]==='z'))return;
 const open=isOpenRide(t),accessible=unlocked713(t);
 const side=open?t===c?'cabin':'trunk':atPort713(t,'glove')?'glove':'trunk';
 const text=!atPort713(t,side)?'Walk to trunk':!accessible?'Locked · Vehicle storage':open?'Ride storage':side==='trunk'?'Open trunk':'Glove box & cabin';
 a.push(['z',text,()=>openStorage(t,side)])
}
function paths713(o,list){
 const c=options713(o.car)[0];
 if(!c)return car()&&abs(car().s)>.47?'<p class="note651">Stop to open vehicle storage.</p>':'';
 const rows=list.filter(b=>b.car713===c),rear=rows.some(b=>b.side==='trunk'),front=rows.some(b=>b.side==='cabin');
 if(front&&rear)return '';
 const side=rear?'glove':front?'trunk':atPort713(c,'cabin')?isOpenRide(c)?'cabin':'glove':'trunk';
 const name=isOpenRide(c)?'Carrier':rear?'Glove box & cabin':front?'Trunk':'Vehicle storage';
 const text=!unlocked713(c)?'Locked':car()?'Step out':'Walk to '+(rear?'door':'rear');
 return `<div class="paths713"><button type="button" ${action(()=>openStorage(c,side))}>${ic(unlocked713(c)?'car':'key',16)}<b>${name}</b><span>${text}</span>${ic('right',14)}</button></div>`
}
function debug713(c,quick){
 const accessible=canReachCar(c),s=storageFor(c);
 return group371('Vehicle storage',local713(c)?accessible?'In reach · '+(car()?'Seated':c.stored?'At home':atPort713(c,'trunk')?'Rear':'Side'):'Locked':'Out of reach',sides713(c).map(k=>timeFact(k==='glove'?'Glove box':k==='trunk'?'Trunk':'Cabin',volume550({id:'car:'+c.id+':'+k,bin:s[k]})+' / '+cargoLimit(c,k)+' L')).join('')+action371(btn('Open storage',()=>openStorage(c,atPort713(c,'cabin')?'cabin':'trunk'),'small',!local713(c),'bag'),quick('Revoke temporary access',()=>release713.delete(c),'key',!release713.has(c))))
}
