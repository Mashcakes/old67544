// On-duty street vehicles keep their identity, position, driver, and damage
// when handed between traffic, a scene review and a pursuit.
let patrolScan=0;
const onBeat=c=>!!c&&c.type===8&&!c.removed&&c.hp>0&&!c.response&&!c.pursuit&&!c.serviceRide&&c!==car()&&occupiedCar(c);
function patrolObserver(target){return G.cars.find(c=>onBeat(c)&&c!==target&&aware(c,target,'',27))}
function closestBeat(target,r){let best=null;for(let c of G.cars)if(onBeat(c)){let d=dist(c,target);if(d<r){best=c;r=d}}return best}
function prepareUnit(c){
 c.fromBeat=!!c.patrol&&!c.transient;
 Object.assign(c,{returnNav:null,stand:false,ai:false,plan:null,turnTo:null,pursuit:true,duty:'respond',nav:[],door:0,stopTime:0,blocked:0,stall:0,stopFor:0,braking:false,vacant:false});driverOf(c)
}
function joinPursuit(c){
 if(!onBeat(c)||!G.heat||police.length>=6)return false;
 let i=G.cars.indexOf(c);if(i<0)return false;
 G.cars.splice(i,1);prepareUnit(c);police.push(c);
 if(police.length>1&&dist(p,c)<45)toast('Another patrol has joined the search.','var(--gold)');return true
}
function departUnit(c){
 if(!c)return;
 Object.assign(c,{pursuit:false,response:false,reviewId:0,duty:'',nav:null,braking:true,s:0,vacant:false,door:0,stand:true,ai:false,departAt:worldTime+1.8,returnNav:coords(streetAccess(c)),transient:!c.fromBeat});
 if(!G.cars.includes(c))G.cars.push(c)
}
function patrolTick(dt){
 if(p.lot||!G.local.bolos.length)return;
 patrolScan-=dt;if(patrolScan>0)return;patrolScan=.48;refreshBulletins();
 let patrol=patrolObserver(p);if(!patrol)return;
 let b=G.local.bolos.filter(followsNotice).sort((a,b)=>b.level-a.level||b.at-a.at)[0];if(!b)return;
 if(!G.heat||!followsNotice(G.local.trail)){recordCase('Patrol match',b.kind,idEvidence(b));openSearch(b,p,true)}
 if(police.length<Math.min(6,G.heat+2))joinPursuit(patrol)
}
function resetBeats(){
 inspection=null;patrolScan=0;
 let n=G.cars.filter(c=>c.patrol&&!c.removed).length;
 for(const [i,j,d] of [[2,5,1],[4,4,0],[6,2,3],[9,3,2],[1,1,3],[0,7,2],[7,9,1]]){
  if(n>=10)break;
  let a=d*PI/2,q=localPoint({x:road(i),z:road(j),a},3.25,-36);
  if(G.cars.some(v=>v.patrol&&!v.removed&&dist(v,q)<50))continue;
  let c=makeCar(nextCarId(),8,q.x,q.z,a,'#253b5d');Object.assign(c,{patrol:true,ai:true,d,ix:i,iz:j,cruise:11,s:7});G.cars.push(c);n++
 }
}
function saveFleet(){
 let active=G.cars.filter(c=>!c.response&&!c.transient||c.serviceRide||c.own||c.id===p.ride||c.stolen||c.ai&&!c.removed&&!c.response);
 for(let c of [...police,inspection?.c,localUnit])if(c?.fromBeat&&!active.includes(c))active.push({...c,patrol:true,ai:true,stand:false,pursuit:false,response:false,vacant:false,s:0,nav:null,plan:null});
 return active
}
function identifyInPerson(){
 let t=G.local.trail;if(!t)return;
 let b=G.local.bolos.find(a=>a.id===t.id);if(!b||b.person===p.id)return;
 const e=G.local.log.find(e=>e.id===b.id);
 if((b.person||e?.player||p.id)!==p.id){
  t.cleared=b.cleared=p.id;G.search=0;G.surrender=false;
  recordCase('Identity check',p.f.name,'Different person · released');toast('The description did not match. You’re free to go.');return
 }
 t.person=b.person=p.id;b.outfit=t.outfit=b.outfit||outfitAt(p.f);b.until=Math.max(b.until,now()+24);
 if(e&&!e.review){e.known=true;e.status=idEvidence(b)+' · confirmed in person'}
 recordIdentification(b);refreshBulletins();recordCase('Identity confirmed',p.f.name,idEvidence(b))
}
function linkIdentity(c){if(c&&G.local.trail?.carId===c.id)identifyInPerson()}
function updateSearch(){
 let l=G.local,t=l.trail;if(!t){let q=outside();t=l.trail={...coords(q),person:p.id,outfit:outfitAt(p.f),lot:p.lot,when:now(),lost:0}}
 let related=followsNotice(t);
 let seen=G.surrender||related&&(p.lot?G.officers.some(o=>aware(o,p,p.lot,14)):police.some(b=>!b.vacant&&aware(b,p,'',42))||G.officers.some(o=>aware(o,p,'',28)));
 if(seen){Object.assign(t,coords(outside()),{lot:p.lot,when:now(),lost:0})}else t.lost=Math.max(0,now()-t.when)
}
function observeRoom(o,target,dt){
 const room=G.local.trail?.lot;
 if(!o.lot&&dist(o,target)>1.28){walkToward(o,target,dt,2.9,1.16);return}
 if(!o.lot&&room&&L[room]?.entry){o.lot=room;Object.assign(o,door);o.path=null;return}
 if(o.lot&&o.lot!==room){if(dist(o,door)>.8){walkToward(o,door,dt,2.73,.7);return}let exit=L[o.lot].entry;o.lot='';Object.assign(o,freeFoot(exit));o.path=null;return}
 o.motion=0
}