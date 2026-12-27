// A minor collision can end without an exchange. Don't roll the decision
// every tick or change it by looking at the incident from another screen.
function departure512(r,b,impact){
 if(!b.ai||b.pilot||b.booking||b.stand||r.hurt||r.air||impact>=8.5||b.hp<68||!b.fuel||b.bag385||unsafe289(b))return 0;
 const a=citizen(b);if(!a)return 0;
 const pressure=cl((a.stress||0)/100+((a.strikes||0)>0?.19:0),0,1);
 const risk=(1-a.restraint)*.68+a.temper*.18+pressure*.24-(r.grade?.15:0);
 if(risk<.68||log385(r)?.statements.some(s=>s.unit&&!s.failed))return 0;
 return 2.4+2.2*a.restraint
}
function response512(r,b,dt){
 if(r.gone512)return;
 if(!r.released512&&r.go512>0){
  if(r.checked||r.help||r.hurt||r.exchanged||b.hp<68||!b.fuel||b.bag385||unsafe289(b)){r.go512=0;return}
  r.go512=Math.max(0,r.go512-dt);
  if(r.go512>0){b.stopFor=worldTime+r.go512;return}
  r.released512=true;b.hazards=false;b.lineUntil=0;
  if(!callerBusy(b))b.stopFor=worldTime
 }
 // A driver boxed in after trying to leave is still at the scene.
 if(!r.released512||dist(b,r)<14)return;
 r.gone512=true;hudTimer=0;saveTimer=38;
 const e=log385(r);
 if(e?.actorKey&&e.target===r.owner){
  const notes=departureNotes512(e,b,true);
  if(notes.length)drivingIncident(b,'Leaving a collision',1,85,2,notes,car385(r.car))
 }
 if(r.owner===p.id&&near385(r)){
  recordCase('Collision',r.place,'Other driver left · no exchange');
  toast('The other driver left. You can still file a statement.')
 }
}
function departureNotes512(e,c,driving){
 const notes=[],q=driving?c:p;
 for(const s of e.statements){
  if(s.failed||s.id==='self')continue;
  const a=callerFor(s);if(!a||a===q||a===p||a.removed||a.vacant||!aware(a,q,'',42))continue;
  const ahead=cos(ad(a.a||0,angle(a,q)));
  if(ahead<-.28&&dist(a,q)>3.4)continue;
  const sight=view510(a,q,driving?c:null);
  // The witness must connect the departing party to this impact. A colour
  // alone is not a plate; a plate does not identify someone leaving on foot.
  const person=!!s.person,vehicle=driving&&!!(s.vehicle||sight.vehicle);
  if(!person&&!vehicle)continue;
  const note={id:s.id,name:s.name,unit:!!s.unit,radio:s.radio||0,person,vehicle,shape510:driving,call:true};
  speaking.set(note,a);notes.push(note)
 }
 return notes
}
function left512(first,c,at,kind){
 const driving=car()===c&&!p.lot,notes=departureNotes512(first,c,driving);
 if(!notes.length)return;
 const e=logDispatch(kind,at,{player:p.id,level:2,carId:driving?c.id:0,vehicle:driving?vehicleTag(c):'',statements:notes});
 queueReport(e)
}
