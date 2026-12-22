"""Exercise streets with the real lane guide, a save halfway, then a paid drop."""
from cityChecks349 import open_city,pl,browser,errors
import sys

def routes():
    pg,q=open_city(True)
    try:
        a=q('''visitAt(L.home);rate=0;let a=walkers.find(b=>b.local250&&!b.gone),x=coords(a);let b={...a,lo:a.x+90,hi:a.x+180,horizontal:true,base:a.z,dir:1};index139(true);const z=nextStep173(b,'x','z',1.51,.055);clear139();crossers.set(a,{axis:'x',go:true});crossOnFoot(a,.05);let ok=Number.isFinite(a.x)&&Number.isFinite(a.z);if(z&&dist(b,z)>.18)ok=false;let largest=0,moving=0,bad=0;
        for(let i=0;i<150;i++){let at=walkers.map(w=>[coords(w),!w.down&&!w.gone&&!w.ride&&!w.atRest&&dist(w,p)<94]);worldTime+=.05;walkerTick(.05);walkers.forEach((w,j)=>{if(!Number.isFinite(w.x+w.z))bad++;if(!at[j][1]||w.gone||w.ride||w.atRest)return;const d=dist(w,at[j][0]);largest=Math.max(d,largest);if(d>.001)moving++})}
        [ok,bad,largest<.21,moving>0,frame54()]''');assert a==[True,0,True,True,0],a
        print('PASS · schedule handover, displaced walker bounds, 150 real sidewalk sweeps')
        a=q('''G.flags.traffic=true;trafficTick(.055);G.bank=1600;if(!appOn('Orders'))handUnit().data.apps.push('Orders');
        window.order356=(id,paid)=>{closeAll();show('orders');let s=shop214(),o=current().arg;Object.assign(s,{store:id,delivery:true,cart:{water:1},paid,drop:paid});setStock(id,'water',5);o.quote214=checkoutPrice(L[id],s.cart,true).total;placeCart(o);let v=G.town.orders.at(-1);advance(v.route214.picked-now()+.0001);refresh214();tick356(.05);refresh214();return [leg356(v)?.stage,stock(id,'water'),frame54(),fit349()]};order356('market',true)''');assert a==['load',4,0,0],a
        pg.locator('#panel').get_by_role('button',name='Ask for a quiet delivery').tap()
        if '--shots' in sys.argv:pg.wait_for_timeout(290);pg.screenshot(path='.tmp/onroute356.png')
        a=q('''window.streetTrial=(n)=>{let v=G.town.orders.at(-1),stops=0,turns=0,max=0,steps=[],last='',overshoot=false;current().arg.follow214=true;
          for(let i=0;i<n&&leg356(v);i++){
           const x=leg356(v),c=G.cars.find(c=>c.qc356===v.id),old=coords(c);if(last!==x.stage){steps.push(last=x.stage);frame54()}
           worldTime+=.075;trafficTick(.075);tick356(.075);G.h+=.075*cityRate63();fulfillmentTick();
           if(dist(c,old)>1.34||!Number.isFinite(c.x+c.z))overshoot=true;
           if(c.braking)stops++;if(blinking(c))turns++;max=Math.max(max,c.s)
          }return [steps,stops,turns,max,overshoot]};let first=streetTrial(270),v=G.town.orders[0],c=G.cars.find(c=>c.qc356===v.id),s=c.id,amt=G.bank,e=reload54();v=G.town.orders[0];let list=G.cars.filter(c=>c.qc356===v.id);show('orders',{page214:'detail',focus214:v.id});[first,e,leg356(v).stage,list.length,list[0].id===s,v.route214.quiet356,G.bank===amt,fit349()]''');assert a[1:]==[0,'drive',1,True,True,True,0] and not a[0][-1],a
        a=q('''let t=streetTrial(5900),b=G.bank;closeAll();for(let i=0;i<850&&returning356.size;i++){worldTime+=.05;tick356(.05)};fulfillmentTick();let e=reload54();fulfillmentTick();[t,G.carry.shelf.water,G.town.orders.length,shop214().past[0].status,returning356.size,!!G.cars.find(c=>c.qc356),G.bank===b,e,frame54()]''');assert all(k in a[0][0] for k in ['drive','foot','check']) and min(a[0][1:4])>0 and not a[0][4] and a[1:]==[1,0,'Delivered',0,False,True,0,0],a
        print('PASS · tracking, service car in traffic, real signals, speed bound, reload en route, curb, walk, quiet drop, one shelf credit, walk back')
        a=q('''G.flags.traffic=false;trafficTick(.05);let m=G.bank;order356('market',true);let v=G.town.orders[0];releaseOrder(v);releaseOrder(v);let canceled=G.bank===m&&G.town.orders.length===0&&stock('market','water')===5;order356('bodega',false);closeAll();advance(3);let s=G.cash,w=G.town.orders[0];collectOrder(w);collectOrder(w);[canceled,G.cash===s-w.total,G.town.orders.length,shop214().past.map(t=>t.status),frame54()]''');assert a==[True,True,0,['Collected','Canceled','Delivered'],0],a
        print('PASS · cancel/refund, cash collection after fast forward, double action guards')
    finally:pg.close()
if __name__=='__main__':
    try:routes();assert not errors,errors
    finally:browser.close();pl.stop()
