if(!simple){
 for(let s of [-1,1]){
  box(s*w*.496,.46,.04,.027,.345,.025,'#343445');
  if(c.type===8){box(s*w*.501,.486,-.014,.037,.346,l*.44,'#e6dfce');box(s*w*.525,.556,-.287,.04,.208,.25,'#bf9855')}
  if(c.type===9)for(let i=0;i<9;i++)box(s*w*.492,.65,-.99+i*.247,.039,.113,.204,i%2?'#eaddcf':'#292937');
  let z=l*.499;box(s*w*.33,.637,z+.037,w*.178,.035,.028,'#ff8868',c.braking?1:.27);
  box(s*w*.351,.636,-z-.032,w*.148,.033,.027,'#fff1af',1);
 }
 if(c.serviceRide&&c.type!==9)box(0,h+.061,.062,.419,.087,.26,'#76eed8',1);
 if(c.door>.02){
  let side=c.doorSide||-1,hinge=localPoint(c,side*w*.495,1.076),a=c.a-side*c.door*1.142;
  tr(hinge.x,hinge.z,a);box(0,.349,.611,.094,.556,1.217,color);box(0,.747,.612,.105,.071,1.212,'#e1d3b8');
  box(0,h-.049,.612,.063,.052,1.211,color);for(let u of [0,1.19])box(0,.856,u,.073,h-.89,.078,color);
  box(side*.065,.64,.971,.037,.048,.228,'#d7c8b5');
 }
}
