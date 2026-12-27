from check import *
p=openGame((1350,811),debug=True);q=lambda src:sim(p,src)
def capture(n,code='',wait=190):
 q(code+";updateHUD();$('banner').classList.remove('show');$('toast').innerHTML='';0");snap(p,n,wait,True)
def run():
 print(q("startWorld(newState(profile(),'free',opt.flags));rate=0;[L.beach,entrances.length,solids.length,places.length,workPoints.length,glReady,G.cars.filter(c=>c.patrol).length]"),flush=True)
 capture('edgeBeach',"visitAt(L.beach)")
 capture('edgeMap',"openMap();switchMap('coast')")
 capture('edgeCityMap',"switchMap('all')")
 capture('edgeMenu',"closeAll();show('place',{id:'beach'})")
 capture('edgeNoon',"closeAll();G.h=12.3;visitAt(L.beach);camYaw=PI/2-.31;camPitch=.17")
 print('swim controls',q("enterSurf(L.beach);for(let i=0;i<156;i++)simulate(.05);[swimming(),seaDistance(p),p.bio.wet,p.bio.stamina,prompts().map(a=>a[1]),p.x,p.z]"),flush=True)
 capture('edgeSwim');print('deep',q("key.w=true;camYaw=PI/2;for(let i=0;i<190&&!surf.fin;i++)simulate(.05);[seaDistance(p),p.bio.wet,surf.fin,p.x,p.z,p.hp]"));capture('edgeDeep');print(q('for(let i=0;i<160&&!surf.rescue;i++)simulate(.05);[surf.rescue,p.hp]'));capture('edgeRescue')
 print(q('for(let i=0;i<180&&surf.rescue;i++)simulate(.05);[p.x,p.z,p.hp,p.bio.injury,seaDistance(p),G.fines]'))
 capture('edgeSouth',"visitAt(L.breakers)")
 capture('edgeBluff',"visitAt(L.bluffs)")
 capture('edgeJetty',"visitAt(L.pier)")
 capture('edgeBath',"visitAt(L.boathouse)")
 capture('edgeHouse',"enterLot('boathouse');closeAll()")
 print('bathroom',q("[p.lot,roomFurniture().map(f=>f.prop||f.k),serviceOpen(L.boathouse),prompts().map(a=>a[1])]"));
 capture('edgeCone',"exitLot();resetKeys();Object.assign(p,{x:road(2),z:WORLD_MIN+14,a:0});camYaw=0;camPitch=.16;camMode=0")
 capture('edgeWest',"Object.assign(p,{z:road(7),x:WORLD_MIN+12,a:-PI/2});camYaw=p.a;camPitch=.15")
 capture('edgeLight',"visitAt(L.beacon)");
 print('water',q('''(()=>{visitAt(L.beach);let c=G.cars[0];Object.assign(c,{x:443,z:L.beach.z,a:PI/2});sitIn(c);camYaw=c.a;key.w=true;for(let i=0;i<540&&!c.flooded;i++)simulate(.05);key.w=false;for(let i=0;i<60;i++)simulate(.05);return [seaDistance(c),c.z,c.s,c.hp,c.flooded,c.service,G.fines,prompts().map(a=>a[1])]})()'''));capture('edgeCar')
 print(errors)
if __name__=='__main__':
 try:run()
 finally:browser.close();pl.stop()
