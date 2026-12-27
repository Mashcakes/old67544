// Seeing a vehicle, reading a plate and seeing the occupant are different
// observations. Geometry and the actual view cone are checked by aware/eyes321
// first. These are game-scale optics, not an identity lookup by hidden actor id.
const tallGlass510=new Set([3,4,5,6,7,8,11,12,17,18,28,29,31,33,40,43,47,49]);
function view510(a,q,c,direct=false,familiar=false,lot=''){
 const target=c||q,d=dist(a,target),unit=!!a.unit||a.type===8;
 const front=cos(ad(target.a||0,angle(target,a))),looking=cos(ad(a.a||0,angle(a,target)));
 const clear=lot?1:(G.weather==='Haze'?.69:G.weather==='Rain'?.81:1)*(G.h<5.8||G.h>20.1?.62:1);
 const moving=c?abs(c.s||0):0,focus=clear*cl(1-moving/55,.52,1);
 const facing=direct||d<2.45||looking>(unit?-.14:.07);
 const vehicle=!!c&&abs(front)>.56&&d<=(unit?30:18)*clear&&looking>-.55;
 if(!facing)return {person:false,outfit:false,vehicle,shape510:!!c};
 let glass=1;
 if(c&&!isOpenRide(c)){
  // A rear view sees paint and possibly a plate, not a face. Side glass
  // varies by body; a closed passenger side also puts a seat in the way.
  const side=sin(ad(c.a,angle(c,a))),open=c.door>.4&&(c.doorSide||-1)*side>.4;
  glass=open?1:front<-.35?0:front>.55?.81:(tallGlass510.has(c.type)?.48:.69)*(side>0?.58:1)
 }
 const person=!!(direct&&!c&&d<4.5||d<=(familiar?10:unit?8:6)*focus*glass&&(front>-.22||!c&&d<1.7));
 return {person,outfit:person||d<=19*clear*glass,vehicle,shape510:!!c}
}
const filed510=s=>s.call&&s.filed&&!s.failed;
function identified510(e){
 return !!(e?.player&&e.reported&&e.known&&e.statements.some(s=>filed510(s)&&(s.person||s.id==='self'||s.unit&&e.contact510)))
}
function ticket510(s){
 const e=s.event;
 return e.player===p.id&&!!e.reviewer&&e.carId===s.driver.id&&identified510(e)&&e.statements.some(x=>filed510(x)&&x.unit)
}
const carLook510=(b,c)=>!!c&&Number.isInteger(b.model510)&&b.model510===c.type&&!!b.color&&b.color===c.col;
function followsNotice(b){
 if(!b||b.cleared===p.id)return false;
 if(b.person)return b.person===p.id;
 const c=car();
 return !!(c&&(b.carId===c.id||!b.carId&&carLook510(b,c))||matchesClothing(p.f,b.outfit))
}
function idEvidence(b){
 const seen=[];
 if(b.person)seen.push('Driver identified'.replace('Driver',b.carId?'Driver':'Person'));
 else if(b.outfit)seen.push('Clothing description');
 if(b.carId)seen.push('Plate');else if(b.model510>=0)seen.push('Vehicle description');
 return seen.join(' + ')||'No identification'
}
// Never track the player's coordinates just because a bulletin contains the
// same vehicle id or name. Acquire a match first, then maintain visual contact.
function match510(a,b,following=false){
 const c=car();
 if(!followsNotice(b)||!aware(a,p,p.lot,a.lot?14:a.type===8?42:28))return false;
 if(following&&b.lost<callTime(1.2)&&!b.break510)return true;
 const sight=view510(a,p,c,false,false,p.lot);
 return !!(sight.person&&b.person===p.id||sight.outfit&&matchesClothing(p.f,b.outfit)||
  c&&(b.carId===c.id&&sight.vehicle||!b.carId&&carLook510(b,c)&&dist(a,c)<19))
}
const scans510=new WeakMap();
function acquired510(u,b){
 const prev=scans510.get(u),same=prev?.id===b.id&&worldTime-prev.last<.85;
 const s=same?prev:{id:b.id,since:worldTime};s.last=worldTime;scans510.set(u,s);
 return worldTime-s.since>=(b.carId||b.person?.52:1.34)
}
function release510(){
 const t=G.local.trail,b=G.local.bolos.find(v=>v.id===t?.id);
 if(b)b.cleared=p.id;
 recordCase('Identity check',p.f.name,'Unconfirmed · no charge');
 clearHeat();refreshBulletins();hudTimer=0;
 toast('The report does not identify you. You’re free to go.','var(--green)')
}
function identifyInPerson(c){
 const t=G.local.trail,b=G.local.bolos.find(v=>v.id===t?.id);
 if(!b||b.person===p.id)return !!b;
 const e=G.local.log.find(v=>v.id===b.id);
 // At the window, link an officer's continuous observation of a refusal,
 // or the current driver of a tracked stolen service vehicle. A later
 // sighting of the registered car, a colour or an outfit is not that link.
 if(!c||c!==car()||b.person||!e?.reported||e.player!==p.id||c.id!==e.carId||!e.statements.some(s=>filed510(s)&&s.unit)||
   !(e.fled338&&!t.break510&&t.live510||c.hot342&&b.carId===c.id&&e.statements.some(s=>s.id==='fleet'+c.id&&filed510(s))))return false;
 b.person=t.person=p.id;b.outfit=t.outfit=outfitAt(p.f);b.until=Math.max(b.until,now()+24);
 e.known=e.contact510=true;e.status='Identified at the vehicle';
 recordIdentification(b);refreshBulletins();recordCase('Identity confirmed',p.f.name,idEvidence(b));return true
}
function inspected510(o,c,dt){
 const t=G.local.trail;if(!t||t.person===p.id||priority112())return true;
 if(o.follow510!==t.id){o.follow510=t.id;o.check=0}
 if(!o.check)toast('Officer: “Hold on while I check the report.”');
 o.check+=dt;if(o.check<1.55)return false;
 if(identifyInPerson(c))return true;
 release510();return false
}
function updateSearch(){
 const l=G.local,t=l.trail;if(!t)return;
 const seen=G.surrender||(!p.lot&&police.some(c=>!c.vacant&&match510(c,t,true)))||G.officers.some(o=>!o.down&&o.lot===p.lot&&match510(o,t,true));
 if(seen){Object.assign(t,coords(outside()),{lot:p.lot,deck88:car()?.deck88||0,when:now(),lost:0})}
 else{t.lost=Math.max(0,now()-t.when);if(t.lost>=callTime(1.2))t.break510=true}
}