let patrolScan=0;
function patrolObserver(target){return G.cars.find(c=>c.type===8&&!c.removed&&c!==target&&occupiedCar(c)&&aware(c,target,'',27))}
function patrolTick(dt){
 if(G.heat||p.lot||!G.local.bolos.length)return;
 patrolScan-=dt;if(patrolScan>0)return;patrolScan=.65;refreshBulletins();
 let escort=patrolObserver(p);if(!escort)return;
 let b=G.local.bolos.find(b=>b.person===p.id||b.carId&&car()?.id===b.carId);if(!b)return;
 recordCase('Patrol match',b.kind,b.person===p.id?'Person recognized':b.vehicle);openSearch(b,p,true)
}